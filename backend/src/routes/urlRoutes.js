import express from "express";
import { createShortUrl, getOriginalUrl } from "../urlController.js";

const router = express.Router();

router.post("/shorten", createShortUrl);
router.post("/get-original", getOriginalUrl);

export default router;
