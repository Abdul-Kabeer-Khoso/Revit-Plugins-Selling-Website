import express from "express";
import { verifyFreePurchase } from "../controllers/freePurchaseController.js";

const router = express.Router();

router.post("/verify", verifyFreePurchase);

export default router;
