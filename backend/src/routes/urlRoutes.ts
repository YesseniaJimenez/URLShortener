import express from "express";
import {
  createShortUrl,
  redirectToOriginalUrl,
} from "../controller/urlController";

const router = express.Router();

router.post("/shorten", createShortUrl);

router.get("/:shortUrl", redirectToOriginalUrl);

export default router;
