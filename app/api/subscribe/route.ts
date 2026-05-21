import { NextResponse } from "next/server";

// Required by @cloudflare/next-on-pages — Cloudflare Pages runs Workers,
// which only support the Edge runtime, not Node.
export const runtime = "edge";

// This endpoint uses the Mailchimp Marketing API to subscribe users to a mailing list
export async function POST(request: Request) {
  try {
    const { email, name, audienceId } = await request.json();

    if (!email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 }
      );
    }

    if (!audienceId) {
      return NextResponse.json(
        { message: "Audience ID is required" },
        { status: 400 }
      );
    }

    // Mailchimp API key should be stored in environment variables
    const apiKey = process.env.MAILCHIMP_API_KEY;
    const serverPrefix = process.env.MAILCHIMP_SERVER_PREFIX;

    if (!apiKey || !serverPrefix) {
      return NextResponse.json(
        { message: "Mailchimp configuration missing" },
        { status: 500 }
      );
    }

    // Split the name into first and last name
    let firstName = name;
    let lastName = "";

    if (name && name.includes(" ")) {
      const nameParts = name.split(" ");
      firstName = nameParts[0];
      lastName = nameParts.slice(1).join(" ");
    }

    // Prepare the data for Mailchimp
    const data = {
      email_address: email,
      status: "subscribed", // Use 'pending' if you want double opt-in
      merge_fields: {
        FNAME: firstName,
        LNAME: lastName,
      },
    };

    // Make the API request to Mailchimp
    const response = await fetch(
      `https://${serverPrefix}.api.mailchimp.com/3.0/lists/${audienceId}/members`,
      {
        method: "POST",
        headers: {
          Authorization: `apikey ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    const responseData = await response.json();

    // Mailchimp returns a 400 status if the email already exists
    if (response.status === 400 && responseData.title === "Member Exists") {
      return NextResponse.json(
        {
          message: "You are already on our waiting list!",
          success: true,
        },
        { status: 200 }
      );
    }

    if (!response.ok) {
      return NextResponse.json(
        {
          message:
            responseData.detail || "Failed to subscribe to the newsletter",
          error: responseData,
        },
        { status: response.status }
      );
    }

    return NextResponse.json(
      {
        message: "Successfully subscribed to the waiting list!",
        success: true,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Mailchimp subscription error:", error);
    return NextResponse.json(
      { message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
