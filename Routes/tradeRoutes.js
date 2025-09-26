import express from "express";
import { addTrade, getTrades } from "../Controllers/tradeController.js";
import { verifyToken } from "../Middleware/verifyToken.js";
const router = express.Router();
router.route("/").get(verifyToken, getTrades).post(verifyToken, addTrade);
export default router;
