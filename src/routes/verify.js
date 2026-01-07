import express from "express";
import prisma from "../prisma.js";
import path from "path";

const router = express.Router();

// Download certificate
router.post("/download", async (req, res) => {
  const { applicationId, email } = req.body;

  const application = await prisma.jobApplication.findFirst({
    where: {
      uniqueId: applicationId,
      email,
    },
    include: {
      certificate: true,
    },
  });

  if (!application || !application.certificate) {
    return res.status(404).json({ error: "Certificate not available" });
  }

  if (application.certificate.downloaded) {
    return res.status(403).json({
      error:
        "You already downloaded a certificate. Please contact admin@omnexia.com or hr@omnexia.com",
    });
  }

  await prisma.certificate.update({
    where: { id: application.certificate.id },
    data: {
      downloaded: true,
      downloadedAt: new Date(),
    },
  });

  const filePath = path.join(
    process.cwd(),
    "media",
    "certificates",
    `${application.certificate.certificateId}.pdf`
  );

  res.download(filePath);
});

// Verify certificate (public)
router.get("/:certificateId", async (req, res) => {
  const { certificateId } = req.params;

  const cert = await prisma.certificate.findUnique({
    where: { certificateId },
    include: {
      application: true,
    },
  });

  if (!cert) {
    return res.status(404).json({ valid: false });
  }

  res.json({
    valid: true,
    candidateName: cert.candidateName,
    courseName: cert.courseName,
    duration: cert.duration,
    startDate: cert.startDate,
    endDate: cert.endDate,
    skillsLearned: cert.application.skillsLearned,
    projectsCompleted: cert.application.projectsCompleted,
  });
});

export default router;
