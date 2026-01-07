import express from "express";
import prisma from "../prisma.js";
import bcrypt from "bcrypt";

const router = express.Router();

// POST /api/login/
router.post("/login/", async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "username and password required" });
    }

    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    req.session.user = {
      id: user.id,
      username: user.username,
      isStaff: user.isStaff,
    };

    res.json({
      message: "Login successful",
      username: user.username,
      is_staff: user.isStaff,
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/logout/
router.post("/logout/", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: "Logout failed" });
    }
    res.json({ message: "Logout successful" });
  });
});

// GET /api/user/
router.get("/user/", (req, res) => {
  if (req.session && req.session.user) {
    return res.json({
      is_authenticated: true,
      username: req.session.user.username,
      is_staff: req.session.user.isStaff,
    });
  }
  res.json({ is_authenticated: false });
});

export default router;
