import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

// Formatear fecha a formato local
export const formatDate = (dateString: string, formatStr: string = 'dd/MM/yyyy'): string => {
  try {
    return format(parseISO(dateString), formatStr, { locale: es });
  } catch (error) {
    console.error('Error formatting date:', error);
    return dateString;
  }
};

// Formatear número con separadores de miles
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('es-ES').format(num);
};

// Formatear porcentaje
export const formatPercent = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

// Generar slug a partir de texto
export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Eliminar caracteres especiales
    .replace(/[\s_-]+/g, '-') // Reemplazar espacios y guiones por un guión
    .replace(/^-+|-+$/g, ''); // Eliminar guiones al inicio y final
};