// Saves a contact form message to the contact_messages table in Supabase,
// the same table the old website wrote to. A database hook there passes
// each new message on to Slack.
//
// Needs SUPABASE_URL and SUPABASE_ANON_KEY (the old VITE_ names also work)
// set on the server. The key is only used here; it never reaches the page.

import { NextResponse } from "next/server";
import { checkContact, type ContactInput } from "@/lib/contact";

function field(body: Record<string, unknown>, key: string): string {
  const value = body[key];
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 400 });
  }

  // A hidden field people never see. Automated form fillers tend to fill it
  // in, so pretend it worked and drop the message.
  if (field(body, "website")) {
    return NextResponse.json({ ok: true });
  }

  const input: ContactInput = {
    name: field(body, "name"),
    email: field(body, "email"),
    message: field(body, "message"),
  };
  const errors = checkContact(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Check the highlighted fields.", errors }, { status: 422 });
  }

  const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "").replace(/\/+$/, "");
  const key = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || "";
  if (!url || !key) {
    console.error("Contact form: SUPABASE_URL or SUPABASE_ANON_KEY is not set.");
    return NextResponse.json(
      { error: "Our message form isn't available right now. Please call us or message us on WhatsApp." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(`${url}/rest/v1/contact_messages`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: input.name.trim(),
        email: input.email.trim(),
        message: input.message.trim(),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`Contact form: Supabase answered ${response.status}.`);
      throw new Error("save failed");
    }
  } catch {
    return NextResponse.json(
      { error: "We couldn't send your message. Please try again, or call us or message us on WhatsApp." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
