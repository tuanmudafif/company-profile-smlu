import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma";
import {
  DEFAULT_BUSINESS_FIELDS,
  DEFAULT_COMPANY_PROFILES,
  DEFAULT_COMPANY_SETTINGS,
  DEFAULT_GALLERIES,
  DEFAULT_GALLERY_CATEGORIES,
  DEFAULT_HOME_CONTENT,
} from "../src/lib/defaults";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding PT SARANA MITRALINDO UTAMA database...");

  // 1. Admin account strictly from environment variables (never hardcoded password)
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME?.trim() || "Administrator";

  if (adminEmail && adminPassword) {
    if (adminPassword.length < 10) {
      throw new Error(
        "ADMIN_PASSWORD minimal 10 karakter demi keamanan sistem."
      );
    }
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await prisma.user.upsert({
      where: { email: adminEmail },
      update: { name: adminName, passwordHash },
      create: {
        name: adminName,
        email: adminEmail,
        passwordHash,
        role: "ADMIN",
      },
    });
    console.log(`Admin account ensured for: ${adminEmail}`);
  } else {
    console.warn(
      "SKIPPED Admin creation: Set ADMIN_EMAIL and ADMIN_PASSWORD in .env to create the initial admin user."
    );
  }

  // 2. Home Content (editable placeholders, no fabricated claims)
  await prisma.homeContent.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      companyName: DEFAULT_HOME_CONTENT.companyName,
      heroEyebrow: DEFAULT_HOME_CONTENT.heroEyebrow,
      heroHeadline: DEFAULT_HOME_CONTENT.heroHeadline,
      heroDescription: DEFAULT_HOME_CONTENT.heroDescription,
      heroImageUrl: DEFAULT_HOME_CONTENT.heroImageUrl,
      primaryCtaLabel: DEFAULT_HOME_CONTENT.primaryCtaLabel,
      secondaryCtaLabel: DEFAULT_HOME_CONTENT.secondaryCtaLabel,
      overviewEyebrow: DEFAULT_HOME_CONTENT.overviewEyebrow,
      overviewTitle: DEFAULT_HOME_CONTENT.overviewTitle,
      overviewContent: DEFAULT_HOME_CONTENT.overviewContent,
      overviewImageUrl: DEFAULT_HOME_CONTENT.overviewImageUrl,
      highlightsJson: DEFAULT_HOME_CONTENT.highlights as unknown as object,
      closingEyebrow: DEFAULT_HOME_CONTENT.closingEyebrow,
      closingTitle: DEFAULT_HOME_CONTENT.closingTitle,
      closingDescription: DEFAULT_HOME_CONTENT.closingDescription,
      closingCtaLabel: DEFAULT_HOME_CONTENT.closingCtaLabel,
    },
  });

  // 3. Company Settings
  await prisma.companySetting.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      companyName: DEFAULT_COMPANY_SETTINGS.companyName,
      tagline: DEFAULT_COMPANY_SETTINGS.tagline,
      address: DEFAULT_COMPANY_SETTINGS.address,
      phone: DEFAULT_COMPANY_SETTINGS.phone,
      email: DEFAULT_COMPANY_SETTINGS.email,
      whatsappNumber: DEFAULT_COMPANY_SETTINGS.whatsappNumber,
      whatsappMessage: DEFAULT_COMPANY_SETTINGS.whatsappMessage,
      officeHours: DEFAULT_COMPANY_SETTINGS.officeHours,
      additionalInfo: DEFAULT_COMPANY_SETTINGS.additionalInfo,
      seoTitle: DEFAULT_COMPANY_SETTINGS.seoTitle,
      seoDescription: DEFAULT_COMPANY_SETTINGS.seoDescription,
    },
  });

  // 4. Company Profiles
  for (const profile of DEFAULT_COMPANY_PROFILES) {
    await prisma.companyProfile.upsert({
      where: { sectionKey: profile.sectionKey },
      update: {},
      create: {
        sectionKey: profile.sectionKey,
        sectionType: profile.sectionType,
        eyebrow: profile.eyebrow,
        title: profile.title,
        content: profile.content,
        imageUrl: profile.imageUrl,
        sortOrder: profile.sortOrder,
        isPublished: profile.isPublished,
      },
    });
  }

  // 5. Business Fields
  const existingFields = await prisma.businessField.count();
  if (existingFields === 0) {
    for (const field of DEFAULT_BUSINESS_FIELDS) {
      await prisma.businessField.create({
        data: {
          title: field.title,
          summary: field.summary,
          description: field.description,
          iconName: field.iconName,
          imageUrl: field.imageUrl,
          sortOrder: field.sortOrder,
          isPublished: field.isPublished,
        },
      });
    }
  }

  // 6. Gallery Categories
  const categoryMap = new Map<string, string>();
  for (const cat of DEFAULT_GALLERY_CATEGORIES) {
    const saved = await prisma.galleryCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        sortOrder: cat.sortOrder,
      },
    });
    categoryMap.set(cat.slug, saved.id);
  }

  // 7. Initial Galleries (only if empty)
  const existingGalleries = await prisma.gallery.count();
  if (existingGalleries === 0) {
    for (const item of DEFAULT_GALLERIES) {
      const catId = item.category?.slug
        ? categoryMap.get(item.category.slug) ?? null
        : null;
      await prisma.gallery.create({
        data: {
          title: item.title,
          description: item.description,
          imageUrl: item.imageUrl,
          categoryId: catId,
          sortOrder: item.sortOrder,
          isFeatured: item.isFeatured,
          isPublished: item.isPublished,
        },
      });
    }
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
