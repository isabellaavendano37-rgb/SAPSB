'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Shield, Users, MapPin, Clock, AlertTriangle, TrendingUp, Bell, Settings, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const userStats = {
    reportsSubmitted: 12,
    communityRank: 'Vecino Activo',
    joinDate: 'Marzo 2024',
    lastActivity: '2 horas ago'
  }

  const recentReports = [
    {
      id: 1,
      type: 'Actividad Sospechosa',
      location: 'Calle 45 y Av. Principal',
      date: '2024-01-15',
      status: 'Procesado',
      impact: '+5 puntos de seguridad'
    },
    {
      id: 2,
      type: 'Vandalismo',
      location: 'Parque Central',
      date: '2024-01-12',
      status: 'Verificado',
      impact: '+3 puntos de seguridad'
    },
    {
      id: 3,
      type: 'Robo',
      location: 'Centro Comercial',
      date: '2024-01-10',
      status: 'En revisión',
      impact: 'Pendiente'
    }
  ]

  const communityGroups = [
    {
      name: 'Barrio Centro',
      members: 156,
      activity: 'Alta',
      lastMessage: 'Hace 15 min'
    },
    {
      name: 'Zona Comercial',
      members: 89,
      activity: 'Media',
      lastMessage: 'Hace 2 horas'
    },
    {
      name: 'Residencial Norte',
      members: 234,
      activity: 'Alta',
      lastMessage: 'Hace 30 min'
    }
  ]

  const securityAlerts = [
    {
      type: 'warning',
      message: 'Incremento de actividad sospechosa en tu zona',
      time: '1 hora ago',
      action: 'Ver detalles'
    },
    {
      type: 'info',
      message: 'Nuevo grupo vecinal disponible en tu área',
      time: '3 horas ago',
      action: 'Unirse'
    },
    {
      type: 'success',
      message: 'Tu reporte ayudó a prevenir un incidente',
      time: '1 día ago',
      action: 'Ver impacto'
    }
  ]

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
                <h1 className="text-xl font-semibold text-slate-800">Mi Dashboard</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="h-5 w-5" />
              </Button>
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-blue-100 text-blue-700">VS</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">¡Bienvenido de vuelta, Vecino Seguro!</h2>
                <p className="text-blue-100">
                  Gracias por contribuir a la seguridad de nuestra comunidad
                </p>
              </div>
              <div className="text-right">
                <Badge className="bg-white/20 text-white border-white/30 mb-2">
                  {userStats.communityRank}
                </Badge>
                <p className="text-blue-100 text-sm">Miembro desde {userStats.joinDate}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{userStats.reportsSubmitted}</p>
                  <p className="text-slate-600 text-sm">Reportes enviados</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">85%</p>
                  <p className="text-slate-600 text-sm">Impacto positivo</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Users className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">3</p>
                  <p className="text-slate-600 text-sm">Grupos activos</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Clock className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">2h</p>
                  <p className="text-slate-600 text-sm">Última actividad</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
              <TabsTrigger value="overview">Resumen</TabsTrigger>
              <TabsTrigger value="reports">Mis Reportes</TabsTrigger>
              <TabsTrigger value="community">Comunidad</TabsTrigger>
              <TabsTrigger value="alerts">Alertas</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span>Actividad Reciente</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentReports.slice(0, 3).map((report) => (
                      <div key={report.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium text-slate-800">{report.type}</p>
                          <p className="text-sm text-slate-600">{report.location}</p>
                          <p className="text-xs text-slate-500">{report.date}</p>
                        </div>
                        <Badge 
                          variant={report.status === 'Procesado' ? 'default' : 
                                  report.status === 'Verificado' ? 'secondary' : 'outline'}
                        >
                          {report.status}
                        </Badge>
                      </div>
                    ))}
                    <Link href="/reports">
                      <Button variant="outline" className="w-full">
                        Ver todos los reportes
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Community Impact */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      <span>Tu Impacto</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center p-6 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg">
                      <div className="text-3xl font-bold text-green-600 mb-2">+47</div>
                      <p className="text-slate-600 mb-4">Puntos de seguridad contribuidos</p>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <p className="text-xs text-slate-500 mt-2">75% hacia el siguiente nivel</p>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Reportes verificados</span>
                        <span className="font-medium">9/12</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Incidentes prevenidos</span>
                        <span className="font-medium">3</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Comunidades ayudadas</span>
                        <span className="font-medium">2</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Historial de Reportes</CardTitle>
                    <Link href="/report">
                      <Button className="bg-orange-500 hover:bg-orange-600">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Nuevo Reporte
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentReports.map((report) => (
                      <div key={report.id} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-orange-100 rounded-lg">
                              <AlertTriangle className="h-4 w-4 text-orange-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-slate-800">{report.type}</h4>
                              <p className="text-sm text-slate-600">{report.location}</p>
                            </div>
                          </div>
                          <Badge 
                            variant={report.status === 'Procesado' ? 'default' : 
                                    report.status === 'Verificado' ? 'secondary' : 'outline'}
                          >
                            {report.status}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500">Enviado el {report.date}</span>
                          <span className="text-green-600 font-medium">{report.impact}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="community" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      <span>Mis Grupos</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {communityGroups.map((group, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div>
                          <p className="font-medium text-slate-800">{group.name}</p>
                          <p className="text-sm text-slate-600">{group.members} miembros</p>
                          <p className="text-xs text-slate-500">Último mensaje: {group.lastMessage}</p>
                        </div>
                        <div className="text-right">
                          <Badge 
                            variant={group.activity === 'Alta' ? 'default' : 'secondary'}
                            className="mb-2"
                          >
                            {group.activity}
                          </Badge>
                          <Button variant="outline" size="sm" className="block">
                            Ver Chat
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full">
                      <Users className="h-4 w-4 mr-2" />
                      Explorar más grupos
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MapPin className="h-5 w-5 text-green-600" />
                      <span>Actividad de la Zona</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600 mb-1">Zona Segura</div>
                      <p className="text-sm text-green-700">Tu área tiene baja actividad delictiva</p>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Reportes esta semana</span>
                        <span className="font-medium text-green-600">↓ 23%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Vecinos activos</span>
                        <span className="font-medium">156</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-600">Índice de seguridad</span>
                        <span className="font-medium text-green-600">8.5/10</span>
                      </div>
                    </div>
                    
                    <Link href="/map">
                      <Button variant="outline" className="w-full">
                        <MapPin className="h-4 w-4 mr-2" />
                        Ver en el mapa
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="alerts" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="h-5 w-5 text-orange-600" />
                    <span>Alertas de Seguridad</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {securityAlerts.map((alert, index) => (
                    <div key={index} className={`p-4 rounded-lg border-l-4 ${
                      alert.type === 'warning' ? 'bg-orange-50 border-orange-500' :
                      alert.type === 'info' ? 'bg-blue-50 border-blue-500' :
                      'bg-green-50 border-green-500'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-800">{alert.message}</p>
                          <p className="text-sm text-slate-600 mt-1">{alert.time}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          {alert.action}
                        </Button>
                      </div>
                    </div>
                  ))}
                  
                  <div className="text-center pt-4">
                    <Button variant="outline">
                      Ver todas las alertas
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}
