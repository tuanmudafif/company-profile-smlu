export interface HomeHighlight {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  imageUrl?: string | null;
}

export interface HomeContentDTO {
  id: string;
  companyName: string;
  heroEyebrow: string | null;
  heroHeadline: string;
  heroDescription: string;
  heroImageUrl: string | null;
  heroImagePublicId: string | null;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  overviewEyebrow: string | null;
  overviewTitle: string;
  overviewContent: string;
  overviewImageUrl: string | null;
  highlights: HomeHighlight[];
  closingEyebrow: string | null;
  closingTitle: string;
  closingDescription: string;
  closingCtaLabel: string;
  updatedAt: string;
}

export type ProfileSectionType =
  | "ABOUT"
  | "HISTORY"
  | "VISION"
  | "MISSION"
  | "VALUES"
  | "ADDITIONAL";

export interface CompanyProfileDTO {
  id: string;
  sectionKey: string;
  sectionType: ProfileSectionType;
  eyebrow: string | null;
  title: string;
  content: string;
  imageUrl: string | null;
  imagePublicId: string | null;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BusinessFieldDTO {
  id: string;
  title: string;
  summary: string;
  description: string;
  iconName: string | null;
  imageUrl: string | null;
  imagePublicId: string | null;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryCategoryDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sortOrder: number;
  galleryCount?: number;
}

export interface GalleryDTO {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string;
  imagePublicId: string | null;
  categoryId: string | null;
  category: {
    id: string;
    name: string;
    slug: string;
  } | null;
  sortOrder: number;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export type MessageStatus = "UNREAD" | "READ" | "REPLIED" | "ARCHIVED";

export interface ContactMessageDTO {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: MessageStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CompanySettingDTO {
  id: string;
  companyName: string;
  tagline: string | null;
  address: string;
  phone: string;
  email: string;
  whatsappNumber: string;
  whatsappMessage: string;
  officeHours: string | null;
  mapsEmbedUrl: string | null;
  additionalInfo: string | null;
  logoUrl: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  updatedAt: string;
}

export interface AdminActivityDTO {
  id: string;
  action: string;
  entity: string;
  entityId: string | null;
  summary: string;
  createdAt: string;
  userName: string | null;
}

export interface DashboardStatsDTO {
  totalGalleries: number;
  publishedGalleries: number;
  totalCategories: number;
  totalProfiles: number;
  totalBusinessFields: number;
  totalMessages: number;
  unreadMessages: number;
  recentActivities: AdminActivityDTO[];
  recentMessages: ContactMessageDTO[];
  isDatabaseConnected: boolean;
}
