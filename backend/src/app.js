import express from "express";
import cors from "cors";
import { authRouter } from "./routes/auth.routes.js";
import { adminRouter } from "./routes/admin.routes.js";
import { storesRouter } from "./routes/stores.routes.js";
import { ratingsRouter } from "./routes/ratings.routes.js";
import { errorHandler } from "./middleware/error.js";

export const createApp = () => {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/", (_req, res) => res.json({ ok: true, service: "store-ratings-backend" }));

  app.use("/api/auth", authRouter);
  app.use("/api/admin", adminRouter);
  app.use("/api/stores", storesRouter);
  app.use("/api/ratings", ratingsRouter);

  app.use(errorHandler);
  return app;
};
