/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* index.ts - apps/desktop/server/index.ts */
/* Servidor Express para exponer rutas del scraper Google Business */

import express from "express";
import cors from "cors";
// @ts-ignore
import { getBusinessDetails } from "./scrapers/googleHuman.js";
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/gbp/details", async (req, res) => {
  try {
    const placeUrl = req.query.url as string;
    if (!placeUrl) return res.status(400).json({ error: "URL requerida" });

    const data = await getBusinessDetails(placeUrl);
    return res.json(data);

  } catch (err) {
    console.error("Error detalles:", err);
    res.status(500).json({ error: "Error interno" });
  }
});

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`GBP Backend running on http://localhost:${PORT}`);
});
