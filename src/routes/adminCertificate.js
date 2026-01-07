import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import prisma from "../prisma.js";

const router = express.Router();

/* ================= MULTER SETUP ================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "media/certificates";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  fileFilter: (_, file, cb) => {
    file.mimetype === "application/pdf"
      ? cb(null, true)
      : cb(new Error("Only PDF allowed"));
  },
});

/* ================= UPLOAD CERTIFICATE ================= */
/**
 * POST /api/admin/certificate/upload
 */
router.post("/upload", upload.single("certificate"), async (req, res) => {
  try {
    const {
      applicationId,
      certificateId,
      courseName,
      duration,
      startDate,
      endDate,
    } = req.body;

    if (!req.file || !applicationId || !certificateId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const application = await prisma.jobApplication.findUnique({
      where: { id: Number(applicationId) },
    });

    if (!application) {
      return res.status(404).json({ error: "Application not found" });
    }

    const cert = await prisma.certificate.upsert({
      where: { certificateId },
      update: {
        courseName,
        duration,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
      create: {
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

    res.json({
      message: "Certificate uploaded successfully",
      file: req.file.filename,
      certificate: cert,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Upload failed" });
  }
});

export default router;
