import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { invoke } from '@tauri-apps/api/tauri'
import { 
  FileText, 
  Save,
  ArrowLeft,
  Building2,
  MapPin,
  Phone,
  Globe,
  Star,
  CheckCircle,
  AlertTriangle,
  XCircle,
  User,
  Calendar
} from 'lucide-react'

interface LocationData {
  id: string
  name: string
  slug: string
  address?: string
  phone?: string
  website?: string
  overallScore: number
  reviewsCount: number
  rating: number
  lastUpdated: string
}

interface AuditData {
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
  acciones_72h: string[]
  riesgos: string[]
  checklist_aceptacion: string[]
}

const AuditView: React.FC = () => {
  const { locationId } = useParams<{ locationId: string }>()
  const [location, setLocation] = useState<LocationData | null>(null)
  const [audit, setAudit] = useState<AuditData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [auditForm, setAuditForm] = useState<AuditData>({
    scores: {
      completitud: 0,
      conversion: 0,
      reputacion: 0,
      actividad: 0
    },
    gaps: [],
    acciones_72h: [],
    riesgos: [],
    checklist_aceptacion: []
  })

  useEffect(() => {
    const fetchData = async () => {
      if (!locationId) return
      
      try {
        setLoading(true)
        setError(null)
        
        // Simulación de datos de ubicación
        const mockLocation: LocationData = {
          id: locationId,
          name: 'Clínica Dental Roma',
          slug: 'clinica-dental-roma',
          address: 'Calle de la Paz 15, Madrid',
          phone: '+34 912 345 678',
          website: 'https://clinicadentalroma.es',
          overallScore: 85,
          reviewsCount: 42,
          rating: 4.5,
          lastUpdated: '2023-06-15'
        }
        
        // Simulación de datos de auditoría
        const mockAudit: AuditData = {
          scores: {
            completitud: 85,
            conversion: 80,
            reputacion: 75,
            actividad: 90
          },
          gaps: [
            {
              id: 'whatsapp_missing',
              severity: 'high',
              evidence: 'No se encuentra número de WhatsApp en el perfil',
              action: 'Añadir número de WhatsApp a la ficha'
            },
            {
              id: 'old_photos',
              severity: 'medium',
              evidence: 'Fotos del local tienen más de 2 años',
              action: 'Actualizar fotos del local y equipo'
            }
          ],
          acciones_72h: [
            'Responder a las 5 reseñas pendientes',
            'Añadir fotos del nuevo equipo',
            'Actualizar horarios de verano'
          ],
          riesgos: [
            'Competencia cercana con mejor valoración',
            'Tasa de respuesta a reseñas inferior al 60%'
          ],
          checklist_aceptacion: [
            'Información de contacto verificada',
            'Horarios actualizados',
            'Fotos recientes añadidas',
            'Reseñas pendientes respondidas'
          ]
        }
        
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 800))
        setLocation(mockLocation)
        setAudit(mockAudit)
        setAuditForm(mockAudit)
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('No se pudieron cargar los datos para la auditoría')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [locationId])

  const handleScoreChange = (scoreType: keyof AuditData['scores'], value: number) => {
    setAuditForm(prev => ({
      ...prev,
      scores: {
        ...prev.scores,
        [scoreType]: value
      }
    }))
  }

  const handleGapChange = (index: number, field: keyof typeof auditForm.gaps[0], value: string) => {
    setAuditForm(prev => {
      const newGaps = [...prev.gaps]
      newGaps[index] = {
        ...newGaps[index],
        [field]: value
      }
      return {
        ...prev,
        gaps: newGaps
      }
    })
  }

  const handleAddGap = () => {
    setAuditForm(prev => ({
      ...prev,
      gaps: [
        ...prev.gaps,
        {
          id: `gap_${Date.now()}`,
          severity: 'medium',
          evidence: '',
          action: ''
        }
      ]
    }))
  }

  const handleRemoveGap = (index: number) => {
    setAuditForm(prev => ({
      ...prev,
      gaps: prev.gaps.filter((_, i) => i !== index)
    }))
  }

  const handleAccionesChange = (index: number, value: string) => {
    setAuditForm(prev => {
      const newAcciones = [...prev.acciones_72h]
      newAcciones[index] = value
      return {
        ...prev,
        acciones_72h: newAcciones
      }
    })
  }

  const handleAddAccion = () => {
    setAuditForm(prev => ({
      ...prev,
      acciones_72h: [
        ...prev.acciones_72h,
        ''
      ]
    }))
  }

  const handleRemoveAccion = (index: number) => {
    setAuditForm(prev => ({
      ...prev,
      acciones_72h: prev.acciones_72h.filter((_, i) => i !== index)
    }))
  }

  const handleRiesgoChange = (index: number, value: string) => {
    setAuditForm(prev => {
      const newRiesgos = [...prev.riesgos]
      newRiesgos[index] = value
      return {
        ...prev,
        riesgos: newRiesgos
      }
    })
  }

  const handleAddRiesgo = () => {
    setAuditForm(prev => ({
      ...prev,
      riesgos: [
        ...prev.riesgos,
        ''
      ]
    }))
  }

  const handleRemoveRiesgo = (index: number) => {
    setAuditForm(prev => ({
      ...prev,
      riesgos: prev.riesgos.filter((_, i) => i !== index)
    }))
  }

  const handleChecklistChange = (index: number, checked: boolean) => {
    setAuditForm(prev => {
      const newChecklist = [...prev.checklist_aceptacion]
      if (checked && !prev.checklist_aceptacion.includes(newChecklist[index])) {
        // No se pueden añadir items dinámicamente en esta implementación
      } else if (!checked) {
        // No se pueden quitar items dinámicamente en esta implementación
      }
      return prev
    })
  }

  const handleSubmit = async () => {
    if (!locationId) return
    
    try {
      setSaving(true)
      
      // En producción: await invoke('submit_audit', { 
      //   location_id: locationId, 
      //   audit: auditForm 
      // })
      
      // Simular guardado
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      alert('Auditoría guardada correctamente')
    } catch (err) {
      console.error('Error saving audit:', err)
      setError('No se pudo guardar la auditoría')
    } finally {
      setSaving(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <XCircle className="h-5 w-5 text-red-500" />
      case 'medium': return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case 'low': return <CheckCircle className="h-5 w-5 text-green-500" />
      default: return <AlertTriangle className="h-5 w-5 text-gray-500" />
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    )
  }

  if (error || !location || !audit) {
    return (
      <div className="bg-red-50 p-4 rounded-md">
        <div className="flex">
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">{error || 'No se encontraron datos'}</h3>
            <div className="mt-4">
              <Link
                to="/locations"
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Volver a ubicaciones
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <Link
          to="/locations"
          className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Volver a ubicaciones
        </Link>
      </div>

      <div className="md:flex md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Auditoría de Calidad</h1>
          <p className="mt-2 text-sm text-gray-600">
            {location.name} - {location.address}
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                Guardando...
              </>
            ) : (
              <>
                <Save className="mr-2 h-5 w-5" />
                Guardar Auditoría
              </>
            )}
          </button>
        </div>
      </div>

      {/* Información de la ubicación */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Información de la Ubicación</h3>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-gray-500">Nombre</dt>
              <dd className="mt-1 text-sm text-gray-900">{location.name}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500">Puntuación General</dt>
              <dd className="mt-1">
                <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreBg(location.overallScore)} ${getScoreColor(location.overallScore)}`}>
                  {location.overallScore}%
                </div>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <MapPin className="mr-1 h-4 w-4 text-gray-400" />
                Dirección
              </dt>
              <dd className="mt-1 text-sm text-gray-900">{location.address}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <Phone className="mr-1 h-4 w-4 text-gray-400" />
                Teléfono
              </dt>
              <dd className="mt-1 text-sm text-gray-900">{location.phone}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <Globe className="mr-1 h-4 w-4 text-gray-400" />
                Sitio web
              </dt>
              <dd className="mt-1 text-sm text-gray-900">
                <a href={location.website} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800">
                  {location.website}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-500 flex items-center">
                <Star className="mr-1 h-4 w-4 text-gray-400" />
                Valoración
              </dt>
              <dd className="mt-1 text-sm text-gray-900">{location.rating} ({location.reviewsCount} reseñas)</dd>
            </div>
          </div>
        </div>
      </div>

      {/* Puntuaciones */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Puntuaciones de Auditoría</h3>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="completitud" className="block text-sm font-medium text-gray-700 mb-1">
                Completitud
              </label>
              <div className="flex items-center">
                <input
                  type="range"
                  id="completitud"
                  min="0"
                  max="100"
                  value={auditForm.scores.completitud}
                  onChange={(e) => handleScoreChange('completitud', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className={`ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreBg(auditForm.scores.completitud)} ${getScoreColor(auditForm.scores.completitud)}`}>
                  {auditForm.scores.completitud}%
                </span>
              </div>
            </div>
            
            <div>
              <label htmlFor="conversion" className="block text-sm font-medium text-gray-700 mb-1">
                Conversión
              </label>
              <div className="flex items-center">
                <input
                  type="range"
                  id="conversion"
                  min="0"
                  max="100"
                  value={auditForm.scores.conversion}
                  onChange={(e) => handleScoreChange('conversion', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className={`ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreBg(auditForm.scores.conversion)} ${getScoreColor(auditForm.scores.conversion)}`}>
                  {auditForm.scores.conversion}%
                </span>
              </div>
            </div>
            
            <div>
              <label htmlFor="reputacion" className="block text-sm font-medium text-gray-700 mb-1">
                Reputación
              </label>
              <div className="flex items-center">
                <input
                  type="range"
                  id="reputacion"
                  min="0"
                  max="100"
                  value={auditForm.scores.reputacion}
                  onChange={(e) => handleScoreChange('reputacion', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className={`ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreBg(auditForm.scores.reputacion)} ${getScoreColor(auditForm.scores.reputacion)}`}>
                  {auditForm.scores.reputacion}%
                </span>
              </div>
            </div>
            
            <div>
              <label htmlFor="actividad" className="block text-sm font-medium text-gray-700 mb-1">
                Actividad
              </label>
              <div className="flex items-center">
                <input
                  type="range"
                  id="actividad"
                  min="0"
                  max="100"
                  value={auditForm.scores.actividad}
                  onChange={(e) => handleScoreChange('actividad', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className={`ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getScoreBg(auditForm.scores.actividad)} ${getScoreColor(auditForm.scores.actividad)}`}>
                  {auditForm.scores.actividad}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gaps */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Brechas Identificadas</h3>
          <button
            type="button"
            onClick={handleAddGap}
            className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Añadir Brecha
          </button>
        </div>
        <div className="px-4 py-5 sm:p-6">
          {auditForm.gaps.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No hay brechas identificadas</p>
          ) : (
            <div className="space-y-4">
              {auditForm.gaps.map((gap, index) => (
                <div key={gap.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center">
                      {getSeverityIcon(gap.severity)}
                      <select
                        value={gap.severity}
                        onChange={(e) => handleGapChange(index, 'severity', e.target.value)}
                        className="ml-2 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                      >
                        <option value="high">Alta</option>
                        <option value="medium">Media</option>
                        <option value="low">Baja</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveGap(index)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <XCircle className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor={`evidence-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Evidencia
                    </label>
                    <textarea
                      id={`evidence-${index}`}
                      rows={2}
                      value={gap.evidence}
                      onChange={(e) => handleGapChange(index, 'evidence', e.target.value)}
                      className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      placeholder="Describe la evidencia de esta brecha..."
                    />
                  </div>
                  
                  <div>
                    <label htmlFor={`action-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                      Acción Recomendada
                    </label>
                    <textarea
                      id={`action-${index}`}
                      rows={2}
                      value={gap.action}
                      onChange={(e) => handleGapChange(index, 'action', e.target.value)}
                      className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      placeholder="Describe la acción recomendada..."
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Acciones 72h */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Acciones a 72 Horas</h3>
          <button
            type="button"
            onClick={handleAddAccion}
            className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Añadir Acción
          </button>
        </div>
        <div className="px-4 py-5 sm:p-6">
          {auditForm.acciones_72h.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No hay acciones definidas</p>
          ) : (
            <div className="space-y-3">
              {auditForm.acciones_72h.map((accion, index) => (
                <div key={index} className="flex items-start">
                  <input
                    type="text"
                    value={accion}
                    onChange={(e) => handleAccionesChange(index, e.target.value)}
                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    placeholder="Describe una acción a implementar en las próximas 72 horas..."
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveAccion(index)}
                    className="ml-2 text-red-600 hover:text-red-900"
                  >
                    <XCircle className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Riesgos */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Riesgos Identificados</h3>
          <button
            type="button"
            onClick={handleAddRiesgo}
            className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Añadir Riesgo
          </button>
        </div>
        <div className="px-4 py-5 sm:p-6">
          {auditForm.riesgos.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No hay riesgos identificados</p>
          ) : (
            <div className="space-y-3">
              {auditForm.riesgos.map((riesgo, index) => (
                <div key={index} className="flex items-start">
                  <input
                    type="text"
                    value={riesgo}
                    onChange={(e) => handleRiesgoChange(index, e.target.value)}
                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    placeholder="Describe un riesgo potencial..."
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveRiesgo(index)}
                    className="ml-2 text-red-600 hover:text-red-900"
                  >
                    <XCircle className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Checklist de Aceptación */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Checklist de Aceptación</h3>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="space-y-3">
            {auditForm.checklist_aceptacion.map((item, index) => (
              <div key={index} className="flex items-start">
                <input
                  id={`checklist-${index}`}
                  type="checkbox"
                  checked={true} // En esta implementación todos están marcados por defecto
                  onChange={(e) => handleChecklistChange(index, e.target.checked)}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <label htmlFor={`checklist-${index}`} className="ml-3 block text-sm font-medium text-gray-700">
                  {item}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuditView