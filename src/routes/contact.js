const express = require('express')
const router = express.Router()
const prisma = require('../prisma')
const { sendMail } = require('../mailer')

router.post('/', async (req, res, next) => {
  try {
    const {
      fullName, email, phone, company,
      serviceInterested, projectBudget, projectTimeline, projectDetails
    } = req.body

    if (!fullName || !email || !serviceInterested || !projectBudget || !projectTimeline || !projectDetails) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const submission = await prisma.contactSubmission.create({ data: {
      fullName, email, phone, company,
      serviceInterested, projectBudget, projectTimeline, projectDetails
    }})

    // Send thank-you email to user
    const userMessage = `Hi ${submission.fullName},\n\nThank you for reaching out to Omnexia Technology. We have received your inquiry and will get back to you shortly.\n\nBest,\nOmnexia Team`
    sendMail({ to: submission.email, subject: 'Thanks for contacting Omnexia', text: userMessage }).catch(console.error)

    // Send details to admin (FROM_EMAIL should be configured in env)
    const adminMessage = `New Contact Submission:\nName: ${submission.fullName}\nEmail: ${submission.email}\nService: ${submission.serviceInterested}\nBudget: ${submission.projectBudget}\nTimeline: ${submission.projectTimeline}\n\nDetails:\n${submission.projectDetails}`
    sendMail({ to: process.env.FROM_EMAIL, subject: `New Inquiry: ${submission.fullName}`, text: adminMessage }).catch(console.error)

    res.status(201).json({ message: 'Inquiry submitted' })
  } catch (err) { next(err) }
})

module.exports = router
