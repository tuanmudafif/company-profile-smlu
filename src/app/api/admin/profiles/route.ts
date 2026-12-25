import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getCompanyProfiles } from "@/lib/data";
import { companyProfileSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await getCompanyProfiles();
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
    const parsed = companyProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data profil tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const created = await prisma.companyProfile.create({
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
      action: "CREATE",
      entity: "company_profiles",
      entityId: created.id,
      summary: `Menambahkan bagian profil: ${created.title}`,
    });

    revalidatePath("/profil-bisnis");
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (err) {
    console.error("Profile POST error:", err);
    return NextResponse.json(
      { error: "Gagal menambahkan bagian profil (pastikan section key unik)." },
      { status: 500 }
    );
  }
}
