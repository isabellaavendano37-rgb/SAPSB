'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, MapPin, Users, AlertTriangle, ChevronRight, Eye, Lock, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export default function HomePage() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)

  const features = [
    {
      icon: MapPin,
      title: "Mapa de Calor Inteligente",
      description: "Visualiza zonas de riesgo en tiempo real con datos actualizados de la comunidad",
      color: "text-blue-600"
    },
    {
      icon: Users,
      title: "Comunidad Conectada",
      description: "Únete a grupos vecinales y mantente informado sobre tu zona",
      color: "text-green-600"
    },
    {
      icon: Eye,
      title: "Reportes Anónimos",
      description: "Comparte información de forma segura sin comprometer tu privacidad",
      color: "text-orange-500"
    },
    {
      icon: Lock,
      title: "Máxima Seguridad",
      description: "Tus datos están protegidos con encriptación de nivel bancario",
      color: "text-slate-600"
    }
  ]

  const stats = [
    { number: "15,000+", label: "Usuarios Activos", icon: Users },
    { number: "2,500+", label: "Reportes Procesados", icon: AlertTriangle },
    { number: "98%", label: "Satisfacción", icon: Shield },
    { number: "24/7", label: "Monitoreo", icon: Clock }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Shield className="h-8 w-8 text-blue-700" />
              <span className="text-xl font-bold text-slate-800">SASBP</span>
            </motion.div>
            
            <motion.div 
              className="hidden md:flex items-center space-x-8"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link href="/map" className="text-slate-600 hover:text-blue-700 transition-colors">
                Mapa
              </Link>
              <Link href="/dashboard" className="text-slate-600 hover:text-blue-700 transition-colors">
                Dashboard
              </Link>
              <Link href="/community" className="text-slate-600 hover:text-blue-700 transition-colors">
                Comunidad
              </Link>
              <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
                Iniciar Sesión
              </Button>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 leading-tight">
                Seguridad
                <span className="text-blue-700 block">Proactiva</span>
                para tu Barrio
              </h1>
              <p className="text-xl text-slate-600 mt-6 leading-relaxed">
                Únete a una comunidad que previene el delito a través de la colaboración 
                inteligente y la información en tiempo real.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link href="/map">
                  <Button 
                    size="lg" 
                    className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Ver Mapa de Seguridad
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/report">
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-2 border-orange-400 text-orange-600 hover:bg-orange-50 px-8 py-3 rounded-lg transition-all duration-300"
                  >
                    Reportar Anónimo
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-slate-200">
                <div className="aspect-square bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Shield className="h-24 w-24 text-blue-700 mx-auto mb-4" />
                    <h3 className="text-2xl font-semibold text-slate-800">Tu Zona Segura</h3>
                    <p className="text-slate-600 mt-2">Monitoreo 24/7</p>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-green-500 text-white p-3 rounded-full shadow-lg"
              >
                <Users className="h-6 w-6" />
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                className="absolute -bottom-4 -left-4 bg-orange-500 text-white p-3 rounded-full shadow-lg"
              >
                <AlertTriangle className="h-6 w-6" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                  <stat.icon className="h-6 w-6 text-blue-700" />
                </div>
                <div className="text-3xl font-bold text-slate-800">{stat.number}</div>
                <div className="text-slate-600 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Tecnología al Servicio de tu Seguridad
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Herramientas inteligentes diseñadas para mantener tu comunidad informada y protegida
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                onHoverStart={() => setHoveredFeature(index)}
                onHoverEnd={() => setHoveredFeature(null)}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <CardContent className="p-6">
                    <motion.div
                      animate={{ scale: hoveredFeature === index ? 1.1 : 1 }}
                      transition={{ duration: 0.2 }}
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${
                        hoveredFeature === index ? 'bg-blue-100' : 'bg-slate-100'
                      }`}
                    >
                      <feature.icon className={`h-6 w-6 ${feature.color}`} />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Comienza a Proteger tu Comunidad Hoy
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Únete a miles de vecinos que ya están haciendo la diferencia en la seguridad de sus barrios
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/map">
                <Button 
                  size="lg" 
                  className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Explorar Mapa
                  <MapPin className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-3 rounded-lg transition-all duration-300"
                >
                  Crear Cuenta
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-8 w-8 text-blue-400" />
                <span className="text-xl font-bold">SASBP</span>
              </div>
              <p className="text-slate-400">
                Sistema de Alerta de Seguridad Barrial Proactiva
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Plataforma</h4>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="/map" className="hover:text-white transition-colors">Mapa de Calor</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                <li><Link href="/community" className="hover:text-white transition-colors">Comunidad</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Soporte</h4>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="/help" className="hover:text-white transition-colors">Centro de Ayuda</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacidad</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Términos</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <p className="text-slate-400">
                Línea de emergencia: 911<br />
                Soporte: soporte@sasbp.com
              </p>
            </div>
          </div>
          
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 SASBP. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
