
import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    message: "Emergency API is working",
    messagesAccepted: 0,
    messagesFailed: 0
  });
}
