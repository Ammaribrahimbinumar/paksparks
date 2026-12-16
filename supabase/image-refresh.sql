-- PakSpark image repair: replace unreliable third-party hotlinks with locally hosted artwork.
-- Safe to run more than once. The assets are part of the GitHub Pages deployment.
update public.products set image_path='https://ammaribrahimbinumar.github.io/paksparks/assets/catalog/'||sku||'.svg'
where sku in ('esp32','uno','nano','pico','hc','pir','dht','rfid','driver','servo','relay','bread','rc-chassis','dc-motor','battery-holder','rc-radio','rc-receiver','brushed-esc','rc-motor','rc-battery','balance-charger','rc-wheel','rc-upgrade');

update public.projects set image_path='https://ammaribrahimbinumar.github.io/paksparks/assets/catalog/'||slug||'.svg'
where slug in ('rc-bluetooth','rc-wired','solar-car','traffic','night-lamp','water-alarm','clap-switch','led-flasher','reaction-game','mini-speaker','fan-control','dice');

-- Verify all seeded listings now have unique local image URLs.
select 'products' as listing_type,sku as key,title,image_path from public.products
where sku in ('esp32','uno','nano','pico','hc','pir','dht','rfid','driver','servo','relay','bread','rc-chassis','dc-motor','battery-holder','rc-radio','rc-receiver','brushed-esc','rc-motor','rc-battery','balance-charger','rc-wheel','rc-upgrade')
union all
select 'projects',slug,title,image_path from public.projects
where slug in ('rc-bluetooth','rc-wired','solar-car','traffic','night-lamp','water-alarm','clap-switch','led-flasher','reaction-game','mini-speaker','fan-control','dice')
order by listing_type,key;
