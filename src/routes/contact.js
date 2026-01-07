import express from "express";
import prisma from "../prisma.js";
import { sendMail } from "../mailer.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("CONTACT REQUEST BODY:", req.body);

    const {
      full_name,
      fullName,
      email,
      phone,
      company,
      service_interested,
      serviceInterested,
      project_budget,
      projectBudget,
      project_timeline,
      projectTimeline,
      project_details,
      projectDetails,
    } = req.body;

    // normalize inputs
    const name = full_name || fullName;
    const service = service_interested || serviceInterested;
    const budget = project_budget || projectBudget || "";
    const timeline = project_timeline || projectTimeline || "";
    const details = project_details || projectDetails || "";

    if (!name || !email || !service || !details) {
      return res.status(400).json({
        error: "Please fill required fields: name, email, service, and project details",
      });
    }

    // save to DB
    const submission = await prisma.contactSubmission.create({
      data: {
        fullName: name,
        email,
        phone: phone || null,
        company: company || null,
        serviceInterested: service,
        projectBudget: budget,
        projectTimeline: timeline,
        projectDetails: details,
      },
    });

    // USER EMAIL
    try {
      await sendMail({
        to: submission.email,
        subject: "Thanks for contacting Omnexia Technology",
        text: `Hi ${submission.fullName},

Thank you for reaching out to Omnexia Technology.
We have received your inquiry and will contact you shortly.

Best regards,
Omnexia Team`,
      });
    } catch (mailError) {
      console.error("User mail error:", mailError);
    }

    // ADMIN EMAIL
    try {
      const adminTo = process.env.ADMIN_EMAIL;
      if (adminTo) {
        await sendMail({
          to: adminTo,
          subject: `New Inquiry from ${submission.fullName}`,
          text: `New Contact Submission

Name: ${submission.fullName}
Email: ${submission.email}
Phone: ${submission.phone || "N/A"}
Company: ${submission.company || "N/A"}
Service: ${submission.serviceInterested}
Budget: ${submission.projectBudget}
Timeline: ${submission.projectTimeline}

Details:
${submission.projectDetails}`,
        });
      } else {
        console.warn("No ADMIN_EMAIL configured — admin notification skipped.");
      }
    } catch (mailError) {
      console.error("Admin mail error:", mailError);
    }

    return res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
    });
  } catch (error) {
    console.error("CONTACT API ERROR:", error);
    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

export default router;
