import { NextResponse } from "next/server";

export async function GET() {
  try {
    const apiKey = process.env.ASSEMBLY_API_KEY;

    if (!apiKey) {
      console.error("ASSEMBLY_API_KEY not set!");
      return NextResponse.json(
        { error: "ASSEMBLY_API_KEY not set in .env.local" },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.assemblyai.com/v2/realtime/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: apiKey,
      },
      body: JSON.stringify({ expires_in: 3600 }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Failed to get AssemblyAI token:", errorData);
      return NextResponse.json(
        { error: "Failed to get AssemblyAI token" },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json({ token: data.token });
  } catch (err) {
    console.error("Error in /api/getToken:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
