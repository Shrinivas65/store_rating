import { Router } from "express";
import { listStores, storeDetail } from "../controllers/stores.controller.js";
import jwt from "jsonwebtoken";
import { env } from "../env.js";

export const storesRouter = Router();

function requireAuthOptional(req, res, next) {
  const header = req.headers.authorization;
  if (header && header.startsWith("Bearer ")) {
    try {
      const token = header.split(" ")[1];
      req.user = jwt.verify(token, env.JWT_SECRET);
    } catch {}
  }
  next();
}

storesRouter.get("/", requireAuthOptional, listStores);
storesRouter.get("/:id", storeDetail);
