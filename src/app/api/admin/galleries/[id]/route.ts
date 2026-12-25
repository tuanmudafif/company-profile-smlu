import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { gallerySchema } from "@/lib/validators";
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
    const parsed = gallerySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data galeri tidak valid." },
        { status: 400 }
      );
    }

    const existing = await prisma.gallery.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Item galeri tidak ditemukan." },
        { status: 404 }
      );
    }

    const d = parsed.data;
    const updated = await prisma.gallery.update({
      where: { id },
      data: {
        title: d.title,
        description: d.description || null,
        imageUrl: d.imageUrl,
        imagePublicId: d.imagePublicId || null,
        categoryId: d.categoryId || null,
        sortOrder: d.sortOrder,
        isFeatured: d.isFeatured,
        isPublished: d.isPublished,
      },
      include: {
        category: { select: { id: true, name: true, slug: true } },
      },
    });

    if (
      existing.imagePublicId &&
      existing.imagePublicId !== d.imagePublicId
    ) {
      await deleteCloudinaryImage(existing.imagePublicId);
    }

    await logAdminActivity({
      userId: session.user.id,
      action: "UPDATE",
      entity: "galleries",
      entityId: updated.id,
      summary: `Memperbarui gambar galeri: ${updated.title}`,
    });

    revalidatePath("/galeri");
    revalidatePath("/");
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("Gallery PUT error:", err);
    return NextResponse.json(
      { error: "Gagal memperbarui item galeri." },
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
    const existing = await prisma.gallery.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Item galeri tidak ditemukan." },
        { status: 404 }
      );
    }

    await prisma.gallery.delete({ where: { id } });
    if (existing.imagePublicId) {
      await deleteCloudinaryImage(existing.imagePublicId);
    }

    await logAdminActivity({
      userId: session.user.id,
      action: "DELETE",
      entity: "galleries",
      entityId: id,
      summary: `Menghapus gambar galeri: ${existing.title}`,
    });

    revalidatePath("/galeri");
    revalidatePath("/");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Gallery DELETE error:", err);
    return NextResponse.json(
      { error: "Gagal menghapus item galeri." },
      { status: 500 }
    );
  }
}
