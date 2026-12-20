import { z } from "zod";

export const consultationSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  organizationName: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(30),
  serviceId: z.string().trim().max(100).optional().nullable(),
  serviceName: z.string().trim().min(2, "Please select a consultancy service").max(160),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid preferred date"),
  preferredTime: z.string().trim().min(2, "Please choose a preferred time").max(30),
  consultationType: z.enum(["virtual", "physical"]),
  projectDescription: z
    .string()
    .trim()
    .min(15, "Please provide a brief project description (at least 15 characters)")
    .max(4000),
  estimatedBudget: z.string().trim().max(100).optional().default(""),
  attachmentUrl: z.string().trim().max(500).optional().nullable(),
  attachmentName: z.string().trim().max(255).optional().nullable(),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: "You must consent to the Privacy Policy before submitting.",
    }),
  }),
});

export const contactEnquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  organization: z.string().trim().max(160).optional().default(""),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  phone: z.string().trim().max(30).optional().default(""),
  subject: z.string().trim().min(3, "Please enter a subject").max(160),
  message: z
    .string()
    .trim()
    .min(10, "Please include at least 10 characters in your message")
    .max(4000),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: "You must consent to the Privacy Policy to send an enquiry.",
    }),
  }),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(160),
  name: z.string().trim().max(120).optional().default(""),
  consentGiven: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you agree to receive updates.",
    }),
  }),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const serviceUpdateSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(160).optional(),
  shortDescription: z.string().trim().min(10).max(400),
  purpose: z.string().trim().min(10).max(2000),
  methodology: z.array(z.string().trim().min(1)).default([]),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  benefits: z.array(z.string().trim().min(1)).default([]),
  icon: z.string().trim().default("BarChart3"),
  featured: z.boolean().default(false),
  status: z.enum(["draft", "pending_approval", "published", "archived"]).default("pending_approval"),
  verified: z.boolean().default(false),
});

export const ALLOWED_UPLOAD_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/csv",
]);

export const MAX_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
