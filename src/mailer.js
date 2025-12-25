const nodemailer = require('nodemailer')
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL } = process.env

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT ? Number(SMTP_PORT) : 587,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  }
})

async function sendMail(opts) {
  const message = Object.assign({ from: FROM_EMAIL }, opts)
  return transporter.sendMail(message)
}

module.exports = { sendMail }
