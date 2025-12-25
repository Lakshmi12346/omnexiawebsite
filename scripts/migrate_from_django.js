// Simple helper to migrate Django dumpdata JSON into Prisma DB (minimal mapping)
// Usage: node scripts/migrate_from_django.js /path/to/omnexia_app.json

const fs = require('fs')
const path = require('path')
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main(file) {
  if (!file) throw new Error('Provide path to Django dump JSON')
  const data = JSON.parse(fs.readFileSync(file, 'utf8'))

  // data is a list of objects with model names like 'omnexia_app.jobopening'
  const jobOpenings = data.filter(d => d.model && d.model.endsWith('jobopening'))
  const jobApplications = data.filter(d => d.model && d.model.endsWith('jobapplication'))
  const contacts = data.filter(d => d.model && d.model.endsWith('contactsubmission'))

  for (const j of jobOpenings) {
    const fields = j.fields
    await prisma.jobOpening.upsert({ where: { id: j.pk }, update: {}, create: {
      id: j.pk,
      title: fields.title,
      positionType: fields.position_type,
      department: fields.department,
      description: fields.description || '',
      requirements: fields.requirements || '',
      location: fields.location || 'Remote',
      isActive: fields.is_active ?? true,
      createdDate: fields.created_date ? new Date(fields.created_date) : undefined,
    }})
  }

  for (const c of contacts) {
    const f = c.fields
    await prisma.contactSubmission.create({ data: {
      fullName: f.full_name,
      email: f.email,
      phone: f.phone || null,
      company: f.company || null,
      serviceInterested: f.service_interested,
      projectBudget: f.project_budget,
      projectTimeline: f.project_timeline,
      projectDetails: f.project_details,
      createdAt: f.created_at ? new Date(f.created_at) : undefined,
    }})
  }

  for (const a of jobApplications) {
    const f = a.fields
    await prisma.jobApplication.create({ data: {
      uniqueId: f.unique_id || `MIG${a.pk}`,
      firstName: f.first_name || '',
      lastName: f.last_name || '',
      email: f.email || '',
      phone: f.phone || '',
      education: f.education || '',
      institution: f.institution || '',
      currentYear: f.current_year || '',
      major: f.major || '',
      linkedinUrl: f.linkedin_url || null,
      githubUrl: f.github_url || null,
      portfolioUrl: f.portfolio_url || null,
      jobOpeningId: f.job_opening || null,
      coverLetter: f.cover_letter || '',
      resume: f.resume || '',
      skills: f.skills || null,
      status: f.status || 'submitted',
      appliedDate: f.applied_date ? new Date(f.applied_date) : undefined,
      certificateIssued: f.certificate_issued ?? false,
      certificateIssueDate: f.certificate_issue_date ? new Date(f.certificate_issue_date) : null,
      internshipDuration: f.internship_duration || null,
      performanceScore: f.performance_score || null,
      skillsLearned: f.skills_learned || null,
      projectsCompleted: f.projects_completed || null,
    }})
  }

  console.log('Migration complete')
}

if (require.main === module) {
  const file = process.argv[2]
  main(file).catch(e => { console.error(e); process.exit(1) })
}

module.exports = { main }
