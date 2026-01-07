import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  /* ================= JOB OPENINGS ================= */
  const jobCount = await prisma.jobOpening.count();

  if (jobCount === 0) {
    await prisma.jobOpening.createMany({
      data: [
        {
          title: "Front-End Development Intern",
          positionType: "Internship",
          department: "Engineering",
          description: "Develop responsive UI",
          requirements: "HTML, CSS, JS, React",
        },
        {
          title: "Back-End Development Intern",
          positionType: "Internship",
          department: "Engineering",
          description: "Build APIs and DBs",
          requirements: "Node.js, Express, SQL",
        },
        {
          title: "Graphic Designer",
          positionType: "Internship",
          department: "Design",
          description: "Create marketing designs",
          requirements: "Figma, Photoshop",
        },
      ],
    });
    console.log("✅ Seeded job openings");
  }

  /* ================= ADMIN USER ================= */
  const userCount = await prisma.user.count();

  if (userCount === 0) {
    const pass = process.env.ADMIN_PASSWORD || "admin123";
    const hash = await bcrypt.hash(pass, 10);

    await prisma.user.create({
      data: {
        username: "admin",
        password: hash,
        isStaff: true,
        isSuperuser: true,
      },
    });

    console.log("✅ Created admin → admin /", pass);
  }

  /* ================= CERTIFICATE SEED ================= */
  const application = await prisma.jobApplication.findFirst({
    where: {
      uniqueId: "OMNCT202412001", // 🔴 MUST MATCH DB
    },
  });

  if (!application) {
    console.log("⚠️ No job application found → skipping certificate");
    return;
  }

  const certExists = await prisma.certificate.findUnique({
     where: {
    certificateId: applicationId,
    email: email,
  },
  include: { application: true },
});

  if (!certExists) {
    await prisma.certificate.create({
      data: {
        certificateId: application.uniqueId,
        candidateName: `${application.firstName} ${application.lastName}`,
        email: application.email,
        courseName: "Internship Program",
        duration: "3 Months",
        startDate: new Date("2024-09-01"),
        endDate: new Date("2024-12-01"),
        applicationId: application.id,
      },
    });

    console.log("✅ Certificate created for", application.uniqueId);
  } else {
    console.log("ℹ️ Certificate already exists");
  }
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
