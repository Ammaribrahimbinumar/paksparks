import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigin = "https://ammaribrahimbinumar.github.io";
const cors = {
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};
const reply = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (origin && origin !== allowedOrigin) return reply({ error: "Origin not allowed" }, 403);
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405);

  try {
    const body = await req.json();
    if (body.website) return reply({ ok: true }); // honeypot
    const required = ["name", "email", "phone", "country", "city", "address"];
    if (required.some((key) => typeof body[key] !== "string" || !body[key].trim())) {
      return reply({ error: "Complete all required delivery details." }, 400);
    }
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) {
      return reply({ error: "Your cart is empty or too large." }, 400);
    }
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) return reply({ error: "Order service is not configured." }, 503);
    const admin = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await admin.rpc("create_guest_order", {
      p_customer_name: body.name,
      p_email: body.email,
      p_phone: body.phone,
      p_country: body.country,
      p_city: body.city,
      p_address: body.address,
      p_postal_code: body.postal_code || "",
      p_items: body.items,
    });
    if (error) {
      console.error("Order creation failed:", error.message, error.code, error.details, error.hint);
      const message = error.message || "Unknown database error";
      const friendly = message.includes("Insufficient stock") || message.includes("unavailable")
        ? "One or more items are unavailable or out of stock. Please refresh your cart."
        : message.includes("Invalid order details") || message.includes("Invalid item")
        ? "Some order details are invalid. Check your name, email, phone, address and cart quantities."
        : "Order database error. Please contact PakSpark support.";
      return reply({ error: friendly, diagnostic: message, code: error.code || null }, 400);
    }
    return reply({ ok: true, ...data });
  } catch (error) {
    console.error("Invalid order request:", error);
    return reply({ error: "Invalid order request." }, 400);
  }
});
