import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { companyProfileSchema } from "@/lib/validators";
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
    const parsed = companyProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data profil tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const updated = await prisma.companyProfile.update({
      where: { id },
      data: {
        sectionKey: d.sectionKey,
        sectionType: d.sectionType,
        eyebrow: d.eyebrow || null,
        title: d.title,
        content: d.content,
        imageUrl: d.imageUrl || null,
        imagePublicId: d.imagePublicId || null,
        sortOrder: d.sortOrder,
        isPublished: d.isPublished,
      },
    });

    await logAdminActivity({
      userId: session.user.id,
      action: "UPDATE",
      entity: "company_profiles",
      entityId: updated.id,
      summary: `Memperbarui bagian profil: ${updated.title}`,
    });

    revalidatePath("/profil-bisnis");
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("Profile PUT error:", err);
    return NextResponse.json(
      { error: "Gagal memperbarui bagian profil." },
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
    const existing = await prisma.companyProfile.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Data profil tidak ditemukan." },
        { status: 404 }
      );
    }

    await prisma.companyProfile.delete({ where: { id } });
    if (existing.imagePublicId) {
      await deleteCloudinaryImage(existing.imagePublicId);
    }

    await logAdminActivity({
      userId: session.user.id,
      action: "DELETE",
      entity: "company_profiles",
      entityId: id,
      summary: `Menghapus bagian profil: ${existing.title}`,
    });

    revalidatePath("/profil-bisnis");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Profile DELETE error:", err);
    return NextResponse.json(
      { error: "Gagal menghapus bagian profil." },
      { status: 500 }
    );
  }
}
