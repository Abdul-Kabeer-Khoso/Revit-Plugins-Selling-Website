import express from "express";

import {
  getAllFreeDownloads,
  getFreeDownload,
  addFreeDownload,
  editFreeDownload,
  deleteFreeDownload,
} from "../controllers/freeDownloadController.js";

const router = express.Router();

router.get("/", getAllFreeDownloads);
router.get("/:id", getFreeDownload);
router.post("/", addFreeDownload);
router.put("/:id", editFreeDownload);
router.delete("/:id", deleteFreeDownload);

export default router;
