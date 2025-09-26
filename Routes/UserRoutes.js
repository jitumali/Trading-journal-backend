import express from "express";
import { verifyToken } from "../Middleware/verifyToken.js";
import { GetCurrentUser } from "../Controllers/UserController.js";

const router = express.Router();

router.get("", verifyToken, GetCurrentUser);
// router.put("/:_id", verifyToken, UpdateUserController);

export default router;
