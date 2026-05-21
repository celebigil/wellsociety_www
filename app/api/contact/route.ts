import { NextResponse } from "next/server";

// Required by @cloudflare/next-on-pages — Cloudflare Pages runs Workers,
// which only support the Edge runtime, not Node.
export const runtime = "edge";

interface ContactFormData {
  name: string;
  lastName?: string;
  email: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    const data: ContactFormData = await request.json();

    // Validate required fields
    if (!data.email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 }
      );
    }

    if (!data.message) {
      return NextResponse.json(
        { message: "Message is required" },
        { status: 400 }
      );
    }

    // Get the SendGrid API key from environment variables
    const sendGridApiKey = process.env.NEXT_SENDGRID_API_KEY;

    if (!sendGridApiKey) {
      console.error("SendGrid API key is missing");
      return NextResponse.json(
        { message: "Email service configuration error" },
        { status: 500 }
      );
    }

    // Format the name (with lastName if provided)
    const fullName = data.lastName
      ? `${data.name} ${data.lastName}`
      : data.name || "Anonymous";

    // Create email configuration
    const emailData = {
      personalizations: [
        {
          to: [{ email: "hello@wellsociety.com" }],
          subject: `New Contact Form Submission from ${fullName}`,
        },
      ],
      from: { email: "hello@wellsociety.com", name: "Well Society Website" },
      reply_to: { email: data.email, name: fullName },
      content: [
        {
          type: "text/plain",
          value: `Name: ${fullName}\nEmail: ${data.email}\n\nMessage:\n${data.message}`,
        },
        {
          type: "text/html",
          value: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Message:</strong></p>
            <p>${data.message.replace(/\n/g, "<br>")}</p>
          `,
        },
      ],
    };

    // Send the email via SendGrid API
    const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${sendGridApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailData),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("SendGrid API error:", error);
      return NextResponse.json(
        { message: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    console.error("Contact form submission error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
