const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()
const bcrypt = require('bcrypt')

async function main() {
  // Placeholder seed. Populate sample jobs if DB is empty.
  const jobCount = await prisma.jobOpening.count()
  if (jobCount === 0) {
    await prisma.jobOpening.createMany({
      data: [
        { title: 'Software Intern', positionType: 'intern', department: 'development', description: 'Internship role', requirements: 'Basics', location: 'Remote' },
        { title: 'Frontend Developer', positionType: 'full_time', department: 'web', description: 'Work on front-end', requirements: 'React', location: 'Remote' }
      ]
    })
    console.log('Seeded jobs')
  }

  const userCount = await prisma.user.count()
  if (userCount === 0) {
    const pass = process.env.ADMIN_PASSWORD || 'admin123'
    const hash = await bcrypt.hash(pass, 10)
    await prisma.user.create({ data: { username: 'admin', password: hash, isStaff: true, isSuperuser: true } })
    console.log('Created default admin user: username=admin, password=', pass)
  }
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
