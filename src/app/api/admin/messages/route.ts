import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { getContactMessages } from "@/lib/data";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await getContactMessages();
  return NextResponse.json(result);
}
