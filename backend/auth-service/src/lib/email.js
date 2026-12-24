import 'dotenv/config'
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: { user: process.env.EMAIL, pass: process.env.EMAIL_PASS || process.env.PASS },
})

export async function sendMail(to, subject, html) {
  if (!process.env.EMAIL || !(process.env.EMAIL_PASS || process.env.PASS)) throw new Error('Auth email credentials are not configured.')
  return transporter.sendMail({ from: process.env.EMAIL, to, subject, html })
}
