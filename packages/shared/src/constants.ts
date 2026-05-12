// Fuentes de datos
export const DATA_SOURCES = {
  GBP_API: 'GBP_API',
  PLACES: 'PLACES'
} as const;

// Niveles de severidad
export const SEVERITY_LEVELS = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
} as const;

// Estados del sistema
export const SYSTEM_STATES = {
  PENDING: 'PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED'
} as const;

// Tipos de acciones
export const ACTION_TYPES = {
  CAPTURE: 'CAPTURE',
  GENERATE_DOSSIER: 'GENERATE_DOSSIER',
  PUBLISH: 'PUBLISH',
  AUDIT: 'AUDIT'
} as const;