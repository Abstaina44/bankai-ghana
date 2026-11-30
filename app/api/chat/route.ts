import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ error: "Please enter a message." }, { status: 400 });
    }

    return NextResponse.json({
      reply: "Hello! Welcome to BankAI Ghana. I can help you with general banking information, account opening, loans, mobile banking, bank products, branch locations and customer support. For security, never share your PIN, password or OTP with anyone."
    });
  } catch {
    return NextResponse.json({ error: "Unable to process your request." }, { status: 500 });
  }
}
