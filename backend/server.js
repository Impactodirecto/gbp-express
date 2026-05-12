import "dotenv/config"
import express from "express"
import cors from "cors"
import { router as searchRouter } from "./routes/search.js"

const app = express()
app.use(cors())

// montar ruta /search
app.use("/search", searchRouter)

app.get("/ping", (req, res) => {
  res.json({ ok: true })
})

app.listen(3001, () => {
  console.log("Backend GBP Express escuchando en http://localhost:3001")
})
