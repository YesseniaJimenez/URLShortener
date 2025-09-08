import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import urlRoutes from "./routes/urlRoutes";
import db from "../database/db";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.use("/", urlRoutes);

app.post("/redirect", async (req, res) => {
  const { shortUrl } = req.body;

  if (!shortUrl) {
    return res.status(400).json({ error: "Token requerido" });
  }

  const url = await db.query("SELECT url FROM urls WHERE url_shorter = $1", [
    shortUrl,
  ]);

  if (!url.rows[0]) {
    return res.status(404).json({ error: "Token no encontrado" });
  }

  return res.redirect(url.rows[0].url);
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
