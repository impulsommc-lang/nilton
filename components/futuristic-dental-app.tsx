"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface FormData {
  nombre: string
  apellido: string
  telefono: string
  email: string
  edad: string
  motivoConsulta: string
  dolorActual: string
  ultimaVisita: string
  tratamientoPrevio: string
  serviciosInteres: string[]
  presupuesto: string
  urgencia: string
  horarioPreferido: string
  comentarios: string
}

export function FuturisticDentalApp() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    apellido: "",
    telefono: "",
    email: "",
    edad: "",
    motivoConsulta: "",
    dolorActual: "",
    ultimaVisita: "",
    tratamientoPrevio: "",
    serviciosInteres: [],
    presupuesto: "",
    urgencia: "",
    horarioPreferido: "",
    comentarios: "",
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const totalSteps = 4

  const handleInputChange = (field: keyof FormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      serviciosInteres: prev.serviciosInteres.includes(service)
        ? prev.serviciosInteres.filter((s) => s !== service)
        : [...prev.serviciosInteres, service],
    }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Format WhatsApp message
    const message = `🦷 *CONSULTA DENTAL GRATUITA - SOLICITUD*

👤 *INFORMACIÓN PERSONAL*
• Nombre: ${formData.nombre} ${formData.apellido}
• Teléfono: ${formData.telefono}
• Email: ${formData.email}
• Edad: ${formData.edad} años

🩺 *MOTIVO DE CONSULTA*
• Motivo principal: ${formData.motivoConsulta}
• Dolor actual: ${formData.dolorActual}
• Última visita al dentista: ${formData.ultimaVisita}
• Tratamiento previo: ${formData.tratamientoPrevio}

💼 *SERVICIOS DE INTERÉS*
${formData.serviciosInteres.map((servicio) => `• ${servicio}`).join("\n")}

💰 *PRESUPUESTO Y URGENCIA*
• Presupuesto estimado: ${formData.presupuesto}
• Urgencia: ${formData.urgencia}
• Horario preferido: ${formData.horarioPreferido}

📝 *COMENTARIOS ADICIONALES*
${formData.comentarios || "Ninguno"}

---
📍 *CONSULTORIO DENTAL PREMIUM*
Jr. Los Sauces 3761, San Martín de Porres, Lima, Perú
💰 Tratamientos desde S/. 99 soles
🎯 Consulta gratuita confirmada`

    const whatsappUrl = `https://wa.me/51959587531?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")

    setIsSubmitting(false)
    alert("¡Consulta enviada! Te contactaremos pronto para confirmar tu cita gratuita.")
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.nombre && formData.apellido && formData.telefono && formData.edad
      case 2:
        return formData.motivoConsulta
      case 3:
        return formData.serviciosInteres.length > 0
      case 4:
        return formData.presupuesto && formData.urgencia
      default:
        return false
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8 floating-element">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 glass-morphism neon-border rounded-3xl flex items-center justify-center mx-auto mb-6 floating-element">
                <span className="text-4xl">👤</span>
              </div>
              <h2 className="text-4xl font-bold holographic-text mb-4">Información Personal</h2>
              <p className="text-muted-foreground text-xl">Cuéntanos sobre ti para personalizar tu consulta</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <Label htmlFor="nombre" className="text-foreground font-semibold text-lg">
                  Nombre *
                </Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => handleInputChange("nombre", e.target.value)}
                  className="input-cyber h-14 text-lg rounded-2xl"
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="apellido" className="text-foreground font-semibold text-lg">
                  Apellido *
                </Label>
                <Input
                  id="apellido"
                  value={formData.apellido}
                  onChange={(e) => handleInputChange("apellido", e.target.value)}
                  className="input-cyber h-14 text-lg rounded-2xl"
                  placeholder="Tu apellido"
                  required
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="telefono" className="text-foreground font-semibold text-lg">
                  Teléfono *
                </Label>
                <Input
                  id="telefono"
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => handleInputChange("telefono", e.target.value)}
                  className="input-cyber h-14 text-lg rounded-2xl"
                  placeholder="999 999 999"
                  required
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="email" className="text-foreground font-semibold text-lg">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="input-cyber h-14 text-lg rounded-2xl"
                  placeholder="tu@email.com"
                />
              </div>

              <div className="space-y-4 lg:col-span-2">
                <Label htmlFor="edad" className="text-foreground font-semibold text-lg">
                  Edad *
                </Label>
                <Input
                  id="edad"
                  type="number"
                  value={formData.edad}
                  onChange={(e) => handleInputChange("edad", e.target.value)}
                  className="input-cyber h-14 text-lg rounded-2xl max-w-xs"
                  placeholder="25"
                  min="1"
                  max="120"
                  required
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-8 floating-element">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 glass-morphism neon-border rounded-3xl flex items-center justify-center mx-auto mb-6 floating-element">
                <span className="text-4xl">🩺</span>
              </div>
              <h2 className="text-4xl font-bold holographic-text mb-4">Motivo de Consulta</h2>
              <p className="text-muted-foreground text-xl">Ayúdanos a entender tu situación dental actual</p>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <Label htmlFor="motivoConsulta" className="text-foreground font-semibold text-lg">
                  ¿Cuál es el motivo principal de tu consulta? *
                </Label>
                <Textarea
                  id="motivoConsulta"
                  value={formData.motivoConsulta}
                  onChange={(e) => handleInputChange("motivoConsulta", e.target.value)}
                  className="input-cyber min-h-[140px] text-lg rounded-2xl"
                  placeholder="Describe tu problema dental o motivo de consulta..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <Label htmlFor="dolorActual" className="text-foreground font-semibold text-lg">
                    ¿Tienes dolor dental actualmente?
                  </Label>
                  <select
                    id="dolorActual"
                    value={formData.dolorActual}
                    onChange={(e) => handleInputChange("dolorActual", e.target.value)}
                    className="w-full p-4 input-cyber rounded-2xl text-lg"
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="No tengo dolor">No tengo dolor</option>
                    <option value="Dolor leve ocasional">Dolor leve ocasional</option>
                    <option value="Dolor moderado">Dolor moderado</option>
                    <option value="Dolor intenso">Dolor intenso</option>
                    <option value="Dolor severo constante">Dolor severo constante</option>
                  </select>
                </div>

                <div className="space-y-4">
                  <Label htmlFor="ultimaVisita" className="text-foreground font-semibold text-lg">
                    ¿Cuándo fue tu última visita al dentista?
                  </Label>
                  <select
                    id="ultimaVisita"
                    value={formData.ultimaVisita}
                    onChange={(e) => handleInputChange("ultimaVisita", e.target.value)}
                    className="w-full p-4 input-cyber rounded-2xl text-lg"
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="Hace menos de 6 meses">Hace menos de 6 meses</option>
                    <option value="Hace 6 meses a 1 año">Hace 6 meses a 1 año</option>
                    <option value="Hace 1 a 2 años">Hace 1 a 2 años</option>
                    <option value="Hace más de 2 años">Hace más de 2 años</option>
                    <option value="Nunca he ido al dentista">Nunca he ido al dentista</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <Label htmlFor="tratamientoPrevio" className="text-foreground font-semibold text-lg">
                  ¿Has recibido algún tratamiento dental recientemente?
                </Label>
                <Textarea
                  id="tratamientoPrevio"
                  value={formData.tratamientoPrevio}
                  onChange={(e) => handleInputChange("tratamientoPrevio", e.target.value)}
                  className="input-cyber text-lg rounded-2xl"
                  placeholder="Describe cualquier tratamiento dental reciente..."
                />
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-8 floating-element">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 glass-morphism neon-border rounded-3xl flex items-center justify-center mx-auto mb-6 floating-element">
                <span className="text-4xl">💼</span>
              </div>
              <h2 className="text-4xl font-bold holographic-text mb-4">Servicios de Interés</h2>
              <p className="text-muted-foreground text-xl">Selecciona los tratamientos que te interesan</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[
                { name: "Limpieza dental profesional", icon: "🦷" },
                { name: "Blanqueamiento dental", icon: "✨" },
                { name: "Ortodoncia (brackets)", icon: "🔧" },
                { name: "Implantes dentales", icon: "🔩" },
                { name: "Coronas y puentes", icon: "👑" },
                { name: "Endodoncia (tratamiento de conducto)", icon: "🩹" },
                { name: "Extracción de muelas del juicio", icon: "🦷" },
                { name: "Carillas dentales", icon: "💎" },
                { name: "Prótesis dentales", icon: "🦷" },
                { name: "Tratamiento de encías", icon: "💊" },
                { name: "Odontología estética", icon: "✨" },
                { name: "Consulta de emergencia", icon: "🚨" },
              ].map((servicio) => (
                <div
                  key={servicio.name}
                  onClick={() => handleServiceToggle(servicio.name)}
                  className={`service-card-cyber p-6 rounded-3xl cursor-pointer scan-line ${
                    formData.serviciosInteres.includes(servicio.name) ? "selected" : ""
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{servicio.icon}</div>
                    <div className="flex-1">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mb-3 ${
                          formData.serviciosInteres.includes(servicio.name)
                            ? "border-primary bg-primary"
                            : "border-muted-foreground"
                        }`}
                      >
                        {formData.serviciosInteres.includes(servicio.name) && (
                          <span className="text-primary-foreground text-sm">✓</span>
                        )}
                      </div>
                      <span className="font-semibold text-base leading-tight text-foreground">{servicio.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-morphism p-8 rounded-3xl neon-border">
              <div className="flex items-center space-x-6">
                <div className="text-5xl">💰</div>
                <div>
                  <h3 className="font-bold text-foreground text-2xl mb-3 holographic-text">Precios Accesibles</h3>
                  <p className="text-muted-foreground text-lg">
                    Nuestros tratamientos comienzan desde{" "}
                    <strong className="text-3xl text-secondary">S/. 99 soles</strong>. Durante tu consulta gratuita, te
                    daremos un presupuesto personalizado sin compromiso.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-8 floating-element">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 glass-morphism neon-border rounded-3xl flex items-center justify-center mx-auto mb-6 floating-element">
                <span className="text-4xl">📋</span>
              </div>
              <h2 className="text-4xl font-bold holographic-text mb-4">Detalles Finales</h2>
              <p className="text-muted-foreground text-xl">Últimos detalles para tu consulta gratuita</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <Label htmlFor="presupuesto" className="text-foreground font-semibold text-lg">
                  ¿Cuál es tu presupuesto aproximado? *
                </Label>
                <select
                  id="presupuesto"
                  value={formData.presupuesto}
                  onChange={(e) => handleInputChange("presupuesto", e.target.value)}
                  className="w-full p-4 input-cyber rounded-2xl text-lg"
                  required
                >
                  <option value="">Selecciona un rango</option>
                  <option value="S/. 100 - 300">S/. 100 - 300</option>
                  <option value="S/. 300 - 500">S/. 300 - 500</option>
                  <option value="S/. 500 - 1000">S/. 500 - 1000</option>
                  <option value="S/. 1000 - 2000">S/. 1000 - 2000</option>
                  <option value="Más de S/. 2000">Más de S/. 2000</option>
                  <option value="Prefiero no especificar">Prefiero no especificar</option>
                </select>
              </div>

              <div className="space-y-4">
                <Label htmlFor="urgencia" className="text-foreground font-semibold text-lg">
                  ¿Qué tan urgente es tu consulta? *
                </Label>
                <select
                  id="urgencia"
                  value={formData.urgencia}
                  onChange={(e) => handleInputChange("urgencia", e.target.value)}
                  className="w-full p-4 input-cyber rounded-2xl text-lg"
                  required
                >
                  <option value="">Selecciona una opción</option>
                  <option value="No es urgente">No es urgente</option>
                  <option value="Moderadamente urgente">Moderadamente urgente</option>
                  <option value="Urgente">Urgente</option>
                  <option value="Muy urgente">Muy urgente</option>
                </select>
              </div>

              <div className="space-y-4 lg:col-span-2">
                <Label htmlFor="horarioPreferido" className="text-foreground font-semibold text-lg">
                  ¿Cuál es tu horario preferido?
                </Label>
                <select
                  id="horarioPreferido"
                  value={formData.horarioPreferido}
                  onChange={(e) => handleInputChange("horarioPreferido", e.target.value)}
                  className="w-full p-4 input-cyber rounded-2xl text-lg"
                >
                  <option value="">Selecciona una opción</option>
                  <option value="Mañanas (8:00 - 12:00)">Mañanas (8:00 - 12:00)</option>
                  <option value="Tardes (12:00 - 18:00)">Tardes (12:00 - 18:00)</option>
                  <option value="Noches (18:00 - 20:00)">Noches (18:00 - 20:00)</option>
                  <option value="Fines de semana">Fines de semana</option>
                  <option value="Cualquier horario">Cualquier horario</option>
                </select>
              </div>

              <div className="space-y-4 lg:col-span-2">
                <Label htmlFor="comentarios" className="text-foreground font-semibold text-lg">
                  Comentarios adicionales
                </Label>
                <Textarea
                  id="comentarios"
                  value={formData.comentarios}
                  onChange={(e) => handleInputChange("comentarios", e.target.value)}
                  className="input-cyber text-lg rounded-2xl"
                  placeholder="¿Hay algo más que quieras que sepamos?"
                />
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen futuristic-bg data-grid">
      <div className="glass-morphism sticky top-0 z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 glass-morphism neon-border rounded-3xl flex items-center justify-center shadow-2xl floating-element">
                <span className="text-4xl">🦷</span>
              </div>
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold holographic-text">Consulta Dental Gratuita</h1>
                <p className="text-muted-foreground text-lg lg:text-xl">Agenda tu cita sin costo</p>
              </div>
            </div>
            <div className="hidden sm:block">
              <Badge className="bg-secondary text-secondary-foreground px-6 py-3 text-lg font-bold rounded-2xl neon-border">
                ✨ Gratis
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xl font-bold text-foreground">
              Paso {currentStep} de {totalSteps}
            </span>
            <span className="text-lg text-muted-foreground glass-morphism px-4 py-2 rounded-2xl">
              {Math.round((currentStep / totalSteps) * 100)}% completado
            </span>
          </div>
          <div className="w-full glass-morphism rounded-full h-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-primary to-secondary h-4 rounded-full transition-all duration-1000 ease-out progress-glow"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <Card className="glass-morphism neon-border rounded-3xl overflow-hidden shadow-2xl">
          <CardHeader className="glass-morphism border-b border-border p-10">
            <div className="flex items-center space-x-6">
              <div className="w-14 h-14 glass-morphism neon-border rounded-3xl flex items-center justify-center text-foreground font-bold text-2xl shadow-2xl floating-element">
                {currentStep}
              </div>
              <div>
                <CardTitle className="text-foreground text-2xl lg:text-3xl holographic-text">
                  {currentStep === 1 && "Información Personal"}
                  {currentStep === 2 && "Motivo de Consulta"}
                  {currentStep === 3 && "Servicios de Interés"}
                  {currentStep === 4 && "Detalles Finales"}
                </CardTitle>
                <CardDescription className="text-muted-foreground text-lg">
                  Completa la información para tu consulta gratuita
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-10 lg:p-16">
            <form onSubmit={handleSubmit}>
              {renderStep()}

              <div className="flex flex-col sm:flex-row justify-between items-center mt-16 pt-10 border-t border-border space-y-6 sm:space-y-0">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="w-full sm:w-auto glass-morphism border-border text-foreground hover:bg-muted px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-300 disabled:opacity-50 bg-transparent"
                >
                  ← Anterior
                </Button>

                {currentStep < totalSteps ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    disabled={!isStepValid()}
                    className="w-full sm:w-auto cyber-button text-primary-foreground font-bold px-10 py-4 rounded-2xl shadow-2xl text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Siguiente →
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={!isStepValid() || isSubmitting}
                    className="w-full sm:w-auto cyber-button text-primary-foreground font-bold px-10 py-4 rounded-2xl shadow-2xl text-lg disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-3">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Enviando...</span>
                      </span>
                    ) : (
                      "Solicitar Consulta Gratuita 🦷"
                    )}
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Card className="glass-morphism neon-border rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 trust-indicator">
            <CardHeader className="pb-6">
              <CardTitle className="text-foreground flex items-center space-x-4 text-2xl holographic-text">
                <span className="text-3xl">📍</span>
                <span>Nuestra Ubicación</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <p className="text-muted-foreground font-medium text-xl leading-relaxed">
                  Jr. Los Sauces 3761
                  <br />
                  San Martín de Porres
                  <br />
                  Lima, Perú
                </p>
                <a
                  href="https://maps.google.com/?q=Jr.+Los+Sauces+3761,+San+Martín+de+Porres,+Lima,+Perú"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-4 text-secondary hover:text-secondary/80 font-bold glass-morphism hover:bg-muted px-6 py-4 rounded-2xl transition-all duration-300 text-lg"
                >
                  <span className="text-2xl">🗺️</span>
                  <span>Ver en Google Maps</span>
                </a>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-morphism neon-border rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 trust-indicator">
            <CardHeader className="pb-6">
              <CardTitle className="text-foreground flex items-center space-x-4 text-2xl holographic-text">
                <span className="text-3xl">💰</span>
                <span>Precios Accesibles</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="text-center glass-morphism p-8 rounded-3xl neon-border">
                  <div className="text-5xl font-bold text-secondary mb-3 holographic-text">S/. 99</div>
                  <div className="text-muted-foreground font-medium text-lg">Tratamientos desde</div>
                </div>
                <div className="text-muted-foreground space-y-3 text-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-secondary text-xl">✓</span>
                    <span>Consulta inicial gratuita</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-secondary text-xl">✓</span>
                    <span>Presupuesto sin compromiso</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-secondary text-xl">✓</span>
                    <span>Facilidades de pago</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden glass-morphism neon-border shadow-2xl hover:shadow-3xl transition-all duration-500 group">
            <img
              src="/dental-office-reception.jpg"
              alt="Recepción del consultorio dental"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="text-white font-bold text-xl holographic-text">Recepción Moderna</p>
            </div>
          </div>

          <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden glass-morphism neon-border shadow-2xl hover:shadow-3xl transition-all duration-500 group">
            <img
              src="/professional-dental-treatment-room-with-modern-equ.jpg"
              alt="Sala de tratamiento dental"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="text-white font-bold text-xl holographic-text">Equipos de Última Generación</p>
            </div>
          </div>

          <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden glass-morphism neon-border shadow-2xl hover:shadow-3xl transition-all duration-500 group md:col-span-2 lg:col-span-1">
            <img
              src="/professional-dentist-in-white-coat-smiling-in-dent.jpg"
              alt="Dentista profesional"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="text-white font-bold text-xl holographic-text">Profesionales Certificados</p>
            </div>
          </div>
        </div>

        <div className="mt-16 glass-morphism neon-border rounded-3xl p-12 shadow-2xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
            <div className="space-y-4 trust-indicator p-6 rounded-3xl floating-element">
              <div className="text-5xl">🏆</div>
              <div className="text-foreground font-bold text-3xl holographic-text">+10 Años</div>
              <div className="text-muted-foreground font-medium text-lg">de Experiencia</div>
            </div>
            <div className="space-y-4 trust-indicator p-6 rounded-3xl floating-element">
              <div className="text-5xl">😊</div>
              <div className="text-foreground font-bold text-3xl holographic-text">+5000</div>
              <div className="text-muted-foreground font-medium text-lg">Pacientes Satisfechos</div>
            </div>
            <div className="space-y-4 trust-indicator p-6 rounded-3xl floating-element">
              <div className="text-5xl">🔬</div>
              <div className="text-foreground font-bold text-2xl holographic-text">Tecnología</div>
              <div className="text-muted-foreground font-medium text-lg">de Vanguardia</div>
            </div>
            <div className="space-y-4 trust-indicator p-6 rounded-3xl floating-element">
              <div className="text-5xl">💯</div>
              <div className="text-foreground font-bold text-2xl holographic-text">Garantía</div>
              <div className="text-muted-foreground font-medium text-lg">en Tratamientos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
