// Tipos base para ubicaciones
export interface Location {
  id: string
  slug: string
  name: string
  address?: string
  phone?: string
  website?: string
  placeId?: string
  gbpLocationId?: string
  overallScore: number
  reviewsCount: number
  rating: number
  lastUpdated: string
}

// Tipos para formulario de ubicación
export interface LocationFormData {
  name: string
  address: string
  phone: string
  website: string
  placeId: string
}

// Tipos para capturas de datos
export interface Capture {
  id: string
  locationId: string
  source: 'GBP_API' | 'PLACES'
  collectedAt: string
  reviewsSampled: boolean
  ratingAvg?: number
  userRatingsTotal?: number
}

// Tipos para reseñas
export interface Review {
  id: string
  captureId: string
  rating: number
  text?: string
  language?: string
  createTime?: string
  authorMasked?: string
  ownerReplyText?: string
  ownerReplyTime?: string
  responseTimeHours?: number
}

// Tipos para reseñas normalizadas
export interface NormalizedReview {
  id: string
  rating: number
  text?: string
  language?: string
  createTime?: string
  authorMasked?: string
  ownerReplyText?: string
  ownerReplyTime?: string
  responseTimeHours?: number
}

// Tipos para puntuaciones
export interface LocationScores {
  completitud: number
  conversionPotencial: number
  reputacion: number
  actividad: number
  overall: number
}

// Tipos para dossier
export interface DossierData {
  executiveSummary: string
  vpcDiagnosis: {
    visibility: number
    engagement: number
    conversion: number
  }
  localBenchmark: {
    averageRating: number
    averageReviews: number
    topCompetitor: string
  }
  improvementPlan: {
    quickWins: string[]
    mediumTerm: string[]
    longTerm: string[]
  }
}

// Tipos para auditoría
export interface AuditData {
  scores: {
    completitud: number
    conversion: number
    reputacion: number
    actividad: number
  }
  gaps: Array<{
    id: string
    severity: 'high' | 'medium' | 'low'
    evidence: string
    action: string
  }>
  acciones72h: string[]
  riesgos: string[]
  checklistAceptacion: string[]
}

// Tipos para manifiestos de snapshots
export interface SnapshotManifest {
  snapshotId: string
  collectedAt: string
  source: 'GBP_API' | 'PLACES'
  count: number
  sha256: string
  schemaVersion: number
  reviewsSampled: boolean
}

// Tipos para errores de API
export interface ApiError {
  code: string
  message: string
  details?: any
}

// Tipos para respuestas de API
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: ApiError
}

// Tipos para paginación
export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Tipos para filtros
export interface LocationFilters {
  search?: string
  minScore?: number
  maxScore?: number
  hasUnansweredReviews?: boolean
  dateFrom?: string
  dateTo?: string
}

// Tipos para métricas
export interface MetricsData {
  totalLocations: number
  totalReviews: number
  averageRating: number
  averageScore: number
  responseRate: number
  topPerformers: Location[]
  needsAttention: Location[]
}

// Tipos para acciones del sistema
export interface SystemAction {
  id: string
  type: 'CAPTURE' | 'GENERATE_DOSSIER' | 'PUBLISH' | 'AUDIT'
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED'
  locationId: string
  createdAt: string
  completedAt?: string
  error?: string
}

// Tipos para configuración de la aplicación
export interface AppConfig {
  appEnv: 'development' | 'production'
  appVersion: string
  logLevel: 'DEBUG' | 'INFO' | 'WARN' | 'ERROR'
  googleApiKey?: string
  gbpOAuthClientId?: string
  gbpOAuthClientSecret?: string
  encryptionMasterKey?: string
}

// Tipos para eventos de logging
export interface LogEvent {
  timestamp: string
  level: 'DEBUG' | 'INFO' | 'WARN' | 'ERROR'
  module: string
  operation: string
  locationId?: string
  message: string
  duration?: number
  error?: string
}

// Tipos para notificaciones
export interface Notification {
  id: string
  type: 'SUCCESS' | 'WARNING' | 'ERROR' | 'INFO'
  title: string
  message: string
  timestamp: string
  read: boolean
  action?: {
    label: string
    callback: () => void
  }
}

// Tipos para estado de la aplicación
export interface AppState {
  user: {
    id: string
    name: string
    email: string
    role: string
  }
  locations: Location[]
  selectedLocation: Location | null
  loading: boolean
  error: string | null
  notifications: Notification[]
}

// Tipos para props de componentes
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface CardProps extends BaseComponentProps {
  title?: string
  subtitle?: string
  actions?: React.ReactNode
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

export interface InputProps extends BaseComponentProps {
  type?: string
  placeholder?: string
  value: string | number
  onChange: (value: string) => void
  error?: string
  label?: string
  required?: boolean
  disabled?: boolean
}

// Tipos para utilidades
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>