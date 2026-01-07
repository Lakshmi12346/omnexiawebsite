import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.certificate.findUnique({
    where: { certificateId: "OMNCT202412001" },
  });

  if (existing) {
    console.log("ℹ️ Certificate already exists");
    return;
  }

  await prisma.certificate.create({
    data: {
      certificateId: "OMNCT202412001",
      candidateName: "Lakshmi Narasimha",
      email: "ln507684@gmail.com",
      courseName: "Full Stack Development",
      duration: "3 months",
      startDate: new Date("2024-01-01"),
      endDate: new Date("2024-03-31"),

      application: {
        create: {
          uniqueId: "OMNCT202412001",
          firstName: "Lakshmi",
          lastName: "Narasimha",
          email: "ln507684@gmail.com",
          phone: "9380425452",
          education: "B-Tech",
          institution: "Garden City University",
          coverLetter: "Test",
          resume: "resume.pdf",
        },
      },
    },
  });

  console.log("✅ Certificate created successfully");
}

main()
  .catch((err) => {
    console.error("❌ Error:", err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
