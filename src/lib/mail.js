import nodemailer from 'nodemailer';

/**
 * Parse comma- or semicolon-separated notification recipient emails from env.
 * Falls back to CLINIC_EMAIL only when CONTACT_RECEIVERS / MAIL_RECEIVERS is unset.
 */
export function getNotificationRecipients(envKey = 'CONTACT_RECEIVERS') {
  const raw =
    process.env[envKey] ||
    process.env.CONTACT_RECEIVERS ||
    process.env.MAIL_RECEIVERS ||
    process.env.CLINIC_EMAIL ||
    '';

  const parsed = raw
    .split(/[,;]/)
    .map((addr) => addr.trim())
    .filter(Boolean);

  return [...new Set(parsed)];
}

/**
 * Build the clinic "From" header using CLINIC_EMAIL or SMTP_USER fallback.
 */
export function getClinicFromAddress() {
  const sender = (process.env.CLINIC_EMAIL || process.env.SMTP_USER || '').trim();
  return sender ? `PuriSkinClinic <${sender}>` : undefined;
}

/**
 * Create the shared Brevo SMTP transporter when credentials are present.
 */
export function createMailTransporter() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false, // true if using 465
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}
