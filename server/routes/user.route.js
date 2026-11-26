import express from "express";
import { getMe, updateDropLocation } from "../controllers/user.controller.js";
import { isAuth } from "../middlewares/isAuth.js";
const router = express.Router();

router.get("/user/get", isAuth, getMe);
router.post("/user/update-drop-location", isAuth, updateDropLocation);

export default router;
