import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, email, message, phone, service, budget } = body as {
    name?: string;
    email?: string;
    message?: string;
    phone?: string;
    service?: string;
    budget?: string;
  };

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const emailAddress = process.env.EMAIL_ADDRESS || "";
  if (!emailAddress) {
    console.error("EMAIL_ADDRESS env var is not set");
    return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY env var is not set");
    return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  const safeName = String(name).replace(/[\r\n]+/g, " ").trim();

  try {
    const { data, error } = await resend.emails.send({
      from: "UR_ARTs.Creative <onboarding@resend.dev>",
      to: [emailAddress],
      replyTo: String(email),
      subject: `New message from ${safeName}${service ? ` – ${service}` : ""}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "N/A"}`,
        `Service: ${service || "N/A"}`,
        `Budget: ${budget || "N/A"}`,
        "",
        "Message:",
        String(message),
      ].join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email" }, { status: 400 });
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });
  } catch (err) {
    console.error("Server error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
