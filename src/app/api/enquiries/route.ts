import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();
    if (!name || !emailPattern.test(email) || message.length < 5) {
      return NextResponse.json({ error: "Please provide your name, a valid email and a project message." }, { status: 400 });
    }
    if (String(body.website || "").trim()) return NextResponse.json({ ok: true }); // honeypot

    const supabase = await createClient();
    if (!supabase) return NextResponse.json({ error: "Enquiry storage is not configured yet. Please email contact@webdro.in" }, { status: 503 });

    const { error } = await supabase.from("enquiries").insert({
      name, email, phone: String(body.phone || "").trim(),
      company: String(body.company || "").trim(),
      service: String(body.service || "").trim(),
      budget: String(body.budget || "").trim(), message
    });
    if (error) return NextResponse.json({ error: "We couldn't save your enquiry. Please email contact@webdro.in." }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}
