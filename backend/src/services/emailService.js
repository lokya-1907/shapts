import nodemailer from 'nodemailer';
import env from '../config/env.js';

const transporter = nodemailer.createTransport({
  host: env.nodemailer.host,
  port: env.nodemailer.port,
  secure: false,
  auth: {
    user: env.nodemailer.user,
    pass: env.nodemailer.pass
  }
});

export const sendMail = async ({ to, subject, html }) => {
  if (!env.nodemailer.user) {
    console.warn('Email credentials missing, skipping sendMail');
    return null;
  }
  const info = await transporter.sendMail({
    from: `SHAPTS <${env.nodemailer.user}>`,
    to,
    subject,
    html
  });
  return info;
};

export default { sendMail };

