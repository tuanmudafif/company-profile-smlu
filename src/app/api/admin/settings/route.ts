import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getCompanySettings } from "@/lib/data";
import { companySettingsSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await getCompanySettings();
  return NextResponse.json(result);
}

export async function PUT(request: Request) {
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
    const parsed = companySettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Pengaturan perusahaan tidak valid.",
        },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const updated = await prisma.companySetting.upsert({
      where: { id: "default" },
      update: {
        companyName: d.companyName,
        tagline: d.tagline || null,
        address: d.address,
        phone: d.phone,
        email: d.email,
        whatsappNumber: d.whatsappNumber,
        whatsappMessage: d.whatsappMessage,
        officeHours: d.officeHours || null,
        mapsEmbedUrl: d.mapsEmbedUrl || null,
        additionalInfo: d.additionalInfo || null,
        logoUrl: d.logoUrl || null,
        seoTitle: d.seoTitle || null,
        seoDescription: d.seoDescription || null,
      },
      create: {
        id: "default",
        companyName: d.companyName,
        tagline: d.tagline || null,
        address: d.address,
        phone: d.phone,
        email: d.email,
        whatsappNumber: d.whatsappNumber,
        whatsappMessage: d.whatsappMessage,
        officeHours: d.officeHours || null,
        mapsEmbedUrl: d.mapsEmbedUrl || null,
        additionalInfo: d.additionalInfo || null,
        logoUrl: d.logoUrl || null,
        seoTitle: d.seoTitle || null,
        seoDescription: d.seoDescription || null,
      },
    });

    await logAdminActivity({
      userId: session.user.id,
      action: "UPDATE",
      entity: "company_settings",
      entityId: updated.id,
      summary: "Memperbarui pengaturan & informasi kontak perusahaan",
    });

    revalidatePath("/", "layout");
    revalidatePath("/contact");
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("Settings PUT error:", err);
    return NextResponse.json(
      { error: "Gagal menyimpan pengaturan perusahaan." },
      { status: 500 }
    );
  }
}
