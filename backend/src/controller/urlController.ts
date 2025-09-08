import { nanoid } from "nanoid";
import { Request, Response } from "express";
import { prisma } from "../../prisma";
import { createUrlSchema } from "../schemas/url.schema";

const isValidUrl = (url: string) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const createShortUrl = async (req: Request, res: Response) => {
  const { url } = createUrlSchema.parse(req.body);

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  let formattedUrl = url.trim();

  if (!/^https?:\/\//i.test(formattedUrl)) {
    formattedUrl = "https://" + formattedUrl;
  }

  if (!isValidUrl(formattedUrl)) {
    return res.status(400).json({
      error:
        "Invalid URL format. Please use a valid URL like 'www.example.com' or 'https://example.com'",
    });
  }

  try {
    const existingUrl = await prisma.url.findUnique({
      where: {
        url: formattedUrl,
      },
    });

    if (existingUrl) {
      return res.status(200).json({
        message: existingUrl.urlShorter,
        data: existingUrl.url,
      });
    }

    const shortId = nanoid(6);

    const result = await prisma.url.create({
      data: {
        url: formattedUrl,
        urlShorter: shortId,
      },
    });

    res.json({
      message: result.urlShorter,
      data: result,
    });
  } catch (err) {
    console.error("Error saving URL:", err);
    res.status(500).json({ error: "Error saving the URL" });
  }
};

export const redirectToOriginalUrl = async (req: Request, res: Response) => {
  const { shortUrl } = req.params;

  if (!shortUrl) {
    return res.status(400).json({ error: "Short URL is required" });
  }

  try {
    const result = await prisma.url.findUnique({
      where: {
        urlShorter: shortUrl,
      },
    });

    if (!result) {
      return res.status(404).json({ error: "Shortened URL not found" });
    }
    const originalUrl = result.url;

    return res.redirect(originalUrl);
  } catch (err) {
    console.error("Error finding URL:", err);
    res.status(500).json({ error: "Error processing the request" });
  }
};
