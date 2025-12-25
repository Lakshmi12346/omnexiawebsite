const express = require('express')
const router = express.Router()
const prisma = require('../prisma')

// GET /api/jobs
router.get('/', async (req, res, next) => {
  try {
    const jobs = await prisma.jobOpening.findMany({ where: { isActive: true }, orderBy: { createdDate: 'desc' } })
    res.json(jobs)
  } catch (err) { next(err) }
})

// GET /api/jobs/:id
router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const job = await prisma.jobOpening.findUnique({ where: { id } })
    if (!job || !job.isActive) return res.status(404).json({ error: 'Not found' })
    res.json(job)
  } catch (err) { next(err) }
})

module.exports = router
