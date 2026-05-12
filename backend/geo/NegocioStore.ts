/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* NegocioStore.ts - backend/geo/NegocioStore.ts */
/* Store para gestionar negocios capturados: creación, actualización y lectura */

import { Negocio } from "./types"
import fs from "fs"
import path from "path"

const DB_PATH = path.join(process.cwd(), "backend", "geo", "negocios.json")

function loadDB(): Negocio[] {
  if (!fs.existsSync(DB_PATH)) return []
  const raw = fs.readFileSync(DB_PATH, "utf8")
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveDB(data: Negocio[]) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
}

export const NegocioStore = {
  addNegocio(data: Omit<Negocio, "idNegocio">): Negocio {
    const db = loadDB()

    const nuevo: Negocio = {
      ...data,
      idNegocio: `N-${Date.now()}-${Math.floor(Math.random() * 9999)}`
    }

    db.push(nuevo)
    saveDB(db)

    return nuevo
  },

  updateNegocio(idNegocio: string, partial: Partial<Negocio>): Negocio | null {
    const db = loadDB()
    const idx = db.findIndex((n) => n.idNegocio === idNegocio)
    if (idx === -1) return null

    db[idx] = { ...db[idx], ...partial }
    saveDB(db)

    return db[idx]
  },

  listNegocios(): Negocio[] {
    return loadDB()
  },

  listByBloque(idBloque: string): Negocio[] {
    return loadDB().filter((n) => n.idBloque === idBloque)
  }
}
