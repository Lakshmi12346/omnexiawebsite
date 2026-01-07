import express from "express";
import adminCertificateRoutes from "./adminCertificate.js";
import contactRoutes from "./contact.js";
import applyRoutes from "./apply.js";
import statusRoutes from "./status.js";
import verifyRoutes from "./verify.js";
import authRoutes from "./auth.js";
import hrRoutes from "./hr.js";
import jobsRoutes from "./jobs.js";

const router = express.Router();

router.use("/jobs", jobsRoutes);
router.use("/contact", contactRoutes);
router.use("/apply", applyRoutes);
router.use("/status", statusRoutes);
router.use("/verify", verifyRoutes);
router.use("/", authRoutes);
router.use("/hr", hrRoutes);
router.use("/certificate", adminCertificateRoutes);


export default router;
