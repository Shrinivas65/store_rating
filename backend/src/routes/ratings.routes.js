import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { upsertRating, ownerRatings } from "../controllers/ratings.controller.js";

export const ratingsRouter = Router();

ratingsRouter.post("/", requireAuth, requireRole("USER","ADMIN","OWNER"), upsertRating);
ratingsRouter.get("/owner/my-store", requireAuth, requireRole("OWNER"), ownerRatings);
