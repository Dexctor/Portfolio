import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    // Log (pas de vrai email pour l'instant)
    console.log("[contact] nouveau message:", data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] erreur:", err);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
