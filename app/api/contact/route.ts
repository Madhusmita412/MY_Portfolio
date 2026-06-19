import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactEmailTemplate } from "@/lib/email-template";
import { contactSchema } from "@/lib/validation";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 4;
const requests = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";
  const limited = rateLimit(ip);

  if (limited) {
    return NextResponse.json({ error: "Too many messages. Please try again in a minute." }, { status: 429 });
  }

  const json = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0]?.message || "Invalid request." }, { status: 400 });
  }

  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo: parsed.data.email,
      subject: `Portfolio inquiry: ${parsed.data.subject}`,
      html: contactEmailTemplate(parsed.data)
    });

    if (error) {
      console.error("Resend delivery error:", error.name, error.message);
      return NextResponse.json(
        { error: "Your message could not be delivered. Please use the direct email link instead." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, messageId: data?.id });
  } catch (error) {
    console.error("Contact delivery failure:", error);
    return NextResponse.json({ error: "Could not send your message right now." }, { status: 500 });
  }
}

function rateLimit(key: string) {
  const now = Date.now();
  const current = requests.get(key);

  if (!current || current.resetAt < now) {
    requests.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  current.count += 1;
  requests.set(key, current);
  return current.count > MAX_REQUESTS;
}
