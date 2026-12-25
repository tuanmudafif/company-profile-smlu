import { NextResponse } from "next/server";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { messageStatusUpdateSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured) {
    return NextResponse.json(
      { error: "Database PostgreSQL belum dikonfigurasi." },
      { status: 503 }
    );
  }

  try {
    const { id } = await context.params;
    const body = await request.json().catch(() => null);
    const parsed = messageStatusUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data status tidak valid." },
        { status: 400 }
      );
    }

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: {
        status: parsed.data.status,
        notes: parsed.data.notes ?? undefined,
      },
    });

    await logAdminActivity({
      userId: session.user.id,
      action: "UPDATE",
      entity: "contact_messages",
      entityId: updated.id,
      summary: `Mengubah status pesan dari ${updated.fullName} menjadi ${updated.status}`,
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("Message PATCH error:", err);
    return NextResponse.json(
      { error: "Gagal memperbarui status pesan." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured) {
    return NextResponse.json(
      { error: "Database PostgreSQL belum dikonfigurasi." },
      { status: 503 }
    );
  }

  try {
    const { id } = await context.params;
    const existing = await prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Pesan tidak ditemukan." },
        { status: 404 }
      );
    }

    await prisma.contactMessage.delete({ where: { id } });

    await logAdminActivity({
      userId: session.user.id,
      action: "DELETE",
      entity: "contact_messages",
      entityId: id,
      summary: `Menghapus pesan masuk dari ${existing.fullName}`,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Message DELETE error:", err);
    return NextResponse.json(
      { error: "Gagal menghapus pesan." },
      { status: 500 }
    );
  }
}
