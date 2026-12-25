import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getGalleryCategories } from "@/lib/data";
import { galleryCategorySchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await getGalleryCategories();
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
    const parsed = galleryCategorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message || "Data kategori tidak valid.",
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const slug = slugify(d.slug || d.name);
    if (!slug) {
      return NextResponse.json(
        { error: "Nama kategori tidak valid untuk dibuat slug." },
        { status: 400 }
      );
    }

    const created = await prisma.galleryCategory.create({
      data: {
        name: d.name,
        slug,
        description: d.description || null,
        sortOrder: d.sortOrder,
      },
    });

    await logAdminActivity({
      userId: session.user.id,
      action: "CREATE",
      entity: "gallery_categories",
      entityId: created.id,
      summary: `Menambahkan kategori galeri: ${created.name}`,
    });

    revalidatePath("/galeri");
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (err) {
    console.error("Category POST error:", err);
    return NextResponse.json(
      { error: "Gagal menambahkan kategori (pastikan nama/slug unik)." },
      { status: 500 }
    );
  }
}
