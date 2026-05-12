/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* useEvent.ts - src/utils/useEvent.ts */
/* Hook simple para escuchar CustomEvents en window */

import { useEffect } from "react"

export function useEvent(eventName: string, handler: (data: any) => void) {
  useEffect(() => {
    const listener = (e: Event) => {
      const custom = e as CustomEvent
      handler(custom.detail)
    }

    window.addEventListener(eventName, listener as EventListener)
    return () => {
      window.removeEventListener(eventName, listener as EventListener)
    }
  }, [eventName, handler])
}
