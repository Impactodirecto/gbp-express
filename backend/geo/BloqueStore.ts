/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* BloqueStore.ts - backend/geo/BloqueStore.ts */
/* Store para gestionar bloques del motor GEO: creación, actualización y lectura */

import { Bloque } from "./types"
import fs from "fs"
import path from "path"

const DB_PATH = path.join(process.cwd(), "backend", "geo", "bloques.json")

function loadDB(): Bloque[] {
  if (!fs.existsSync(DB_PATH)) return []
  const raw = fs.readFileSync(DB_PATH, "utf8")
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveDB(data: Bloque[]) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
}

export const BloqueStore = {
  createBloque(data: Omit<Bloque, "idBloque" | "estado" | "totalNegocios">): Bloque {
    const db = loadDB()

    const nuevo: Bloque = {
      ...data,
      idBloque: `B-${Date.now()}`,
      estado: "pendiente",
      totalNegocios: 0
    }

    db.push(nuevo)
    saveDB(db)

    return nuevo
  },

  updateBloque(idBloque: string, partial: Partial<Bloque>): Bloque | null {
    const db = loadDB()
    const idx = db.findIndex((b) => b.idBloque === idBloque)
    if (idx === -1) return null

    db[idx] = { ...db[idx], ...partial }
    saveDB(db)
    return db[idx]
  },

  listBloques(): Bloque[] {
    return loadDB()
  },

  listPendientes(): Bloque[] {
    return loadDB().filter((b) => b.estado === "pendiente")
  },

  getBloque(idBloque: string): Bloque | null {
    const db = loadDB()
    return db.find((b) => b.idBloque === idBloque) || null
  }
}
