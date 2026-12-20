export type UserRole =
  | "super_admin"
  | "admin"
  | "content_editor"
  | "consultant"
  | "client";

export type ApprovalStatus = "draft" | "pending_approval" | "published" | "archived";

export type ConsultationStatus =
  | "pending"
  | "approved"
  | "rescheduled"
  | "declined"
  | "completed";

export type EnquiryStatus = "unread" | "read" | "responded" | "archived";

export interface SiteSettings {
  organizationName: string;
  tagline: string;
  managingDirector: string;
  primaryPhone: string;
  alternativePhone: string;
  email: string;
  website: string;
  address: string;
  city: string;
  state: string;
  country: string;
  logoUrl: string | null;
  companyProfilePdfUrl: string | null;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  businessHours: string;
  whatsappNumber: string;
  whatsappConfirmed: boolean;
  officeMapConfirmed: boolean;
  officeLatitude: number | null;
  officeLongitude: number | null;
  socialLinks: {
    linkedin: string;
    twitter: string;
    facebook: string;
    instagram: string;
  };
  seoTitle: string;
  seoDescription: string;
  googleAnalyticsId: string;
  emailNotificationsEnabled: boolean;
  adminNotificationEmail: string;
  enableClientPortal: boolean;
  privacyPolicySummary: string;
  termsSummary: string;
  dataRetentionDays: number;
}

export interface HomepageContent {
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  introHeading: string;
  introBody: string;
  ctaHeadline: string;
  ctaSubtext: string;
  requiresApproval: boolean;
}

export interface CorporateProfile {
  overview: string;
  history: string;
  mission: string;
  vision: string;
  coreValues: { title: string; description: string }[];
  leadershipPhilosophy: string;
  methodologySummary: string;
  objectives: string[];
  excellenceCommitment: string;
  requiresApproval: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  purpose: string;
  methodology: string[];
  deliverables: string[];
  benefits: string[];
  icon: string;
  featured: boolean;
  displayOrder: number;
  status: ApprovalStatus;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IndustryItem {
  id: string;
  slug: string;
  name: string;
  icon: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  relevantServices: string[];
  displayOrder: number;
  status: ApprovalStatus;
  verified: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  industry: string;
  serviceCategory: string;
  year: number;
  projectType: string;
  clientName: string;
  anonymized: boolean;
  overview: string;
  executiveSummary: string;
  background: string;
  challenges: string[];
  objectives: string[];
  methodology: string[];
  toolsUsed: string[];
  solutionsDelivered: string[];
  outcomes: string[];
  recommendations: string[];
  imageUrl: string | null;
  featured: boolean;
  status: ApprovalStatus;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  isLeadership: boolean;
  photoUrl: string | null;
  bio: string;
  qualifications: string[];
  certifications: string[];
  expertise: string[];
  experienceSummary: string;
  achievements: string[];
  linkedinUrl: string;
  email: string;
  phone: string;
  displayOrder: number;
  status: ApprovalStatus;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  authorId: string | null;
  authorName: string;
  authorRole: string;
  coverImageUrl: string | null;
  resourceFileUrl: string | null;
  resourceFileName: string | null;
  readingTimeMinutes: number;
  featured: boolean;
  tags: string[];
  status: ApprovalStatus;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  fileUrl: string;
  fileName: string;
  fileSize: string;
  downloadCount: number;
  status: ApprovalStatus;
  createdAt: string;
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  suffix: string;
  description: string;
  displayOrder: number;
  verified: boolean;
  showOnPublic: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  organization: string;
  quote: string;
  anonymized: boolean;
  verified: boolean;
  status: ApprovalStatus;
  createdAt: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  sector: string;
  logoUrl: string | null;
  websiteUrl: string;
  verified: boolean;
  status: ApprovalStatus;
  displayOrder: number;
}

export interface ConsultationRequest {
  id: string;
  referenceNumber: string;
  fullName: string;
  organizationName: string;
  email: string;
  phone: string;
  serviceId: string | null;
  serviceName: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: "virtual" | "physical";
  projectDescription: string;
  estimatedBudget: string;
  attachmentUrl: string | null;
  attachmentName: string | null;
  privacyConsent: boolean;
  status: ConsultationStatus;
  internalNotes: string;
  assignedTo: string | null;
  rescheduledDate: string | null;
  rescheduledTime: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ContactEnquiry {
  id: string;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  privacyConsent: boolean;
  status: EnquiryStatus;
  responseNote: string;
  respondedAt: string | null;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  name: string;
  consentGiven: boolean;
  subscribedAt: string;
}

export interface MediaAsset {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  url: string;
  category: "logo" | "project" | "team" | "article" | "document" | "general";
  uploadedBy: string;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  active: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  actorEmail: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string;
  details: string;
  createdAt: string;
}

export interface ClientPortalProject {
  id: string;
  clientEmail: string;
  clientOrganization: string;
  title: string;
  serviceCategory: string;
  assignedConsultant: string;
  progressPercent: number;
  status: "scoping" | "active" | "review" | "completed";
  startDate: string;
  targetEndDate: string;
  milestones: {
    id: string;
    title: string;
    dueDate: string;
    status: "pending" | "in_progress" | "completed";
  }[];
  documents: {
    id: string;
    title: string;
    type: "report" | "client_upload" | "brief";
    fileUrl: string;
    uploadedBy: string;
    uploadedAt: string;
  }[];
  messages: {
    id: string;
    senderName: string;
    senderRole: "client" | "consultant";
    body: string;
    createdAt: string;
  }[];
  invoices: {
    id: string;
    invoiceNumber: string;
    amountNgn: number;
    status: "pending" | "paid" | "overdue";
    issuedDate: string;
    dueDate: string;
  }[];
  feedback: string;
}

export interface DataStore {
  settings: SiteSettings;
  homepage: HomepageContent;
  corporate: CorporateProfile;
  services: ServiceItem[];
  industries: IndustryItem[];
  projects: ProjectItem[];
  team: TeamMember[];
  articles: ArticleItem[];
  resources: ResourceItem[];
  metrics: ImpactMetric[];
  testimonials: TestimonialItem[];
  partners: PartnerItem[];
  consultations: ConsultationRequest[];
  enquiries: ContactEnquiry[];
  newsletter: NewsletterSubscriber[];
  media: MediaAsset[];
  users: AdminUser[];
  activityLogs: ActivityLog[];
  clientProjects: ClientPortalProject[];
  analytics: {
    monthlyVisitors: { month: string; visitors: number; enquiries: number; bookings: number }[];
  };
}
