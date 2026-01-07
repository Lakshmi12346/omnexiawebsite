import express from "express";
import prisma from "../prisma.js";

const router = express.Router();

function ensureAdmin(req, res, next) {
  if (req.session && req.session.user && req.session.user.isStaff) return next()
  return res.status(403).json({ error: 'Forbidden' })
}

// GET /api/hr/dashboard/
router.get('/dashboard/', ensureAdmin, async (req, res, next) => {
  try {
    const applications = await prisma.jobApplication.findMany()
    const data = {
      total_applications: applications.length,
      new_applications: applications.filter(a => a.status === 'submitted').length,
      shortlisted_count: applications.filter(a => a.status === 'shortlisted').length,
      hired_count: applications.filter(a => a.status === 'hired').length,
      recent_applications: await prisma.jobApplication.findMany({ orderBy: { appliedDate: 'desc' }, take: 5 })
    }
    res.json(data)
  } catch (err) { next(err) }
})

// GET /api/hr/applications/
router.get('/applications/', ensureAdmin, async (req, res, next) => {
  try {
    const applications = await prisma.jobApplication.findMany({ orderBy: { appliedDate: 'desc' } })
    res.json(applications)
  } catch (err) { next(err) }
})

// GET /api/hr/applications/:id/
router.get('/applications/:id/', ensureAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const application = await prisma.jobApplication.findUnique({ where: { id } })
    if (!application) return res.status(404).json({ error: 'Not found' })
    res.json(application)
  } catch (err) { next(err) }
})

// PUT /api/hr/applications/:id/
router.put('/applications/:id/', ensureAdmin, async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const allowed = ['status','certificateIssued','certificateIssueDate','internshipDuration','performanceScore','skillsLearned','projectsCompleted']
    const data = {}
    for (const k of allowed) if (req.body[k] !== undefined) data[k] = req.body[k]

    const updated = await prisma.jobApplication.update({ where: { id }, data })
    res.json({ message: 'Updated', application: updated })
  } catch (err) { next(err) }
})

router.post("/issue-certificate", async (req, res) => {
  const {
    applicationId,
    courseName,
    duration,
    startDate,
    endDate,
  } = req.body;

  const application = await prisma.jobApplication.findUnique({
    where: { id: applicationId },
  });

  if (!application) {
    return res.status(404).json({ error: "Application not found" });
  }

  const certificateId = application.uniqueId;

  const certificate = await prisma.certificate.create({
    data: {
      certificateId,
      candidateName: `${application.firstName} ${application.lastName}`,
      email: application.email,
      courseName,
      duration,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      applicationId: application.id,
    },
  });

  res.json({ success: true, certificate });
});


export default router;
