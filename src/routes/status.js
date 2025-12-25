const express = require('express')
const router = express.Router()
const prisma = require('../prisma')

// POST /api/status
router.post('/', async (req, res, next) => {
  try {
    const unique = (req.body.unique_id || '').trim().toUpperCase()
    if (!unique) return res.status(400).json({ error: 'unique_id required' })

    const app = await prisma.jobApplication.findUnique({ where: { uniqueId: unique } })
    if (!app) return res.status(404).json({ error: 'Invalid Unique ID' })

    res.json({ uniqueId: app.uniqueId, status: app.status })
  } catch (err) { next(err) }
})

module.exports = router
