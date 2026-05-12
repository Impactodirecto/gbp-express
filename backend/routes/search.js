import express from "express"
import { Client } from "@googlemaps/google-maps-services-js"

export const router = express.Router()
const client = new Client({})

router.get("/", async (req, res) => {
  try {
    const q = req.query.q || ""

    const response = await client.textSearch({
  params: {
    query: q,
    key: process.env.GOOGLE_MAPS_API
  }
})

    const results = response.data?.results || []

    // devolvemos solo lo útil
    const formatted = results.map(r => ({
      id: r.place_id,
      name: r.name,
      lat: r.geometry?.location?.lat,
      lng: r.geometry?.location?.lng,
      address: r.formatted_address
    }))

    res.json({
      ok: true,
      query: q,
      count: formatted.length,
      items: formatted
    })
  } catch (err) {
    res.json({ ok: false, error: err.message })
  }
})
