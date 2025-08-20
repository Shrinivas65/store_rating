import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { metrics, createUser, listUsers, userDetail, createStore, listStoresAdmin } from "../controllers/admin.controller.js";

export const adminRouter = Router();
adminRouter.use(requireAuth, requireRole("ADMIN"));
adminRouter.get("/metrics", metrics);
adminRouter.post("/users", createUser);
adminRouter.get("/users", listUsers);
adminRouter.get("/users/:id", userDetail);
adminRouter.post("/stores", createStore);
adminRouter.get("/stores", listStoresAdmin);
