import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { invoke } from '@tauri-apps/api/tauri'
import { 
  ArrowLeft,
  Save,
  Building2,
  MapPin,
  Phone,
  Globe,
  Plus,
  XCircle,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { 
  generateSlug, 
  isValidEmail, 
  isValidPhone, 
} from '@utils/helpers'

interface LocationFormData {
  name: string
  address: string
  phone: string
  website: string
  placeId: string
}

interface FormErrors {
  name?: string
  address?: string
  phone?: string
  website?: string
  placeId?: string
  general?: string
}

const LocationForm: React.FC = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<LocationFormData>({
    name: '',
    address: '',
    phone: '',
    website: '',
    placeId: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Validar nombre
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es obligatorio'
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres'
    }

    // Validar dirección
    if (!formData.address.trim()) {
      newErrors.address = 'La dirección es obligatoria'
    }

    // Validar teléfono
    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es obligatorio'
    } else if (!isValidPhone(formData.phone)) {
      newErrors.phone = 'Formato de teléfono inválido'
    }

    // Validar sitio web
    if (formData.website.trim() && !isValidEmail(formData.website)) {
      newErrors.website = 'Formato de sitio web inválido'
    }

    // Validar Place ID
    if (!formData.placeId.trim()) {
      newErrors.placeId = 'El Place ID es obligatorio'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof LocationFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))

    // Limpiar error del campo al editar
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    try {
      setLoading(true)
      setErrors({})

      // Generar slug a partir del nombre

      // En producción: await invoke('create_location', { 
      //   location: { 
      //     ...formData, 
      //     slug 
      //   } 
      // })

      // Simular creación
      await new Promise(resolve => setTimeout(resolve, 1500))

      setSubmitted(true)
      
      // Redirigir después de 2 segundos
      setTimeout(() => {
        navigate('/locations')
      }, 2000)
    } catch (error) {
      console.error('Error creating location:', error)
      setErrors({
        general: 'No se pudo crear la ubicación. Por favor, inténtalo de nuevo.'
      })
    } finally {
      setLoading(false)
    }
  }

  const getFieldError = (field: keyof FormErrors) => {
    return errors[field] ? (
      <p className="mt-1 text-sm text-red-600 flex items-center">
        <AlertCircle className="h-4 w-4 mr-1" />
        {errors[field]}
      </p>
    ) : null
  }

  const getFieldStatus = (field: keyof FormErrors) => {
    if (errors[field]) {
      return 'border-red-300 focus:border-red-500 focus:ring-red-500'
    }
    if (formData[field as keyof LocationFormData]) {
      return 'border-green-300 focus:border-green-500 focus:ring-green-500'
    }
    return 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500'
  }

  if (submitted) {
    return (
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-12 sm:px-6 text-center">
          <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">¡Ubicación creada!</h3>
          <p className="mt-2 text-sm text-gray-500">
            La ubicación ha sido creada exitosamente y será redirigido a la lista de ubicaciones.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <button
          onClick={() => navigate('/locations')}
          className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Volver a ubicaciones
        </button>
      </div>

      <div className="md:flex md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Nueva Ubicación</h1>
          <p className="mt-2 text-sm text-gray-600">
            Agrega una nueva ubicación de Google Business Profile al sistema
          </p>
        </div>
      </div>

      {errors.general && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <XCircle className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{errors.general}</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="px-4 py-5 sm:p-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Nombre */}
              <div className="sm:col-span-2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Nombre de la ubicación *
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Building2 className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={`block w-full pl-10 pr-3 py-2 border ${getFieldStatus('name')} rounded-md`}
                    placeholder="Ej: Clínica Dental Roma"
                  />
                </div>
                {getFieldError('name')}
              </div>

              {/* Dirección */}
              <div className="sm:col-span-2">
                <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                  Dirección *
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className={`block w-full pl-10 pr-3 py-2 border ${getFieldStatus('address')} rounded-md`}
                    placeholder="Ej: Calle de la Paz 15, Madrid"
                  />
                </div>
                {getFieldError('address')}
              </div>

              {/* Teléfono */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Teléfono *
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className={`block w-full pl-10 pr-3 py-2 border ${getFieldStatus('phone')} rounded-md`}
                    placeholder="Ej: +34 912 345 678"
                  />
                </div>
                {getFieldError('phone')}
              </div>

              {/* Sitio web */}
              <div>
                <label htmlFor="website" className="block text-sm font-medium text-gray-700">
                  Sitio web
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Globe className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="url"
                    id="website"
                    value={formData.website}
                    onChange={(e) => handleInputChange('website', e.target.value)}
                    className={`block w-full pl-10 pr-3 py-2 border ${getFieldStatus('website')} rounded-md`}
                    placeholder="Ej: https://clinicadentalroma.es"
                  />
                </div>
                {getFieldError('website')}
              </div>

              {/* Place ID */}
              <div className="sm:col-span-2">
                <label htmlFor="placeId" className="block text-sm font-medium text-gray-700">
                  Google Place ID *
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    id="placeId"
                    value={formData.placeId}
                    onChange={(e) => handleInputChange('placeId', e.target.value)}
                    className={`block w-full px-3 py-2 border ${getFieldStatus('placeId')} rounded-md shadow-sm`}
                    placeholder="Ej: ChIJrTLr-GyuEmsRBfyf1GD_M6E4"
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Encuentra el Place ID en{' '}
                    <a 
                      href="https://developers.google.com/maps/documentation/utils/placeid-finder" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800"
                    >
                      Place ID Finder de Google
                    </a>
                  </p>
                </div>
                {getFieldError('placeId')}
              </div>
            </div>
          </div>

          <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
            <button
              type="button"
              onClick={() => navigate('/locations')}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 mr-3"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                  Creando...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-5 w-5" />
                  Crear Ubicación
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LocationForm
