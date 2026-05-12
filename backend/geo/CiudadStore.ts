/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* CiudadStore.ts - backend/geo/CiudadStore.ts */
/* Store para crear, actualizar y leer ciudades del motor GEO */

import { Ciudad } from "./types"
import fs from "fs"
import path from "path"

const DB_PATH = path.join(process.cwd(), "backend", "geo", "ciudades.json")

function loadDB(): Ciudad[] {
  if (!fs.existsSync(DB_PATH)) return []
  const raw = fs.readFileSync(DB_PATH, "utf8")
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveDB(data: Ciudad[]) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
}

export const CiudadStore = {
  createCiudad(nombre: string): Ciudad {
    const db = loadDB()

    const nueva: Ciudad = {
      idCiudad: `C-${Date.now()}`,
      nombre,
      totalBloques: 0,
      bloquesProcesados: 0,
      totalNegocios: 0,
      densidadGlobal: 0,
      fechaCreacion: new Date().toISOString()
    }

    db.push(nueva)
    saveDB(db)

    return nueva
  },

  updateCiudad(idCiudad: string, partial: Partial<Ciudad>): Ciudad | null {
    const db = loadDB()
    const idx = db.findIndex((c) => c.idCiudad === idCiudad)
    if (idx === -1) return null

    db[idx] = { ...db[idx], ...partial }
    saveDB(db)
    return db[idx]
  },

  getCiudad(idCiudad: string): Ciudad | null {
    const db = loadDB()
    return db.find((c) => c.idCiudad === idCiudad) || null
  },

  listCiudades(): Ciudad[] {
    return loadDB()
  }
}
