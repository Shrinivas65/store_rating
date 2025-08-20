import { Router } from "express";
import { signup, login, changePassword } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.js";

export const authRouter = Router();
authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/change-password", requireAuth, changePassword);
