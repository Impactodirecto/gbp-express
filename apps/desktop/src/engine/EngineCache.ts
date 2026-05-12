/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* EngineCache.ts - src/engine/EngineCache.ts */
/* Cache estratégico del Zone Engine y procesadores del Módulo 1 */

const cache = {
  density: null,
  slicing: null,
  clusters: null,
  assembledZones: null,
  indicators: null
}

export const EngineCache = {
  get(key) {
    return cache[key] ?? null
  },

  set(key, value) {
    cache[key] = value
  },

  clear(key) {
    if (key) cache[key] = null
    else Object.keys(cache).forEach(k => cache[k] = null)
  }
}
