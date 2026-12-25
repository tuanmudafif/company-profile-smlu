import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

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
    const existing = await prisma.galleryCategory.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Kategori tidak ditemukan." },
        { status: 404 }
      );
    }

    await prisma.galleryCategory.delete({ where: { id } });

    await logAdminActivity({
      userId: session.user.id,
      action: "DELETE",
      entity: "gallery_categories",
      entityId: id,
      summary: `Menghapus kategori galeri: ${existing.name}`,
    });

    revalidatePath("/galeri");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Category DELETE error:", err);
    return NextResponse.json(
      { error: "Gagal menghapus kategori." },
      { status: 500 }
    );
  }
}
