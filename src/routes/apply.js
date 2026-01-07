import express from "express";
import multer from "multer";
import path from "path";
import prisma from "../prisma.js";
import { sendMail } from "../mailer.js";
const router = express.Router();

/* ================= MULTER CONFIG ================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "media/resumes");
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

/* ================= ID GENERATOR ================= */
async function generateApplicationId() {
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");

  let counter = await prisma.applicationCounter.findUnique({
    where: { dateStr: today },
  });

  if (!counter) {
    counter = await prisma.applicationCounter.create({
      data: { dateStr: today, counter: 1 },
    });
  } else {
    counter = await prisma.applicationCounter.update({
      where: { dateStr: today },
      data: { counter: counter.counter + 1 },
    });
  }

  return `OMNCT${today}${String(counter.counter).padStart(3, "0")}`;
}

/* ================= APPLY ROUTE ================= */
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const {
      firstName,
      lastName,
      email,
      phone,
      education,
      institution,
      currentYear,
      major,
      coverLetter,
      skills,
      positionType,
      jobOpeningId,
    } = req.body;

    if (!firstName || !lastName || !email || !education || !coverLetter) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const uniqueId = await generateApplicationId();

    await prisma.jobApplication.create({
      data: {
        uniqueId,
        firstName,
        lastName,
        email,
        phone,
        education,
        institution,
        currentYear,
        major,
        coverLetter,
        skills,
        positionType,
        resume: req.file?.filename,
        jobOpeningId: jobOpeningId ? Number(jobOpeningId) : null,
      },
    });
    await sendMail({
      to: email,
      subject: "Application Received – Omnexia Technology",
      html: `
        <p>Dear ${firstName},</p>

        <p>Thank you for applying to <strong>Omnexia Technology</strong>.</p>

        <p>We have successfully received your application.</p>

        <p><strong>Application ID:</strong> ${uniqueId}</p>

        <p>Please keep this ID for future reference.</p>

        <p>Regards,<br/>
        Omnexia Technology<br/>
        HR Team</p>
      `,
    });

    res.status(201).json({
      message: "Application submitted successfully",
      unique_id: uniqueId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
