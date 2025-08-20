import jwt from "jsonwebtoken";
import { env } from "../env.js";

export const sign = (payload) => jwt.sign(payload, env.JWT_SECRET, { expiresIn: "2h" });
export const verify = (token) => jwt.verify(token, env.JWT_SECRET);
