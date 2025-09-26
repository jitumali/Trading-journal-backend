import express from "express";
import { loginController, register } from "../Controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", loginController);

export default router;
