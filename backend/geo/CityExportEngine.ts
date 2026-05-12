/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* CityExportEngine.ts - backend/geo/CityExportEngine.ts */
/* Motor de exportación CSV del inventario completo de negocios de ciudad */

import fs from "fs"
import path from "path"
import { CiudadStore } from "./CiudadStore"
import { BloqueStore } from "./BloqueStore"
import { NegocioStore } from "./NegocioStore"

export const CityExportEngine = {
  exportarCSV(idCiudad: string) {
    const ciudad = CiudadStore.getCiudad(idCiudad)
    if (!ciudad) {
      throw new Error("Ciudad no encontrada")
    }

    const bloques = BloqueStore.listBloques().filter(b => b.idCiudad === idCiudad)
    const negocios = bloques.flatMap((b) => NegocioStore.listByBloque(b.idBloque))

    // Si está vacío, devolvemos un CSV mínimo
    if (negocios.length === 0) {
      return this.guardarArchivo("idNegocio;nombre;direccion;telefono;web;rating;flags\n")
    }

    const header =
      "idNegocio;nombre;direccion;telefono;web;rating;flags_huerfana;flags_sinTelefono;flags_sinWeb;flags_sinHorario\n"

    const filas = negocios.map(n => {
      const limpiar = (valor) =>
        typeof valor === "string" ? valor.replace(/;/g, ",").trim() : valor ?? ""

      return [
        limpiar(n.idNegocio),
        limpiar(n.nombre),
        limpiar(n.direccion),
        limpiar(n.telefono),
        limpiar(n.web),
        n.rating ?? "",
        n.flags.huerfana ? "1" : "0",
        n.flags.sinTelefono ? "1" : "0",
        n.flags.sinWeb ? "1" : "0",
        n.flags.sinHorario ? "1" : "0"
      ].join(";")
    })

    const contenido = header + filas.join("\n")

    return this.guardarArchivo(contenido)
  },

  guardarArchivo(contenido: string) {
    const folder = path.join(process.cwd(), "exports")
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder)
    }

    const nombre = `city-export-${Date.now()}.csv`
    const ruta = path.join(folder, nombre)

    fs.writeFileSync(ruta, contenido, "utf8")

    return ruta
  }
}
