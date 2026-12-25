import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { businessFieldSchema } from "@/lib/validators";
import { deleteCloudinaryImage } from "@/lib/cloudinary";

export async function PUT(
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
    const parsed = businessFieldSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Data bidang usaha tidak valid.",
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const updated = await prisma.businessField.update({
      where: { id },
      data: {
        title: d.title,
        summary: d.summary,
        description: d.description,
        iconName: d.iconName || "Building2",
        imageUrl: d.imageUrl || null,
        imagePublicId: d.imagePublicId || null,
        sortOrder: d.sortOrder,
        isPublished: d.isPublished,
      },
    });

    await logAdminActivity({
      userId: session.user.id,
      action: "UPDATE",
      entity: "business_fields",
      entityId: updated.id,
      summary: `Memperbarui bidang usaha: ${updated.title}`,
    });

    revalidatePath("/profil-bisnis");
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("BusinessField PUT error:", err);
    return NextResponse.json(
      { error: "Gagal memperbarui bidang usaha." },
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
    const existing = await prisma.businessField.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Bidang usaha tidak ditemukan." },
        { status: 404 }
      );
    }

    await prisma.businessField.delete({ where: { id } });
    if (existing.imagePublicId) {
      await deleteCloudinaryImage(existing.imagePublicId);
    }

    await logAdminActivity({
      userId: session.user.id,
      action: "DELETE",
      entity: "business_fields",
      entityId: id,
      summary: `Menghapus bidang usaha: ${existing.title}`,
    });

    revalidatePath("/profil-bisnis");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("BusinessField DELETE error:", err);
    return NextResponse.json(
      { error: "Gagal menghapus bidang usaha." },
      { status: 500 }
    );
  }
}
