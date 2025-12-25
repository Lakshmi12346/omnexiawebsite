const express = require('express')
const router = express.Router()
const prisma = require('../prisma')

// POST /api/verify
router.post('/', async (req, res, next) => {
  try {
    const unique = (req.body.unique_id || '').trim().toUpperCase()
    if (!unique) return res.status(400).json({ error: 'unique_id required' })

    const app = await prisma.jobApplication.findUnique({ where: { uniqueId: unique } })
    if (!app) return res.status(404).json({ error: 'Invalid Unique ID' })
    if (!app.certificateIssued) return res.status(404).json({ error: 'Certificate not issued yet' })

    res.json({ uniqueId: app.uniqueId, fullName: `${app.firstName} ${app.lastName}`, certificate_issue_date: app.certificateIssueDate, internship_duration: app.internshipDuration, performance_score: app.performanceScore, skills_learned: app.skillsLearned, projects_completed: app.projectsCompleted })
  } catch (err) { next(err) }
})

module.exports = router
