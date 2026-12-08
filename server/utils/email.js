import nodemailer from 'nodemailer';

export const sendEmail = async (options) => {
  if (
    !process.env.SMTP_USER ||
    process.env.SMTP_USER === 'your_email@gmail.com' ||
    !process.env.SMTP_PASS ||
    process.env.SMTP_PASS.startsWith('your_')
  ) {
    console.log(`[Email Simulation] To: ${options.email} | Subject: ${options.subject}`);
    console.log(`[Email Simulation Content]:\n${options.message || options.html}`);
    return true;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"DSA Hub" <${process.env.SMTP_USER}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html,
  };

  const info = await transporter.sendMail(mailOptions);
  return info;
};

export const sendVerificationEmail = async (user, token) => {
  const verifyUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/verify-email/${token}`;
  const message = `Hello ${user.fullName},\n\nPlease verify your email for DSA Hub by clicking: ${verifyUrl}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
      <h2 style="color: #4f46e5;">Welcome to DSA Hub! 🚀</h2>
      <p>Hi ${user.fullName},</p>
      <p>Thank you for registering. Please confirm your email address to activate your account and start your DSA learning roadmap:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${verifyUrl}" style="background-color: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Verify Email Address</a>
      </div>
      <p style="color: #64748b; font-size: 14px;">If you did not create an account, please ignore this email.</p>
    </div>
  `;
  return sendEmail({
    email: user.email,
    subject: 'Verify your email - DSA Hub',
    message,
    html,
  });
};

export const sendPasswordResetEmail = async (user, resetToken) => {
  const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;
  const message = `You requested a password reset. Reset your password at: ${resetUrl}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
      <h2 style="color: #4f46e5;">Reset Your DSA Hub Password</h2>
      <p>Hi ${user.fullName},</p>
      <p>You requested a password reset. Click the button below to set a new password:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${resetUrl}" style="background-color: #4f46e5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Reset Password</a>
      </div>
      <p style="color: #64748b; font-size: 14px;">This link will expire in 30 minutes. If you did not request this, you can safely ignore this email.</p>
    </div>
  `;
  return sendEmail({
    email: user.email,
    subject: 'Password Reset Request - DSA Hub',
    message,
    html,
  });
};
