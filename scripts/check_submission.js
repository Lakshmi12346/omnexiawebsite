(async ()=>{
  const { PrismaClient } = require('@prisma/client')
  const db = new PrismaClient()
  try {
    const s = await db.contactSubmission.findFirst({ orderBy: { id: 'desc' } })
    console.log('Last submission:', s)
  } catch (e) {
    console.error(e)
  } finally {
    await db.$disconnect()
  }
})()
