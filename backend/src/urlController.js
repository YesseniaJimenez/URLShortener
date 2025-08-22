import { nanoid } from "nanoid";
import pool from "../db.js";

const isValidUrl = (url) => {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return true;
  }

  if (url.startsWith("www.") && url.split(".").length >= 3) {
    return true;
  }

  const domainPattern =
    /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  if (domainPattern.test(url)) {
    return true;
  }

  return false;
};

export const createShortUrl = async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  if (!isValidUrl(url.trim())) {
    return res.status(400).json({
      error:
        "Invalid URL format. Please use a valid URL like 'www.example.com' or 'https://example.com'",
    });
  }

  try {
    const existingUrl = await pool.query("SELECT * FROM urls WHERE url = $1", [
      url,
    ]);
    if (existingUrl.rows.length > 0) {
      return res.json({
        message: "URL already exists",
        data: existingUrl.rows[0],
      });
    }
    const shortId = nanoid(6);

    const result = await pool.query(
      "INSERT INTO urls (url, url_shorter) VALUES ($1, $2) RETURNING *",
      [url, shortId]
    );

    res.json({
      message: "URL shortened successfully",
      data: result.rows[0],
    });
  } catch (err) {
    console.error("Error saving URL:", err);
    res.status(500).json({ error: "Error saving the URL" });
  }
};

export const getOriginalUrl = async (req, res) => {
  const { urlShorter } = req.body;

  if (!urlShorter) {
    return res.status(400).json({ error: "Shortened URL is required" });
  }

  try {
    const result = await pool.query(
      "SELECT * FROM urls WHERE url_shorter = $1",
      [urlShorter]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Shortened URL not found" });
    }

    res.json({
      message: "Original URL found",
      data: result.rows[0],
    });
  } catch (err) {
    console.error("Error finding URL:", err);
    res.status(500).json({ error: "Error processing the request" });
  }
};
