import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { invoke } from '@tauri-apps/api/tauri'
import { 
  FileText, 
  Download, 
  ArrowLeft,
  Building2,
  MapPin,
  Phone,
  Globe,
  Star,
  TrendingUp,
  Users,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Clock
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

interface DossierData {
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

const DossierGenerator: React.FC = () => {
  const { locationId } = useParams<{ locationId: string }>()
  const [location, setLocation] = useState<LocationData | null>(null)
  const [dossier, setDossier] = useState<DossierData | null>(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
        
        // Simulación de datos del dossier
        const mockDossier: DossierData = {
          executiveSummary: 'La Clínica Dental Roma muestra un rendimiento sólido en Google Business Profile con una puntuación general del 85%. Se identifican oportunidades de mejora en la tasa de respuesta a reseñas y en la publicación regular de contenido.',
          vpcDiagnosis: {
            visibility: 90,
            engagement: 75,
            conversion: 80
          },
          localBenchmark: {
            averageRating: 4.2,
            averageReviews: 35,
            topCompetitor: 'Dental Center Madrid'
          },
          improvementPlan: {
            quickWins: [
              'Responder a las 5 reseñas pendientes',
              'Añadir fotos del nuevo equipo',
              'Actualizar horarios de verano'
            ],
            mediumTerm: [
              'Implementar un bot de respuestas automáticas',
              'Crear posts semanales sobre servicios',
              'Solicitar reseñas a pacientes satisfechos'
            ],
            longTerm: [
              'Desarrollar estrategia de contenido mensual',
              'Optimizar palabras clave en descripción',
              'Implementar programa de fidelización'
            ]
          }
        }
        
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 800))
        setLocation(mockLocation)
        setDossier(mockDossier)
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('No se pudieron cargar los datos para generar el dossier')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [locationId])

  const handleGenerateDossier = async () => {
    if (!locationId) return
    
    try {
      setGenerating(true)
      
      // En producción: await invoke('generate_dossier', { location_id: locationId })
      
      // Simular generación de PDF
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simular descarga
      const link = document.createElement('a')
      link.href = '#'
      link.download = `dossier-${location?.slug || locationId}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      alert('Dossier generado y descargado correctamente')
    } catch (err) {
      console.error('Error generating dossier:', err)
      setError('No se pudo generar el dossier')
    } finally {
      setGenerating(false)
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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    )
  }

  if (error || !location || !dossier) {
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
          <h1 className="text-2xl font-bold text-gray-900">Generador de Dossier</h1>
          <p className="mt-2 text-sm text-gray-600">
            {location.name} - {location.address}
          </p>
        </div>
        <div className="mt-4 flex md:mt-0 md:ml-4">
          <button
            onClick={handleGenerateDossier}
            disabled={generating}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {generating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                Generando...
              </>
            ) : (
              <>
                <Download className="mr-2 h-5 w-5" />
                Generar PDF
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

      {/* Resumen Ejecutivo */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Resumen Ejecutivo</h3>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <p className="text-sm text-gray-700">{dossier.executiveSummary}</p>
        </div>
      </div>

      {/* Diagnóstico VPC */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Diagnóstico VPC</h3>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="text-center">
              <div className={`mx-auto flex items-center justify-center h-12 w-12 rounded-full ${getScoreBg(dossier.vpcDiagnosis.visibility)}`}>
                <TrendingUp className={`h-6 w-6 ${getScoreColor(dossier.vpcDiagnosis.visibility)}`} />
              </div>
              <dt className="mt-3 text-sm font-medium text-gray-900">Visibilidad</dt>
              <dd className="mt-1 text-2xl font-semibold text-gray-900">{dossier.vpcDiagnosis.visibility}%</dd>
            </div>
            <div className="text-center">
              <div className={`mx-auto flex items-center justify-center h-12 w-12 rounded-full ${getScoreBg(dossier.vpcDiagnosis.engagement)}`}>
                <Users className={`h-6 w-6 ${getScoreColor(dossier.vpcDiagnosis.engagement)}`} />
              </div>
              <dt className="mt-3 text-sm font-medium text-gray-900">Engagement</dt>
              <dd className="mt-1 text-2xl font-semibold text-gray-900">{dossier.vpcDiagnosis.engagement}%</dd>
            </div>
            <div className="text-center">
              <div className={`mx-auto flex items-center justify-center h-12 w-12 rounded-full ${getScoreBg(dossier.vpcDiagnosis.conversion)}`}>
                <CheckCircle className={`h-6 w-6 ${getScoreColor(dossier.vpcDiagnosis.conversion)}`} />
              </div>
              <dt className="mt-3 text-sm font-medium text-gray-900">Conversión</dt>
              <dd className="mt-1 text-2xl font-semibold text-gray-900">{dossier.vpcDiagnosis.conversion}%</dd>
            </div>
          </div>
        </div>
      </div>

      {/* Benchmark Local */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Benchmark Local</h3>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100">
                <Star className="h-6 w-6 text-blue-600" />
              </div>
              <dt className="mt-3 text-sm font-medium text-gray-900">Valoración Promedio</dt>
              <dd className="mt-1 text-2xl font-semibold text-gray-900">{dossier.localBenchmark.averageRating}</dd>
            </div>
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                <MessageSquare className="h-6 w-6 text-green-600" />
              </div>
              <dt className="mt-3 text-sm font-medium text-gray-900">Reseñas Promedio</dt>
              <dd className="mt-1 text-2xl font-semibold text-gray-900">{dossier.localBenchmark.averageReviews}</dd>
            </div>
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-purple-100">
                <Building2 className="h-6 w-6 text-purple-600" />
              </div>
              <dt className="mt-3 text-sm font-medium text-gray-900">Competidor Principal</dt>
              <dd className="mt-1 text-lg font-semibold text-gray-900">{dossier.localBenchmark.topCompetitor}</dd>
            </div>
          </div>
        </div>
      </div>

      {/* Plan de Mejora */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Plan de Mejora</h3>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="space-y-8">
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4 flex items-center">
                <Clock className="mr-2 h-5 w-5 text-green-500" />
                Acciones Inmediatas (72h)
              </h4>
              <ul className="space-y-2">
                {dossier.improvementPlan.quickWins.map((action, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="flex-shrink-0 h-5 w-5 text-green-500 mt-0.5" />
                    <span className="ml-2 text-sm text-gray-700">{action}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4 flex items-center">
                <TrendingUp className="mr-2 h-5 w-5 text-yellow-500" />
                Mediano Plazo (30 días)
              </h4>
              <ul className="space-y-2">
                {dossier.improvementPlan.mediumTerm.map((action, index) => (
                  <li key={index} className="flex items-start">
                    <AlertCircle className="flex-shrink-0 h-5 w-5 text-yellow-500 mt-0.5" />
                    <span className="ml-2 text-sm text-gray-700">{action}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4 flex items-center">
                <Users className="mr-2 h-5 w-5 text-blue-500" />
                Largo Plazo (90 días)
              </h4>
              <ul className="space-y-2">
                {dossier.improvementPlan.longTerm.map((action, index) => (
                  <li key={index} className="flex items-start">
                    <Clock className="flex-shrink-0 h-5 w-5 text-blue-500 mt-0.5" />
                    <span className="ml-2 text-sm text-gray-700">{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DossierGenerator