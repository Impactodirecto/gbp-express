import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

// Formatear fecha a formato local
export const formatDate = (dateString: string, formatStr: string = 'dd/MM/yyyy'): string => {
  try {
    return format(parseISO(dateString), formatStr, { locale: es })
  } catch (error) {
    console.error('Error formatting date:', error)
    return dateString
  }
}

// Formatear fecha relativa (hace X tiempo)
export const formatRelativeTime = (dateString: string): string => {
  try {
    const date = parseISO(dateString)
    const now = new Date()
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
    
    if (diffInDays === 0) return 'hoy'
    if (diffInDays === 1) return 'ayer'
    if (diffInDays < 7) return `hace ${diffInDays} días`
    if (diffInDays < 30) return `hace ${Math.floor(diffInDays / 7)} semanas`
    if (diffInDays < 365) return `hace ${Math.floor(diffInDays / 30)} meses`
    return `hace ${Math.floor(diffInDays / 365)} años`
  } catch (error) {
    console.error('Error formatting relative time:', error)
    return dateString
  }
}

// Formatear número con separadores de miles
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('es-ES').format(num)
}

// Formatear moneda
export const formatCurrency = (amount: number, currency: string = 'EUR'): string => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: currency,
  }).format(amount)
}

// Formatear porcentaje
export const formatPercent = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`
}

// Truncar texto con elipsis
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text
  return `${text.substring(0, maxLength - 3)}...`
}

// Generar color basado en puntuación
export const getScoreColor = (score: number): string => {
  if (score >= 80) return 'text-green-600'
  if (score >= 60) return 'text-yellow-600'
  return 'text-red-600'
}

// Generar clase de fondo basado en puntuación
export const getScoreBgClass = (score: number): string => {
  if (score >= 80) return 'bg-green-100'
  if (score >= 60) return 'bg-yellow-100'
  return 'bg-red-100'
}

// Validar email
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validar teléfono español
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^(\+34|0034|34)?[ -]*(6|7)[ -]*([0-9][ -]*){8}$/
  return phoneRegex.test(phone)
}

// Generar slug a partir de texto
export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Eliminar caracteres especiales
    .replace(/[\s_-]+/g, '-') // Reemplazar espacios y guiones por un guión
    .replace(/^-+|-+$/g, '') // Eliminar guiones al inicio y final
}

// Copiar texto al portapapeles
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.error('Error copying to clipboard:', error)
    return false
  }
}

// Descargar archivo
export const downloadFile = (content: string, filename: string, contentType: string = 'text/plain'): void => {
  const blob = new Blob([content], { type: contentType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

// Retrasar ejecución
export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// Obtener iniciales de nombre
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .join('')
    .substring(0, 2)
}

// Calcular diferencia en días entre dos fechas
export const daysBetween = (startDate: string, endDate: string): number => {
  try {
    const start = parseISO(startDate)
    const end = parseISO(endDate)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  } catch (error) {
    console.error('Error calculating days between:', error)
    return 0
  }
}

// Agrupar array por propiedad
export const groupBy = <T>(array: T[], key: keyof T): Record<string, T[]> => {
  return array.reduce((result, item) => {
    const group = String(item[key])
    if (!result[group]) {
      result[group] = []
    }
    result[group].push(item)
    return result
  }, {} as Record<string, T[]>)
}

// Ordenar array por propiedad
export const sortBy = <T>(array: T[], key: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] => {
  return [...array].sort((a, b) => {
    const valueA = a[key]
    const valueB = b[key]
    
    if (valueA < valueB) return direction === 'asc' ? -1 : 1
    if (valueA > valueB) return direction === 'asc' ? 1 : -1
    return 0
  })
}

// Obtener color de severidad
export const getSeverityColor = (severity: 'high' | 'medium' | 'low'): string => {
  switch (severity) {
    case 'high': return 'text-red-600'
    case 'medium': return 'text-yellow-600'
    case 'low': return 'text-green-600'
  }
}

// Obtener icono de severidad
export const getSeverityIcon = (severity: 'high' | 'medium' | 'low'): string => {
  switch (severity) {
    case 'high': return '❌'
    case 'medium': return '⚠️'
    case 'low': return '✅'
  }
}