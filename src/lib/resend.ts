import { Resend } from "resend";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.trim().length > 0);
}

interface ContactEmailPayload {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  recipientEmail?: string;
}

export async function sendContactNotificationEmail(
  payload: ContactEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY belum dikonfigurasi." };
  }

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    "PT Sarana Mitralindo Utama <onboarding@resend.dev>";
  const toEmail =
    process.env.CONTACT_TO_EMAIL ||
    payload.recipientEmail ||
    "";

  if (!toEmail || !toEmail.includes("@")) {
    return { sent: false, reason: "Email penerima (CONTACT_TO_EMAIL) belum dikonfigurasi." };
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(payload.fullName);
  const safeEmail = escapeHtml(payload.email);
  const safePhone = escapeHtml(payload.phone);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, "<br/>");

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: payload.email,
    subject: `[Website Contact] ${payload.subject}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, sans-serif; max-width: 600px; margin: 0 auto; color: #071B35; background: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 16px; overflow: hidden;">
        <div style="background: #0B3D91; padding: 24px 32px; color: #FFFFFF;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.85;">Pesan Baru dari Website</p>
          <h1 style="margin: 8px 0 0; font-size: 20px; font-weight: 600;">PT SARANA MITRALINDO UTAMA</h1>
        </div>
        <div style="padding: 28px 32px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #64748B; width: 130px;">Nama Lengkap</td>
              <td style="padding: 8px 0; font-weight: 600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B;">Email</td>
              <td style="padding: 8px 0;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B;">Nomor Telepon</td>
              <td style="padding: 8px 0;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748B;">Subjek</td>
              <td style="padding: 8px 0; font-weight: 600;">${safeSubject}</td>
            </tr>
          </table>
          <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 20px 0;" />
          <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #64748B;">Isi Pesan</p>
          <p style="margin: 0; font-size: 15px; line-height: 1.65; color: #0F172A;">${safeMessage}</p>
        </div>
        <div style="background: #F8FAFC; padding: 16px 32px; font-size: 12px; color: #64748B;">
          Email ini dikirim otomatis dari formulir kontak website resmi PT SARANA MITRALINDO UTAMA.
        </div>
      </div>
    `,
  });

  if (error) {
    console.error("Resend email error:", error);
    return { sent: false, reason: "Gagal mengirim notifikasi email." };
  }

  return { sent: true };
}
