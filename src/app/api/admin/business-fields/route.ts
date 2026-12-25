import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getBusinessFields } from "@/lib/data";
import { businessFieldSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await getBusinessFields();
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
    const created = await prisma.businessField.create({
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
      action: "CREATE",
      entity: "business_fields",
      entityId: created.id,
      summary: `Menambahkan bidang usaha: ${created.title}`,
    });

    revalidatePath("/profil-bisnis");
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (err) {
    console.error("BusinessField POST error:", err);
    return NextResponse.json(
      { error: "Gagal menambahkan bidang usaha." },
      { status: 500 }
    );
  }
}
