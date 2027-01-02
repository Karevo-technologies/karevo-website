// Passes a contact form message to the team's Slack channel through a Slack
// incoming webhook. Nothing is stored on the website itself.
//
// Needs SLACK_WEBHOOK_URL set on the server (see .env.example). The address
// works like a password: it is only used here and never reaches the page.

import { NextResponse } from "next/server";
import { checkContact, type ContactInput } from "@/lib/contact";

function field(body: Record<string, unknown>, key: string): string {
  const value = body[key];
  return typeof value === "string" ? value : "";
}

// Slack reads <, > and & as control characters (links, @channel and the
// like), so anything a visitor typed is escaped where Slack formats text.
// Everywhere else it goes in as plain text, which Slack never formats.
function escapeForSlack(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// One Slack text block holds up to 3000 characters; a message can be 5000.
// Counts the way the form's limit does, and never splits an emoji in two.
function chunks(text: string, size = 2900) {
  const parts: string[] = [];
  let part = "";
  for (const char of text) {
    if (part.length + char.length > size) {
      parts.push(part);
      part = "";
    }
    part += char;
  }
  if (part) parts.push(part);
  return parts;
}

function plain(text: string) {
  return { type: "plain_text", text, emoji: false };
}

function slackMessage({ name, email, message }: ContactInput) {
  return {
    text: `New message from the website: ${escapeForSlack(name)}`,
    blocks: [
      { type: "header", text: { type: "plain_text", text: "New message from the website" } },
      { type: "section", fields: [plain(`Name: ${name}`), plain(`Email: ${email}`)] },
      ...chunks(message).map((part) => ({ type: "section", text: plain(part) })),
      { type: "context", elements: [plain("Sent with the contact form on www.karevo.id. Reply by email.")] },
    ],
  };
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

  const webhook = (process.env.SLACK_WEBHOOK_URL || "").trim();
  if (!webhook) {
    console.error("Contact form: SLACK_WEBHOOK_URL is not set.");
    return NextResponse.json(
      { error: "Our message form isn't available right now. Please call us or message us on WhatsApp." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        slackMessage({ name: input.name.trim(), email: input.email.trim(), message: input.message.trim() }),
      ),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      // Slack answers with a short reason, such as invalid_blocks or no_service.
      const reason = (await response.text().catch(() => "")).slice(0, 100);
      console.error(`Contact form: Slack answered ${response.status} ${reason}`.trim());
      throw new Error("send failed");
    }
  } catch {
    return NextResponse.json(
      { error: "We couldn't send your message. Please try again, or call us or message us on WhatsApp." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
