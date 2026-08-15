import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, year, type = "movie", email, notes } = body;

    if (!title || !title.trim()) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    // In a production app, this can forward to a Discord Webhook, Telegram Bot, or Database
    console.log("🎬 [New Media Request Received]:", {
      title,
      year,
      type,
      email,
      notes,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: `Thank you! Your request for "${title}" has been submitted. Our team will add it within 24 hours.`,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to submit request" }, { status: 500 });
  }
}
