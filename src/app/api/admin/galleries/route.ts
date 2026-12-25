import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getGalleries } from "@/lib/data";
import { gallerySchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await getGalleries();
  return NextResponse.json(result);
}

export async function POST(request: Request) {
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
    const body = await request.json().catch(() => null);
    const parsed = gallerySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data galeri tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const created = await prisma.gallery.create({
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

    await logAdminActivity({
      userId: session.user.id,
      action: "CREATE",
      entity: "galleries",
      entityId: created.id,
      summary: `Menambahkan gambar galeri: ${created.title}`,
    });

    revalidatePath("/galeri");
    revalidatePath("/");
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (err) {
    console.error("Gallery POST error:", err);
    return NextResponse.json(
      { error: "Gagal menambahkan item galeri." },
      { status: 500 }
    );
  }
}
