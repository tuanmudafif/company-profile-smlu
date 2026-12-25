import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import {
  DEFAULT_BUSINESS_FIELDS,
  DEFAULT_COMPANY_PROFILES,
  DEFAULT_COMPANY_SETTINGS,
  DEFAULT_GALLERIES,
  DEFAULT_GALLERY_CATEGORIES,
  DEFAULT_HOME_CONTENT,
} from "@/lib/defaults";
import type {
  AdminActivityDTO,
  BusinessFieldDTO,
  CompanyProfileDTO,
  CompanySettingDTO,
  ContactMessageDTO,
  DashboardStatsDTO,
  GalleryCategoryDTO,
  GalleryDTO,
  HomeContentDTO,
  HomeHighlight,
} from "@/types";

function parseHighlights(value: unknown): HomeHighlight[] {
  if (!Array.isArray(value)) return DEFAULT_HOME_CONTENT.highlights;
  const items = value.filter(
    (item): item is HomeHighlight =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as HomeHighlight).title === "string"
  );
  return items.length > 0 ? items : DEFAULT_HOME_CONTENT.highlights;
}

export async function getHomeContent(): Promise<{
  data: HomeContentDTO;
  fromDatabase: boolean;
}> {
  if (!isDatabaseConfigured) {
    return { data: DEFAULT_HOME_CONTENT, fromDatabase: false };
  }
  try {
    const row = await prisma.homeContent.findUnique({
      where: { id: "default" },
    });
    if (!row) {
      return { data: DEFAULT_HOME_CONTENT, fromDatabase: true };
    }
    return {
      data: {
        id: row.id,
        companyName: row.companyName,
        heroEyebrow: row.heroEyebrow,
        heroHeadline: row.heroHeadline,
        heroDescription: row.heroDescription,
        heroImageUrl: row.heroImageUrl,
        heroImagePublicId: row.heroImagePublicId,
        primaryCtaLabel: row.primaryCtaLabel,
        secondaryCtaLabel: row.secondaryCtaLabel,
        overviewEyebrow: row.overviewEyebrow,
        overviewTitle: row.overviewTitle,
        overviewContent: row.overviewContent,
        overviewImageUrl: row.overviewImageUrl,
        highlights: parseHighlights(row.highlightsJson),
        closingEyebrow: row.closingEyebrow,
        closingTitle: row.closingTitle,
        closingDescription: row.closingDescription,
        closingCtaLabel: row.closingCtaLabel,
        updatedAt: row.updatedAt.toISOString(),
      },
      fromDatabase: true,
    };
  } catch {
    return { data: DEFAULT_HOME_CONTENT, fromDatabase: false };
  }
}

export async function getCompanySettings(): Promise<{
  data: CompanySettingDTO;
  fromDatabase: boolean;
}> {
  if (!isDatabaseConfigured) {
    return { data: DEFAULT_COMPANY_SETTINGS, fromDatabase: false };
  }
  try {
    const row = await prisma.companySetting.findUnique({
      where: { id: "default" },
    });
    if (!row) {
      return { data: DEFAULT_COMPANY_SETTINGS, fromDatabase: true };
    }
    return {
      data: {
        ...row,
        updatedAt: row.updatedAt.toISOString(),
      },
      fromDatabase: true,
    };
  } catch {
    return { data: DEFAULT_COMPANY_SETTINGS, fromDatabase: false };
  }
}

export async function getCompanyProfiles(options?: {
  onlyPublished?: boolean;
}): Promise<{ data: CompanyProfileDTO[]; fromDatabase: boolean }> {
  if (!isDatabaseConfigured) {
    return { data: DEFAULT_COMPANY_PROFILES, fromDatabase: false };
  }
  try {
    const rows = await prisma.companyProfile.findMany({
      where: options?.onlyPublished ? { isPublished: true } : undefined,
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (rows.length === 0 && options?.onlyPublished) {
      return { data: [], fromDatabase: true };
    }
    return {
      data: rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      })),
      fromDatabase: true,
    };
  } catch {
    return { data: DEFAULT_COMPANY_PROFILES, fromDatabase: false };
  }
}

export async function getBusinessFields(options?: {
  onlyPublished?: boolean;
}): Promise<{ data: BusinessFieldDTO[]; fromDatabase: boolean }> {
  if (!isDatabaseConfigured) {
    return { data: DEFAULT_BUSINESS_FIELDS, fromDatabase: false };
  }
  try {
    const rows = await prisma.businessField.findMany({
      where: options?.onlyPublished ? { isPublished: true } : undefined,
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    return {
      data: rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      })),
      fromDatabase: true,
    };
  } catch {
    return { data: DEFAULT_BUSINESS_FIELDS, fromDatabase: false };
  }
}

export async function getGalleryCategories(): Promise<{
  data: GalleryCategoryDTO[];
  fromDatabase: boolean;
}> {
  if (!isDatabaseConfigured) {
    return { data: DEFAULT_GALLERY_CATEGORIES, fromDatabase: false };
  }
  try {
    const rows = await prisma.galleryCategory.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      include: {
        _count: {
          select: { galleries: true },
        },
      },
    });
    return {
      data: rows.map((r) => ({
        id: r.id,
        name: r.name,
        slug: r.slug,
        description: r.description,
        sortOrder: r.sortOrder,
        galleryCount: r._count.galleries,
      })),
      fromDatabase: true,
    };
  } catch {
    return { data: DEFAULT_GALLERY_CATEGORIES, fromDatabase: false };
  }
}

export async function getGalleries(options?: {
  onlyPublished?: boolean;
  featuredOnly?: boolean;
  categorySlug?: string;
}): Promise<{ data: GalleryDTO[]; fromDatabase: boolean }> {
  if (!isDatabaseConfigured) {
    let items = [...DEFAULT_GALLERIES];
    if (options?.featuredOnly) items = items.filter((g) => g.isFeatured);
    if (options?.categorySlug) {
      items = items.filter((g) => g.category?.slug === options.categorySlug);
    }
    return { data: items, fromDatabase: false };
  }
  try {
    const rows = await prisma.gallery.findMany({
      where: {
        ...(options?.onlyPublished ? { isPublished: true } : {}),
        ...(options?.featuredOnly ? { isFeatured: true } : {}),
        ...(options?.categorySlug
          ? { category: { slug: options.categorySlug } }
          : {}),
      },
      include: {
        category: {
          select: { id: true, name: true, slug: true },
        },
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return {
      data: rows.map((r) => ({
        id: r.id,
        title: r.title,
        description: r.description,
        imageUrl: r.imageUrl,
        imagePublicId: r.imagePublicId,
        categoryId: r.categoryId,
        category: r.category,
        sortOrder: r.sortOrder,
        isFeatured: r.isFeatured,
        isPublished: r.isPublished,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      })),
      fromDatabase: true,
    };
  } catch {
    return { data: DEFAULT_GALLERIES, fromDatabase: false };
  }
}

export async function getContactMessages(): Promise<{
  data: ContactMessageDTO[];
  fromDatabase: boolean;
}> {
  if (!isDatabaseConfigured) {
    return { data: [], fromDatabase: false };
  }
  try {
    const rows = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return {
      data: rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      })),
      fromDatabase: true,
    };
  } catch {
    return { data: [], fromDatabase: false };
  }
}

export async function getDashboardStats(): Promise<DashboardStatsDTO> {
  if (!isDatabaseConfigured) {
    return {
      totalGalleries: 0,
      publishedGalleries: 0,
      totalCategories: 0,
      totalProfiles: 0,
      totalBusinessFields: 0,
      totalMessages: 0,
      unreadMessages: 0,
      recentActivities: [],
      recentMessages: [],
      isDatabaseConnected: false,
    };
  }
  try {
    const [
      totalGalleries,
      publishedGalleries,
      totalCategories,
      totalProfiles,
      totalBusinessFields,
      totalMessages,
      unreadMessages,
      activities,
      messages,
    ] = await Promise.all([
      prisma.gallery.count(),
      prisma.gallery.count({ where: { isPublished: true } }),
      prisma.galleryCategory.count(),
      prisma.companyProfile.count(),
      prisma.businessField.count(),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { status: "UNREAD" } }),
      prisma.adminActivity.findMany({
        take: 8,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true } } },
      }),
      prisma.contactMessage.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    const recentActivities: AdminActivityDTO[] = activities.map((a) => ({
      id: a.id,
      action: a.action,
      entity: a.entity,
      entityId: a.entityId,
      summary: a.summary,
      createdAt: a.createdAt.toISOString(),
      userName: a.user?.name ?? null,
    }));

    const recentMessages: ContactMessageDTO[] = messages.map((m) => ({
      ...m,
      createdAt: m.createdAt.toISOString(),
      updatedAt: m.updatedAt.toISOString(),
    }));

    return {
      totalGalleries,
      publishedGalleries,
      totalCategories,
      totalProfiles,
      totalBusinessFields,
      totalMessages,
      unreadMessages,
      recentActivities,
      recentMessages,
      isDatabaseConnected: true,
    };
  } catch {
    return {
      totalGalleries: 0,
      publishedGalleries: 0,
      totalCategories: 0,
      totalProfiles: 0,
      totalBusinessFields: 0,
      totalMessages: 0,
      unreadMessages: 0,
      recentActivities: [],
      recentMessages: [],
      isDatabaseConnected: false,
    };
  }
}
