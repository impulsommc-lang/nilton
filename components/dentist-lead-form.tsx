"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Users, TrendingUp, Clock, Star, Phone, Mail } from "lucide-react"

interface FormData {
  // Información personal
  nombre: string
  apellido: string
  email: string
  telefono: string

  // Información de la clínica
  nombreClinica: string
  direccion: string
  ciudad: string
  pais: string
  tiempoEnPractica: string
  numeroEmpleados: string

  // Información comercial
  pacientesMensuales: string
  presupuestoMarketing: string
  principalDesafio: string
  interesEnDemo: boolean
  comentarios: string
}

export default function DentistLeadForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    nombreClinica: "",
    direccion: "",
    ciudad: "",
    pais: "",
    tiempoEnPractica: "",
    numeroEmpleados: "",
    pacientesMensuales: "",
    presupuestoMarketing: "",
    principalDesafio: "",
    interesEnDemo: false,
    comentarios: "",
  })

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const updateFormData = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    const message = `🦷 *NUEVO LEAD DENTISTA* 🦷

👨‍⚕️ *INFORMACIÓN PERSONAL:*
• Nombre: ${formData.nombre} ${formData.apellido}
• Email: ${formData.email}
• Teléfono: ${formData.telefono}

🏥 *INFORMACIÓN DE LA CLÍNICA:*
• Clínica: ${formData.nombreClinica}
• Ubicación: ${formData.direccion}, ${formData.ciudad}, ${formData.pais}
• Tiempo en práctica: ${formData.tiempoEnPractica}
• Número de empleados: ${formData.numeroEmpleados}

📊 *INFORMACIÓN COMERCIAL:*
• Pacientes mensuales: ${formData.pacientesMensuales}
• Presupuesto marketing: ${formData.presupuestoMarketing}
• Principal desafío: ${formData.principalDesafio}
• Interés en demo: ${formData.interesEnDemo ? "Sí" : "No"}

💬 *COMENTARIOS:*
${formData.comentarios || "Ninguno"}

🎯 *PRÓXIMOS PASOS:*
Contactar en las próximas 24 horas para agendar demo personalizada.`

    const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const benefits = [
    { icon: Users, title: "Más Pacientes Calificados", desc: "Aumenta tus consultas en un 40%" },
    { icon: TrendingUp, title: "Mayor ROI", desc: "Reduce costos de marketing hasta 60%" },
    { icon: Clock, title: "Ahorra Tiempo", desc: "Automatiza consultas iniciales 24/7" },
    { icon: Star, title: "Mejor Experiencia", desc: "Pacientes más satisfechos y preparados" },
  ]

  return (
    <div className="min-h-screen saas-gradient">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Transforma Tu Clínica Dental con IA
          </h1>
          <p className="text-xl text-muted-foreground mb-6 text-pretty max-w-3xl mx-auto">
            Únete a más de 500+ dentistas que ya generan leads calificados automáticamente con nuestro sistema de
            consultas gratuitas
          </p>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="roi-highlight text-center">
                <benefit.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                <h3 className="font-semibold text-sm mb-1">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="lead-card">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <CardTitle className="text-2xl">Solicita Tu Demo Gratuita</CardTitle>
                      <CardDescription>
                        Paso {currentStep} de {totalSteps} - Completa tu información para recibir una demostración
                        personalizada
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="text-sm">
                      {Math.round(progress)}% Completado
                    </Badge>
                  </div>
                  <Progress value={progress} className="w-full" />
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Step 1: Información Personal */}
                  {currentStep === 1 && (
                    <div className="space-y-4">
                      <div className="text-center mb-6">
                        <h3 className="text-xl font-semibold mb-2">Información Personal</h3>
                        <p className="text-muted-foreground">Cuéntanos sobre ti</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="nombre">Nombre *</Label>
                          <Input
                            id="nombre"
                            value={formData.nombre}
                            onChange={(e) => updateFormData("nombre", e.target.value)}
                            placeholder="Tu nombre"
                            className="medical-input"
                          />
                        </div>
                        <div>
                          <Label htmlFor="apellido">Apellido *</Label>
                          <Input
                            id="apellido"
                            value={formData.apellido}
                            onChange={(e) => updateFormData("apellido", e.target.value)}
                            placeholder="Tu apellido"
                            className="medical-input"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email Profesional *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => updateFormData("email", e.target.value)}
                            placeholder="doctor@clinica.com"
                            className="medical-input"
                          />
                        </div>
                        <div>
                          <Label htmlFor="telefono">Teléfono *</Label>
                          <Input
                            id="telefono"
                            value={formData.telefono}
                            onChange={(e) => updateFormData("telefono", e.target.value)}
                            placeholder="+1 234 567 8900"
                            className="medical-input"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Información de la Clínica */}
                  {currentStep === 2 && (
                    <div className="space-y-4">
                      <div className="text-center mb-6">
                        <h3 className="text-xl font-semibold mb-2">Información de la Clínica</h3>
                        <p className="text-muted-foreground">Detalles sobre tu práctica dental</p>
                      </div>

                      <div>
                        <Label htmlFor="nombreClinica">Nombre de la Clínica *</Label>
                        <Input
                          id="nombreClinica"
                          value={formData.nombreClinica}
                          onChange={(e) => updateFormData("nombreClinica", e.target.value)}
                          placeholder="Clínica Dental Sonrisa"
                          className="medical-input"
                        />
                      </div>

                      <div>
                        <Label htmlFor="direccion">Dirección *</Label>
                        <Input
                          id="direccion"
                          value={formData.direccion}
                          onChange={(e) => updateFormData("direccion", e.target.value)}
                          placeholder="Calle Principal 123"
                          className="medical-input"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="ciudad">Ciudad *</Label>
                          <Input
                            id="ciudad"
                            value={formData.ciudad}
                            onChange={(e) => updateFormData("ciudad", e.target.value)}
                            placeholder="Ciudad"
                            className="medical-input"
                          />
                        </div>
                        <div>
                          <Label htmlFor="pais">País *</Label>
                          <Select onValueChange={(value) => updateFormData("pais", value)}>
                            <SelectTrigger className="medical-input">
                              <SelectValue placeholder="Selecciona tu país" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="mexico">México</SelectItem>
                              <SelectItem value="colombia">Colombia</SelectItem>
                              <SelectItem value="argentina">Argentina</SelectItem>
                              <SelectItem value="chile">Chile</SelectItem>
                              <SelectItem value="peru">Perú</SelectItem>
                              <SelectItem value="ecuador">Ecuador</SelectItem>
                              <SelectItem value="venezuela">Venezuela</SelectItem>
                              <SelectItem value="otro">Otro</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="tiempoEnPractica">Tiempo en Práctica *</Label>
                          <Select onValueChange={(value) => updateFormData("tiempoEnPractica", value)}>
                            <SelectTrigger className="medical-input">
                              <SelectValue placeholder="Años de experiencia" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-2">1-2 años</SelectItem>
                              <SelectItem value="3-5">3-5 años</SelectItem>
                              <SelectItem value="6-10">6-10 años</SelectItem>
                              <SelectItem value="11-20">11-20 años</SelectItem>
                              <SelectItem value="20+">Más de 20 años</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="numeroEmpleados">Número de Empleados *</Label>
                          <Select onValueChange={(value) => updateFormData("numeroEmpleados", value)}>
                            <SelectTrigger className="medical-input">
                              <SelectValue placeholder="Tamaño del equipo" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-3">1-3 empleados</SelectItem>
                              <SelectItem value="4-10">4-10 empleados</SelectItem>
                              <SelectItem value="11-25">11-25 empleados</SelectItem>
                              <SelectItem value="25+">Más de 25 empleados</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Información Comercial */}
                  {currentStep === 3 && (
                    <div className="space-y-4">
                      <div className="text-center mb-6">
                        <h3 className="text-xl font-semibold mb-2">Información Comercial</h3>
                        <p className="text-muted-foreground">Ayúdanos a personalizar tu propuesta</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="pacientesMensuales">Pacientes Nuevos por Mes *</Label>
                          <Select onValueChange={(value) => updateFormData("pacientesMensuales", value)}>
                            <SelectTrigger className="medical-input">
                              <SelectValue placeholder="Número de pacientes" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1-10">1-10 pacientes</SelectItem>
                              <SelectItem value="11-25">11-25 pacientes</SelectItem>
                              <SelectItem value="26-50">26-50 pacientes</SelectItem>
                              <SelectItem value="51-100">51-100 pacientes</SelectItem>
                              <SelectItem value="100+">Más de 100 pacientes</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="presupuestoMarketing">Presupuesto Marketing Mensual *</Label>
                          <Select onValueChange={(value) => updateFormData("presupuestoMarketing", value)}>
                            <SelectTrigger className="medical-input">
                              <SelectValue placeholder="Inversión actual" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0-500">$0 - $500 USD</SelectItem>
                              <SelectItem value="501-1000">$501 - $1,000 USD</SelectItem>
                              <SelectItem value="1001-2500">$1,001 - $2,500 USD</SelectItem>
                              <SelectItem value="2501-5000">$2,501 - $5,000 USD</SelectItem>
                              <SelectItem value="5000+">Más de $5,000 USD</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="principalDesafio">Principal Desafío Actual *</Label>
                        <Select onValueChange={(value) => updateFormData("principalDesafio", value)}>
                          <SelectTrigger className="medical-input">
                            <SelectValue placeholder="¿Cuál es tu mayor reto?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pocos-pacientes">Conseguir más pacientes nuevos</SelectItem>
                            <SelectItem value="pacientes-no-calificados">
                              Pacientes que no están listos para pagar
                            </SelectItem>
                            <SelectItem value="tiempo-consultas">
                              Perder tiempo en consultas que no se convierten
                            </SelectItem>
                            <SelectItem value="marketing-caro">Marketing muy costoso y poco efectivo</SelectItem>
                            <SelectItem value="competencia">Mucha competencia en mi área</SelectItem>
                            <SelectItem value="otro">Otro desafío</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Finalización */}
                  {currentStep === 4 && (
                    <div className="space-y-4">
                      <div className="text-center mb-6">
                        <h3 className="text-xl font-semibold mb-2">Últimos Detalles</h3>
                        <p className="text-muted-foreground">Casi terminamos, solo algunos detalles finales</p>
                      </div>

                      <div>
                        <Label htmlFor="comentarios">Comentarios Adicionales</Label>
                        <Textarea
                          id="comentarios"
                          value={formData.comentarios}
                          onChange={(e) => updateFormData("comentarios", e.target.value)}
                          placeholder="¿Hay algo específico que te gustaría saber sobre nuestro sistema? (Opcional)"
                          className="medical-input min-h-[100px]"
                        />
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="interesEnDemo"
                          checked={formData.interesEnDemo}
                          onCheckedChange={(checked) => updateFormData("interesEnDemo", checked as boolean)}
                        />
                        <Label htmlFor="interesEnDemo" className="text-sm">
                          Sí, quiero agendar una demo personalizada en los próximos 7 días
                        </Label>
                      </div>

                      <div className="roi-highlight">
                        <h4 className="font-semibold text-primary mb-2">🎯 Lo que obtendrás en tu demo:</h4>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                          <li>✅ Análisis personalizado de tu clínica</li>
                          <li>✅ Proyección de ROI específica para tu caso</li>
                          <li>✅ Demo en vivo del sistema completo</li>
                          <li>✅ Estrategia de implementación paso a paso</li>
                          <li>✅ Precio especial por ser early adopter</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-6">
                    <Button
                      variant="outline"
                      onClick={prevStep}
                      disabled={currentStep === 1}
                      className="flex items-center gap-2 bg-transparent"
                    >
                      ← Anterior
                    </Button>

                    {currentStep < totalSteps ? (
                      <Button
                        onClick={nextStep}
                        className="growth-button flex items-center gap-2"
                        disabled={
                          (currentStep === 1 &&
                            (!formData.nombre || !formData.apellido || !formData.email || !formData.telefono)) ||
                          (currentStep === 2 &&
                            (!formData.nombreClinica ||
                              !formData.direccion ||
                              !formData.ciudad ||
                              !formData.pais ||
                              !formData.tiempoEnPractica ||
                              !formData.numeroEmpleados)) ||
                          (currentStep === 3 &&
                            (!formData.pacientesMensuales ||
                              !formData.presupuestoMarketing ||
                              !formData.principalDesafio))
                        }
                      >
                        Siguiente →
                      </Button>
                    ) : (
                      <Button onClick={handleSubmit} className="growth-button flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Solicitar Demo Gratuita
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Trust Indicators */}
              <Card className="lead-card">
                <CardHeader>
                  <CardTitle className="text-lg">¿Por Qué Elegir Nuestro Sistema?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm">Resultados Comprobados</h4>
                      <p className="text-xs text-muted-foreground">500+ clínicas ya generan leads automáticamente</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm">ROI Garantizado</h4>
                      <p className="text-xs text-muted-foreground">Recupera tu inversión en menos de 30 días</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-sm">Implementación Rápida</h4>
                      <p className="text-xs text-muted-foreground">Tu sistema estará listo en 24 horas</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Testimonial */}
              <Card className="lead-card">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-sm italic mb-3">
                    "En 3 meses aumenté mis pacientes nuevos en un 65%. El sistema se paga solo con solo 2 tratamientos
                    adicionales al mes."
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                      DM
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Dr. María González</p>
                      <p className="text-xs text-muted-foreground">Clínica Dental Sonrisa, México</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="lead-card">
                <CardHeader>
                  <CardTitle className="text-lg">¿Necesitas Ayuda?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary" />
                    <span className="text-sm">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-primary" />
                    <span className="text-sm">ventas@dentalai.com</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Nuestro equipo está disponible de Lunes a Viernes, 9AM - 6PM
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
