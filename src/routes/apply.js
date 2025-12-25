const express = require('express')
const router = express.Router()
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const prisma = require('../prisma')
const { sendMail } = require('../mailer')

const uploadDir = path.join(process.cwd(), 'media', 'resumes')
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true })

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    const base = path.basename(file.originalname, ext).replace(/[^a-z0-9_-]/ig, '')
    const fname = `${Date.now()}-${base}${ext}`
    cb(null, fname)
  }
})

function fileFilter(req, file, cb) {
  const allowed = ['.pdf', '.docx']
  const ext = path.extname(file.originalname).toLowerCase()
  if (!allowed.includes(ext)) return cb(new Error('Only PDF and DOCX allowed'))
  cb(null, true)
}

const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } })

// POST /api/apply
router.post('/', upload.single('resume'), async (req, res, next) => {
  try {
    const body = req.body
    const required = ['firstName', 'lastName', 'email', 'phone', 'education', 'institution', 'currentYear', 'major', 'coverLetter']
    for (const k of required) if (!body[k]) return res.status(400).json({ error: `${k} is required` })
    if (!req.file) return res.status(400).json({ error: 'Resume file is required (pdf/docx)' })

    // Get today's dateStr like DDMMYY
    const d = new Date()
    const dateStr = String(d.getDate()).padStart(2, '0') + String(d.getMonth() + 1).padStart(2, '0') + String(d.getFullYear()).slice(-2)

    // Upsert counter for this date and increment
    const counterRecord = await prisma.applicationCounter.upsert({
      where: { dateStr },
      update: { counter: { increment: 1 } },
      create: { dateStr, counter: 1 }
    })

    const serial = String(counterRecord.counter).padStart(3, '0')
    const uniqueId = `OMNT${dateStr}${serial}`

    const application = await prisma.jobApplication.create({ data: {
      uniqueId,
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      education: body.education,
      institution: body.institution,
      currentYear: body.currentYear,
      major: body.major,
      linkedinUrl: body.linkedinUrl || null,
      githubUrl: body.githubUrl || null,
      portfolioUrl: body.portfolioUrl || null,
      jobOpeningId: body.jobOpeningId ? Number(body.jobOpeningId) : null,
      coverLetter: body.coverLetter,
      resume: `/media/resumes/${req.file.filename}`,
      skills: body.skills || null
    }})

    // Send confirmation email to applicant
    const subject = `Application Submitted - ${application.uniqueId}`
    const text = `Hi ${application.firstName},\n\nThank you for applying. Your application ID is ${application.uniqueId}.\n\nBest,\nOmnexia Team`
    sendMail({ to: application.email, subject, text }).catch(console.error)

    // Notify admin
    const adminMsg = `New application ${application.uniqueId} by ${application.firstName} ${application.lastName}`
    sendMail({ to: process.env.FROM_EMAIL, subject: `New Application ${application.uniqueId}`, text: adminMsg }).catch(console.error)

    res.status(201).json({ uniqueId: application.uniqueId })
  } catch (err) { next(err) }
})

module.exports = router
