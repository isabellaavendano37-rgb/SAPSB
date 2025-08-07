'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Shield, Lock, Eye, MapPin, Clock, AlertTriangle, CheckCircle, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export default function ReportPage() {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    type: '',
    location: '',
    description: '',
    time: '',
    anonymous: true
  })

  const incidentTypes = [
    { value: 'robbery', label: 'Robo', icon: '🔓' },
    { value: 'vandalism', label: 'Vandalismo', icon: '🔨' },
    { value: 'suspicious', label: 'Actividad Sospechosa', icon: '👁️' },
    { value: 'violence', label: 'Violencia', icon: '⚠️' },
    { value: 'drugs', label: 'Drogas', icon: '💊' },
    { value: 'other', label: 'Otro', icon: '📝' }
  ]

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const resetForm = () => {
    setStep(1)
    setIsSubmitted(false)
    setFormData({
      type: '',
      location: '',
      description: '',
      time: '',
      anonymous: true
    })
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full"
        >
          <Card className="text-center shadow-2xl border-0">
            <CardContent className="p-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="h-8 w-8 text-green-600" />
              </motion.div>
              
              <h2 className="text-2xl font-bold text-slate-800 mb-4">
                Reporte Enviado Exitosamente
              </h2>
              
              <p className="text-slate-600 mb-6 leading-relaxed">
                Tu reporte anónimo ha sido procesado y agregado al mapa de seguridad. 
                Gracias por contribuir a la seguridad de tu comunidad.
              </p>
              
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-2 text-blue-700">
                  <Shield className="h-5 w-5" />
                  <span className="font-medium">ID de Seguimiento</span>
                </div>
                <p className="text-blue-800 font-mono text-lg mt-1">
                  #SR{Math.random().toString(36).substr(2, 8).toUpperCase()}
                </p>
              </div>
              
              <div className="space-y-3">
                <Link href="/map">
                  <Button className="w-full bg-blue-700 hover:bg-blue-800">
                    <MapPin className="h-4 w-4 mr-2" />
                    Ver en el Mapa
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={resetForm}
                >
                  Hacer Otro Reporte
                </Button>
                <Link href="/">
                  <Button variant="ghost" className="w-full">
                    Volver al Inicio
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-800">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Volver
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <Shield className="h-6 w-6 text-orange-600" />
                <h1 className="text-xl font-semibold text-slate-800">Reporte Anónimo</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-green-600">
              <Lock className="h-4 w-4" />
              <span className="text-sm font-medium">100% Anónimo</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Privacy Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <Eye className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-800 mb-2">Tu Privacidad es Nuestra Prioridad</h3>
                  <p className="text-green-700 text-sm leading-relaxed">
                    Este reporte es completamente anónimo. No solicitamos ni almacenamos información personal. 
                    Los datos se utilizan únicamente para mejorar la seguridad comunitaria y se procesan con 
                    encriptación de nivel bancario.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-600">Paso {step} de 3</span>
            <span className="text-sm text-slate-500">{Math.round((step / 3) * 100)}% completado</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <motion.div
              className="bg-orange-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Form Steps */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    <span>Tipo de Incidente</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-slate-600 mb-6">
                    Selecciona el tipo de incidente que deseas reportar:
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {incidentTypes.map((type) => (
                      <motion.div
                        key={type.value}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Card
                          className={`cursor-pointer transition-all duration-200 ${
                            formData.type === type.value
                              ? 'border-orange-500 bg-orange-50 shadow-md'
                              : 'border-slate-200 hover:border-orange-300 hover:shadow-sm'
                          }`}
                          onClick={() => setFormData({ ...formData, type: type.value })}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-3">
                              <span className="text-2xl">{type.icon}</span>
                              <span className="font-medium text-slate-800">{type.label}</span>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="flex justify-end mt-8">
                    <Button
                      onClick={() => setStep(2)}
                      disabled={!formData.type}
                      className="bg-orange-500 hover:bg-orange-600 text-white px-8"
                    >
                      Continuar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-orange-600" />
                    <span>Ubicación y Tiempo</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Ubicación aproximada
                    </label>
                    <Input
                      placeholder="Ej: Calle 123 y Avenida Principal, cerca del parque"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                      Proporciona una referencia general, no es necesario ser específico
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      ¿Cuándo ocurrió?
                    </label>
                    <Select value={formData.time} onValueChange={(value) => setFormData({ ...formData, time: value })}>
                      <SelectTrigger>
                        <Clock className="h-4 w-4 mr-2" />
                        <SelectValue placeholder="Selecciona el momento" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="now">Está ocurriendo ahora</SelectItem>
                        <SelectItem value="1h">Hace 1 hora</SelectItem>
                        <SelectItem value="today">Hoy temprano</SelectItem>
                        <SelectItem value="yesterday">Ayer</SelectItem>
                        <SelectItem value="week">Esta semana</SelectItem>
                        <SelectItem value="unknown">No estoy seguro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={() => setStep(1)}
                    >
                      Atrás
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      disabled={!formData.location || !formData.time}
                      className="bg-orange-500 hover:bg-orange-600 text-white px-8"
                    >
                      Continuar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    <span>Detalles del Incidente</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Descripción del incidente
                    </label>
                    <Textarea
                      placeholder="Describe lo que viste o experimentaste. Incluye detalles relevantes como número de personas involucradas, descripción física, vehículos, etc."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full h-32 resize-none"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                      Proporciona todos los detalles que consideres importantes para la seguridad comunitaria
                    </p>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Shield className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-blue-800">Recordatorio de Seguridad</span>
                    </div>
                    <p className="text-blue-700 text-sm">
                      Tu reporte ayudará a mantener informada a la comunidad. Los datos se procesarán 
                      de forma anónima y se reflejarán en el mapa de calor para prevenir futuros incidentes.
                    </p>
                  </div>
                  
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={() => setStep(2)}
                    >
                      Atrás
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={!formData.description || isSubmitting}
                      className="bg-orange-500 hover:bg-orange-600 text-white px-8"
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                          />
                          Enviando...
                        </>
                      ) : (
                        'Enviar Reporte'
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Emergency Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0" />
                <div>
                  <p className="text-red-800 text-sm font-medium">
                    ¿Es una emergencia? Llama al 911 inmediatamente
                  </p>
                  <p className="text-red-700 text-xs mt-1">
                    Este sistema es para reportes preventivos, no para emergencias en curso
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
