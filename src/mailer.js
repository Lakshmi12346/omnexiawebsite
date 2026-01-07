import nodemailer from "nodemailer";

let transporter = null;

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP not configured");
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: false, // STARTTLS
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false, // ✅ REQUIRED on Windows
    },
  });
}

export async function sendMail({ to, subject, text, html, from }) {
  if (!transporter) {
    transporter = createTransporter();
  }

  return transporter.sendMail({
    from: from || `"Omnexia Technology" <${process.env.SMTP_USER}>`,
    to,
    subject,
    text,
    html,
  });
}
