import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const body = await req.json();

    // Basic server-side validation
    const required = ["name", "phone", "area", "service", "urgency"];
    for (const field of required) {
      if (!body[field] || String(body[field]).trim() === "") {
        return new Response(
          JSON.stringify({ error: `Missing required field: ${field}` }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { error } = await supabase.from("enquiries").insert({
      name: String(body.name).trim(),
      company: body.company ? String(body.company).trim() : null,
      phone: String(body.phone).trim(),
      email: body.email ? String(body.email).trim() : null,
      area: String(body.area).trim(),
      service: String(body.service).trim(),
      brand: body.brand ? String(body.brand).trim() : null,
      model: body.model ? String(body.model).trim() : null,
      fault: body.fault ? String(body.fault).trim() : null,
      urgency: String(body.urgency).trim(),
      reference: body.reference ? String(body.reference).trim() : null,
      callback: body.callback ? String(body.callback).trim() : null,
      file_name: body.file_name ? String(body.file_name).trim() : null,
    });

    if (error) {
      return new Response(
        JSON.stringify({ error: "Could not save enquiry" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ ok: true, message: "Enquiry received" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err?.message ?? "Internal error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
