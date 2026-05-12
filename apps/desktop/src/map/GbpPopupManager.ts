/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* GbpPopupManager.ts - src/map/GbpPopupManager.ts */
/* Motor global del popup: patrón singleton con suscripción */

class GbpPopupManager {
  private static instance: GbpPopupManager
  private listeners: Array<(payload: any | null) => void> = []

  static getInstance() {
    if (!GbpPopupManager.instance) {
      GbpPopupManager.instance = new GbpPopupManager()
    }
    return GbpPopupManager.instance
  }

  subscribe(listener: (payload: any | null) => void) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  open(payload: any) {
    this.listeners.forEach((fn) => fn(payload))
  }

  close() {
    this.listeners.forEach((fn) => fn(null))
  }
}

export default GbpPopupManager.getInstance()
