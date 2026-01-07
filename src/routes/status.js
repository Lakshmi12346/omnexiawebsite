import express from "express";
import prisma from "../prisma.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { applicationId, email } = req.body;

  const application = await prisma.jobApplication.findFirst({
    where: {
      uniqueId: applicationId,
      email,
    },
    include: {
      jobOpening: true,
    },
  });

  if (!application) {
    return res.status(404).json({ error: "Application not found" });
  }

  res.json({
    name: `${application.firstName} ${application.lastName}`,
    position: application.jobOpening?.title || "Internship",
    status: application.status,
    appliedDate: application.appliedDate,
    certificateIssued: application.certificateIssued,
  });
});

export default router;
