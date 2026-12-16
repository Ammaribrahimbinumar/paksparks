-- PakSpark checkout shipping update. Run once in Supabase SQL Editor.
alter table public.orders add column if not exists province text;
alter table public.orders add column if not exists shipping_charge numeric(12,2) not null default 0;

create or replace function public.create_guest_order(
  p_customer_name text,
  p_email text,
  p_phone text,
  p_country text,
  p_city text,
  p_province text,
  p_address text,
  p_postal_code text,
  p_shipping_charge numeric,
  p_items jsonb
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid := gen_random_uuid();
  v_order_number text := 'PS-' || to_char(now() at time zone 'utc','YYYYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
  v_item jsonb;
  v_product public.products%rowtype;
  v_qty integer;
  v_total numeric(12,2) := 0;
  v_shipping numeric(12,2) := coalesce(p_shipping_charge,0);
begin
  if length(trim(coalesce(p_customer_name,''))) not between 2 and 120
    or length(trim(coalesce(p_email,''))) > 254
    or p_email !~* '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
    or length(trim(coalesce(p_phone,''))) not between 7 and 40
    or length(trim(coalesce(p_country,''))) not between 2 and 80
    or length(trim(coalesce(p_city,''))) not between 2 and 100
    or length(trim(coalesce(p_province,''))) not between 2 and 100
    or v_shipping not between 0 and 100000
    or length(trim(coalesce(p_address,''))) not between 5 and 500
    or jsonb_typeof(p_items) <> 'array'
    or jsonb_array_length(p_items) not between 1 and 30 then
    raise exception 'Invalid order details';
  end if;

  for v_item in select value from jsonb_array_elements(p_items) loop
    if (v_item->>'sku') is null or (v_item->>'quantity') !~ '^[1-9][0-9]{0,2}$' then
      raise exception 'Invalid item';
    end if;
    v_qty := (v_item->>'quantity')::integer;
    select * into v_product from public.products
      where sku = (v_item->>'sku') and active = true
      for update;
    if not found then raise exception 'A product is unavailable'; end if;
    if v_product.stock_quantity < v_qty then
      raise exception 'Insufficient stock for %', v_product.title;
    end if;
    v_total := v_total + (v_product.price_amount * v_qty);
  end loop;

  if v_total <= 0 then raise exception 'Invalid order total'; end if;

  insert into public.orders(
    id, order_number, customer_name, email, phone, country, city, province, address,
    postal_code, currency, total, shipping_charge, payment_status, status
  ) values (
    v_order_id, v_order_number, trim(p_customer_name), lower(trim(p_email)),
    trim(p_phone), trim(p_country), trim(p_city), trim(p_province), trim(p_address),
    nullif(trim(coalesce(p_postal_code,'')),''), 'PKR', v_total + v_shipping, v_shipping,
    'cash_on_delivery', 'pending_payment'
  );

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_qty := (v_item->>'quantity')::integer;
    select * into v_product from public.products
      where sku = (v_item->>'sku') and active = true
      for update;
    if v_product.stock_quantity < v_qty then raise exception 'Stock changed; please retry'; end if;
    insert into public.order_lines(order_id, product_id, description, quantity, unit_price, line_total)
      values(v_order_id, v_product.id, v_product.title, v_qty, v_product.price_amount, v_product.price_amount * v_qty);
    update public.products set stock_quantity = stock_quantity - v_qty where id = v_product.id;
  end loop;

  return jsonb_build_object('order_id',v_order_id,'order_number',v_order_number,'subtotal',v_total,'shipping_charge',v_shipping,'total',v_total+v_shipping,'currency','PKR');
end;
$$;


revoke all on function public.create_guest_order(text,text,text,text,text,text,text,text,numeric,jsonb) from public, anon, authenticated;
grant execute on function public.create_guest_order(text,text,text,text,text,text,text,text,numeric,jsonb) to service_role;
