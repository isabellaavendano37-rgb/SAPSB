'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Filter, MapPin, AlertTriangle, Shield, Clock, Users, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import Link from 'next/link'

interface HeatmapZone {
  id: string
  x: number
  y: number
  intensity: number
  type: 'low' | 'medium' | 'high'
  incidents: number
  lastUpdate: string
  details: {
    robberies: number
    vandalism: number
    suspicious: number
  }
}

export default function MapPage() {
  const [selectedZone, setSelectedZone] = useState<HeatmapZone | null>(null)
  const [filter, setFilter] = useState('all')
  const [timeFilter, setTimeFilter] = useState('24h')
  const [isLoading, setIsLoading] = useState(true)

  // Mock data for heatmap zones
  const [zones, setZones] = useState<HeatmapZone[]>([
    {
      id: '1',
      x: 20,
      y: 30,
      intensity: 0.8,
      type: 'high',
      incidents: 12,
      lastUpdate: '2 min ago',
      details: { robberies: 5, vandalism: 4, suspicious: 3 }
    },
    {
      id: '2',
      x: 60,
      y: 20,
      intensity: 0.4,
      type: 'medium',
      incidents: 6,
      lastUpdate: '15 min ago',
      details: { robberies: 2, vandalism: 2, suspicious: 2 }
    },
    {
      id: '3',
      x: 80,
      y: 60,
      intensity: 0.2,
      type: 'low',
      incidents: 3,
      lastUpdate: '1 hour ago',
      details: { robberies: 1, vandalism: 0, suspicious: 2 }
    },
    {
      id: '4',
      x: 40,
      y: 70,
      intensity: 0.6,
      type: 'medium',
      incidents: 8,
      lastUpdate: '30 min ago',
      details: { robberies: 3, vandalism: 3, suspicious: 2 }
    },
    {
      id: '5',
      x: 15,
      y: 80,
      intensity: 0.3,
      type: 'low',
      incidents: 4,
      lastUpdate: '45 min ago',
      details: { robberies: 1, vandalism: 1, suspicious: 2 }
    }
  ])

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const getZoneColor = (type: string) => {
    switch (type) {
      case 'high': return 'bg-red-500/70'
      case 'medium': return 'bg-orange-500/70'
      case 'low': return 'bg-yellow-500/70'
      default: return 'bg-gray-500/70'
    }
  }

  const getZoneBorderColor = (type: string) => {
    switch (type) {
      case 'high': return 'border-red-600'
      case 'medium': return 'border-orange-600'
      case 'low': return 'border-yellow-600'
      default: return 'border-gray-600'
    }
  }

  const filteredZones = zones.filter(zone => {
    if (filter === 'all') return true
    return zone.type === filter
  })

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-800">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Volver
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <Shield className="h-6 w-6 text-blue-700" />
                <h1 className="text-xl font-semibold text-slate-800">Mapa de Seguridad</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los niveles</SelectItem>
                  <SelectItem value="high">Alto riesgo</SelectItem>
                  <SelectItem value="medium">Riesgo medio</SelectItem>
                  <SelectItem value="low">Bajo riesgo</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger className="w-32">
                  <Clock className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1h">1 hora</SelectItem>
                  <SelectItem value="24h">24 horas</SelectItem>
                  <SelectItem value="7d">7 días</SelectItem>
                  <SelectItem value="30d">30 días</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Map Area */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] relative overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-blue-700" />
                    <span>Zona Centro - Tiempo Real</span>
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-slate-600">Actualizando...</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-0 h-full">
                <div className="relative w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                  {/* Simulated map background */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
                      {Array.from({ length: 48 }).map((_, i) => (
                        <div key={i} className="border border-slate-300/50"></div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Street lines */}
                  <div className="absolute inset-0">
                    <div className="absolute top-1/4 left-0 right-0 h-0.5 bg-slate-400/30"></div>
                    <div className="absolute top-2/4 left-0 right-0 h-0.5 bg-slate-400/30"></div>
                    <div className="absolute top-3/4 left-0 right-0 h-0.5 bg-slate-400/30"></div>
                    <div className="absolute left-1/4 top-0 bottom-0 w-0.5 bg-slate-400/30"></div>
                    <div className="absolute left-2/4 top-0 bottom-0 w-0.5 bg-slate-400/30"></div>
                    <div className="absolute left-3/4 top-0 bottom-0 w-0.5 bg-slate-400/30"></div>
                  </div>

                  {/* Loading overlay */}
                  <AnimatePresence>
                    {isLoading && (
                      <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-white/80 flex items-center justify-center z-10"
                      >
                        <div className="text-center">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"
                          />
                          <p className="text-slate-600">Cargando datos de seguridad...</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Heatmap zones */}
                  <AnimatePresence>
                    {!isLoading && filteredZones.map((zone) => (
                      <motion.div
                        key={zone.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.5, delay: Math.random() * 0.3 }}
                        className={`absolute w-16 h-16 rounded-full cursor-pointer border-2 ${getZoneColor(zone.type)} ${getZoneBorderColor(zone.type)} hover:scale-110 transition-all duration-300`}
                        style={{
                          left: `${zone.x}%`,
                          top: `${zone.y}%`,
                          transform: 'translate(-50%, -50%)'
                        }}
                        onClick={() => setSelectedZone(zone)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">{zone.incidents}</span>
                        </div>
                        
                        {/* Pulse animation for high-risk zones */}
                        {zone.type === 'high' && (
                          <motion.div
                            className="absolute inset-0 rounded-full bg-red-500/30"
                            animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Legend */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Leyenda</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 rounded-full bg-red-500"></div>
                  <span className="text-sm">Alto riesgo (8+ incidentes)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                  <span className="text-sm">Riesgo medio (4-7 incidentes)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                  <span className="text-sm">Bajo riesgo (1-3 incidentes)</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Estadísticas Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Total de incidentes</span>
                  <Badge variant="secondary">{zones.reduce((acc, zone) => acc + zone.incidents, 0)}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Zonas monitoreadas</span>
                  <Badge variant="secondary">{zones.length}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Última actualización</span>
                  <Badge variant="outline">2 min</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/report">
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Reportar Incidente
                  </Button>
                </Link>
                <Link href="/community">
                  <Button variant="outline" className="w-full">
                    <Users className="h-4 w-4 mr-2" />
                    Ver Comunidad
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Zone Details Modal */}
      <AnimatePresence>
        {selectedZone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedZone(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-slate-800">Detalles de la Zona</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedZone(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Nivel de riesgo:</span>
                  <Badge 
                    variant={selectedZone.type === 'high' ? 'destructive' : 
                            selectedZone.type === 'medium' ? 'default' : 'secondary'}
                  >
                    {selectedZone.type === 'high' ? 'Alto' : 
                     selectedZone.type === 'medium' ? 'Medio' : 'Bajo'}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Total de incidentes:</span>
                  <span className="font-semibold">{selectedZone.incidents}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Última actualización:</span>
                  <span className="text-sm text-slate-500">{selectedZone.lastUpdate}</span>
                </div>
                
                <div className="border-t pt-4">
                  <h4 className="font-medium text-slate-800 mb-3">Desglose por tipo:</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Robos:</span>
                      <span className="text-sm font-medium">{selectedZone.details.robberies}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Vandalismo:</span>
                      <span className="text-sm font-medium">{selectedZone.details.vandalism}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Actividad sospechosa:</span>
                      <span className="text-sm font-medium">{selectedZone.details.suspicious}</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Reportar en esta zona
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
