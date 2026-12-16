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

const deliveryPlaces: Record<string, Record<string, Record<string, number>>> = {"Pakistan":{"Punjab":{"Lahore":0,"Kasur":55,"Sheikhupura":55,"Gujranwala":80,"Sialkot":130,"Gujrat":120,"Jhelum":220,"Faisalabad":180,"Sargodha":190,"Sahiwal":180,"Okara":130,"Multan":340,"Bahawalpur":430,"Rahim Yar Khan":570,"Rawalpindi":380,"Murree":430},"Sindh":{"Karachi":1200,"Hyderabad":1050,"Sukkur":700,"Larkana":800,"Nawabshah":900},"Khyber Pakhtunkhwa":{"Peshawar":520,"Mardan":550,"Abbottabad":430,"Swat":600,"Kohat":500,"Dera Ismail Khan":430},"Balochistan":{"Quetta":900,"Gwadar":1500,"Turbat":1300,"Khuzdar":800},"Islamabad Capital Territory":{"Islamabad":380},"Azad Jammu & Kashmir":{"Muzaffarabad":520,"Mirpur":330},"Gilgit-Baltistan":{"Gilgit":900,"Skardu":1000}},"India":{"Delhi":{"New Delhi":0},"Punjab":{"Amritsar":0,"Ludhiana":0,"Jalandhar":0},"Haryana":{"Gurugram":0,"Faridabad":0},"Maharashtra":{"Mumbai":0,"Pune":0},"Karnataka":{"Bengaluru":0},"Tamil Nadu":{"Chennai":0},"West Bengal":{"Kolkata":0},"Uttar Pradesh":{"Lucknow":0,"Noida":0},"Gujarat":{"Ahmedabad":0}},"Bangladesh":{"Dhaka Division":{"Dhaka":0,"Gazipur":0,"Narayanganj":0},"Chattogram Division":{"Chattogram":0,"Cox's Bazar":0},"Khulna Division":{"Khulna":0},"Rajshahi Division":{"Rajshahi":0},"Sylhet Division":{"Sylhet":0}},"Sri Lanka":{"Western Province":{"Colombo":0,"Negombo":0},"Central Province":{"Kandy":0},"Southern Province":{"Galle":0,"Matara":0},"Northern Province":{"Jaffna":0}},"Nepal":{"Bagmati":{"Kathmandu":0,"Lalitpur":0,"Bhaktapur":0},"Gandaki":{"Pokhara":0},"Lumbini":{"Butwal":0,"Lumbini":0},"Koshi":{"Biratnagar":0}},"Bhutan":{"Western Bhutan":{"Thimphu":0,"Paro":0},"Central Bhutan":{"Trongsa":0},"Eastern Bhutan":{"Trashigang":0}},"Maldives":{"Kaafu Atoll":{"Malé":0},"Alif Alif Atoll":{"Thoddoo":0},"Addu Atoll":{"Addu City":0}}};
Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (origin && origin !== allowedOrigin) return reply({ error: "Origin not allowed" }, 403);
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405);

  try {
    const body = await req.json();
    if (body.website) return reply({ ok: true }); // honeypot
    const required = ["name", "email", "phone", "country", "province", "city", "address"];
    if (required.some((key) => typeof body[key] !== "string" || !body[key].trim())) {
      return reply({ error: "Complete all required delivery details." }, 400);
    }
    if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) {
      return reply({ error: "Your cart is empty or too large." }, 400);
    }
    const km = deliveryPlaces[body.country]?.[body.province]?.[body.city];
    if (km === undefined) return reply({ error: "Choose a valid country, province/state and city." }, 400);
    const shippingCharge = body.country === "Pakistan" ? (km < 200 ? 150 : km <= 400 ? 250 : 500) : 1500;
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
      p_province: body.province,
      p_address: body.address,
      p_postal_code: body.postal_code || "",
      p_shipping_charge: shippingCharge,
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
