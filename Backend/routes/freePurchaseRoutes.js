import express from "express";
import {
  verifyFreePurchase,
  downloadFreePlugin,
} from "../controllers/freePurchaseController.js";

const router = express.Router();

router.post("/verify", verifyFreePurchase);
router.post("/download", downloadFreePlugin);

export default router;
