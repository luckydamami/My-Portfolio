import { Router } from "express";
import contactLimiter from "../middleware/contactLimiter.js";

import { createContactMessage } from "../controllers/contactController.js";

const router = Router();

// POST /api/contact
router.post("/", contactLimiter, createContactMessage);

export default router;
