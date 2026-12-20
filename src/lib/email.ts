import { Resend } from "resend";
import type { ConsultationRequest, ContactEnquiry } from "@/lib/types";

function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

const FROM_EMAIL =
  process.env.EMAIL_FROM || "DAAC Data Consult <noreply@daacdataconsult.com.ng>";
const ADMIN_EMAIL =
  process.env.ADMIN_NOTIFICATION_EMAIL || "daacdataconsult@gmail.com";

export async function sendEmailSafe(params: {
  to: string | string[];
  subject: string;
  html: string;
}): Promise<{ delivered: boolean; mode: "resend" | "log" }> {
  const resend = getResend();
  if (!resend) {
    console.info(
      `[DAAC Email Dry-Run] To: ${Array.isArray(params.to) ? params.to.join(", ") : params.to} | Subject: ${params.subject}`
    );
    return { delivered: false, mode: "log" };
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: params.to,
      subject: params.subject,
      html: params.html,
    });
    return { delivered: true, mode: "resend" };
  } catch (err) {
    console.error("[DAAC Email Error]", err);
    return { delivered: false, mode: "log" };
  }
}

export async function notifyConsultationSubmitted(
  booking: ConsultationRequest
): Promise<void> {
  const clientHtml = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#0F172A">
      <div style="background:#07154D;color:#FFFFFF;padding:24px 28px;border-radius:12px 12px 0 0">
        <h2 style="margin:0;font-size:20px">DAAC Data Consult</h2>
        <p style="margin:6px 0 0;color:#F5B51B;font-size:13px">Consultation Request Received</p>
      </div>
      <div style="border:1px solid #E2E8F0;border-top:none;padding:24px 28px;border-radius:0 0 12px 12px">
        <p>Dear ${escapeHtml(booking.fullName)},</p>
        <p>Thank you for contacting <strong>DAAC Data Consult</strong>. Your consultation request has been received and is currently <strong>pending review</strong> by our team.</p>
        <p style="background:#F8FAFC;border:1px solid #E2E8F0;padding:14px 16px;border-radius:8px">
          <strong>Reference Number:</strong> ${escapeHtml(booking.referenceNumber)}<br/>
          <strong>Service:</strong> ${escapeHtml(booking.serviceName)}<br/>
          <strong>Preferred Slot:</strong> ${escapeHtml(booking.preferredDate)} at ${escapeHtml(booking.preferredTime)}<br/>
          <strong>Type:</strong> ${booking.consultationType === "virtual" ? "Virtual Consultation" : "Physical Meeting (Kano)"}<br/>
          <strong>Status:</strong> Pending Approval
        </p>
        <p style="font-size:13px;color:#64748B">Please note that your preferred date and time are not confirmed until you receive formal approval from our consultancy team.</p>
      </div>
    </div>
  `;

  const adminHtml = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#0F172A">
      <h3>New Consultation Request: ${escapeHtml(booking.referenceNumber)}</h3>
      <p><strong>Name:</strong> ${escapeHtml(booking.fullName)}</p>
      <p><strong>Organization:</strong> ${escapeHtml(booking.organizationName || "Individual / Not specified")}</p>
      <p><strong>Email:</strong> ${escapeHtml(booking.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(booking.phone)}</p>
      <p><strong>Service:</strong> ${escapeHtml(booking.serviceName)}</p>
      <p><strong>Preferred Date/Time:</strong> ${escapeHtml(booking.preferredDate)} ${escapeHtml(booking.preferredTime)} (${escapeHtml(booking.consultationType)})</p>
      <p><strong>Budget:</strong> ${escapeHtml(booking.estimatedBudget || "Not specified")}</p>
      <p><strong>Description:</strong><br/>${escapeHtml(booking.projectDescription)}</p>
    </div>
  `;

  await Promise.all([
    sendEmailSafe({
      to: booking.email,
      subject: `Consultation Request Received (${booking.referenceNumber}) — DAAC Data Consult`,
      html: clientHtml,
    }),
    sendEmailSafe({
      to: ADMIN_EMAIL,
      subject: `[Admin] New Consultation Request — ${booking.referenceNumber}`,
      html: adminHtml,
    }),
  ]);
}

export async function notifyEnquirySubmitted(
  enquiry: ContactEnquiry
): Promise<void> {
  await sendEmailSafe({
    to: ADMIN_EMAIL,
    subject: `[Enquiry] ${enquiry.subject} — from ${enquiry.fullName}`,
    html: `
      <div style="font-family:Inter,Arial,sans-serif;color:#0F172A">
        <h3>New Contact Enquiry</h3>
        <p><strong>From:</strong> ${escapeHtml(enquiry.fullName)} (${escapeHtml(enquiry.email)})</p>
        <p><strong>Organization:</strong> ${escapeHtml(enquiry.organization || "—")}</p>
        <p><strong>Phone:</strong> ${escapeHtml(enquiry.phone || "—")}</p>
        <p><strong>Subject:</strong> ${escapeHtml(enquiry.subject)}</p>
        <p><strong>Message:</strong><br/>${escapeHtml(enquiry.message)}</p>
      </div>
    `,
  });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
