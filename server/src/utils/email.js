// src/utils/email.js
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Send an email verification link to the newly registered user.
 */
async function sendVerificationEmail(to, username, token) {
  const verifyUrl = `${process.env.CLIENT_URL}/verify-email?token=${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: "Verify your Blog account",
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:auto;padding:32px;background:#fff;border:1px solid #e5e7eb;border-radius:8px">
        <h2 style="color:#111;margin-bottom:8px">Hey ${username} 👋</h2>
        <p style="color:#374151;line-height:1.6">
          Thanks for signing up. Click the button below to verify your email address.
          This link expires in <strong>24 hours</strong>.
        </p>
        <a href="${verifyUrl}"
           style="display:inline-block;margin-top:24px;padding:12px 28px;background:#111;color:#fff;border-radius:6px;text-decoration:none;font-weight:600">
          Verify Email
        </a>
        <p style="color:#9ca3af;font-size:13px;margin-top:32px">
          If you didn't create an account, you can safely ignore this email.
        </p>
      </div>
    `,
  });
}

module.exports = { sendVerificationEmail };