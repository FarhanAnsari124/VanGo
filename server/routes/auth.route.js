import express from "express";
import { login, register } from "../controllers/auth.controller.js";
import { getMe } from "../controllers/user.controller.js";
import { isAuth } from "../middlewares/isAuth.js";
const router = express.Router();
router.post("/auth/register", register);
router.post("/auth/login", login);
router.get("/auth/get", isAuth, getMe);

export default router;
