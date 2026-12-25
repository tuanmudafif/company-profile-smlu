import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession, logAdminActivity } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getHomeContent } from "@/lib/data";
import { homeContentSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await getHomeContent();
  return NextResponse.json(result);
}

export async function PUT(request: Request) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured) {
    return NextResponse.json(
      { error: "Database PostgreSQL belum dikonfigurasi (DATABASE_URL)." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = homeContentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data Home tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const updated = await prisma.homeContent.upsert({
      where: { id: "default" },
      update: {
        companyName: d.companyName,
        heroEyebrow: d.heroEyebrow || null,
        heroHeadline: d.heroHeadline,
        heroDescription: d.heroDescription,
        heroImageUrl: d.heroImageUrl || null,
        heroImagePublicId: d.heroImagePublicId || null,
        primaryCtaLabel: d.primaryCtaLabel,
        secondaryCtaLabel: d.secondaryCtaLabel,
        overviewEyebrow: d.overviewEyebrow || null,
        overviewTitle: d.overviewTitle,
        overviewContent: d.overviewContent,
        overviewImageUrl: d.overviewImageUrl || null,
        highlightsJson: d.highlights as unknown as object,
        closingEyebrow: d.closingEyebrow || null,
        closingTitle: d.closingTitle,
        closingDescription: d.closingDescription,
        closingCtaLabel: d.closingCtaLabel,
      },
      create: {
        id: "default",
        companyName: d.companyName,
        heroEyebrow: d.heroEyebrow || null,
        heroHeadline: d.heroHeadline,
        heroDescription: d.heroDescription,
        heroImageUrl: d.heroImageUrl || null,
        heroImagePublicId: d.heroImagePublicId || null,
        primaryCtaLabel: d.primaryCtaLabel,
        secondaryCtaLabel: d.secondaryCtaLabel,
        overviewEyebrow: d.overviewEyebrow || null,
        overviewTitle: d.overviewTitle,
        overviewContent: d.overviewContent,
        overviewImageUrl: d.overviewImageUrl || null,
        highlightsJson: d.highlights as unknown as object,
        closingEyebrow: d.closingEyebrow || null,
        closingTitle: d.closingTitle,
        closingDescription: d.closingDescription,
        closingCtaLabel: d.closingCtaLabel,
      },
    });

    await logAdminActivity({
      userId: session.user.id,
      action: "UPDATE",
      entity: "home_contents",
      entityId: updated.id,
      summary: "Memperbarui konten halaman Home",
    });

    revalidatePath("/");
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    console.error("Home PUT error:", err);
    return NextResponse.json(
      { error: "Gagal menyimpan perubahan halaman Home." },
      { status: 500 }
    );
  }
}
