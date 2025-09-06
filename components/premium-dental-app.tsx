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

export function PremiumDentalApp() {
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
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl">👤</span>
              </div>
              <h2 className="text-3xl font-bold text-emerald-800">Información Personal</h2>
              <p className="text-emerald-600 text-lg">Cuéntanos sobre ti para personalizar tu consulta</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="nombre" className="text-emerald-700 font-semibold text-base">
                  Nombre *
                </Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => handleInputChange("nombre", e.target.value)}
                  className="border-2 border-emerald-200 focus:border-emerald-500 h-12 text-base rounded-xl transition-all duration-200"
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="apellido" className="text-emerald-700 font-semibold text-base">
                  Apellido *
                </Label>
                <Input
                  id="apellido"
                  value={formData.apellido}
                  onChange={(e) => handleInputChange("apellido", e.target.value)}
                  className="border-2 border-emerald-200 focus:border-emerald-500 h-12 text-base rounded-xl transition-all duration-200"
                  placeholder="Tu apellido"
                  required
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="telefono" className="text-emerald-700 font-semibold text-base">
                  Teléfono *
                </Label>
                <Input
                  id="telefono"
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => handleInputChange("telefono", e.target.value)}
                  className="border-2 border-emerald-200 focus:border-emerald-500 h-12 text-base rounded-xl transition-all duration-200 max-w-xs"
                  placeholder="999 999 999"
                  required
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="email" className="text-emerald-700 font-semibold text-base">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="border-2 border-emerald-200 focus:border-emerald-500 h-12 text-base rounded-xl transition-all duration-200"
                  placeholder="tu@email.com"
                />
              </div>

              <div className="space-y-3 lg:col-span-2">
                <Label htmlFor="edad" className="text-emerald-700 font-semibold text-base">
                  Edad *
                </Label>
                <Input
                  id="edad"
                  type="number"
                  value={formData.edad}
                  onChange={(e) => handleInputChange("edad", e.target.value)}
                  className="border-2 border-emerald-200 focus:border-emerald-500 h-12 text-base rounded-xl transition-all duration-200 max-w-xs"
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
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl">🩺</span>
              </div>
              <h2 className="text-3xl font-bold text-emerald-800">Motivo de Consulta</h2>
              <p className="text-emerald-600 text-lg">Ayúdanos a entender tu situación dental actual</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="motivoConsulta" className="text-emerald-700 font-semibold text-base">
                  ¿Cuál es el motivo principal de tu consulta? *
                </Label>
                <Textarea
                  id="motivoConsulta"
                  value={formData.motivoConsulta}
                  onChange={(e) => handleInputChange("motivoConsulta", e.target.value)}
                  className="border-2 border-emerald-200 focus:border-emerald-500 min-h-[120px] text-base rounded-xl transition-all duration-200"
                  placeholder="Describe tu problema dental o motivo de consulta..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="dolorActual" className="text-emerald-700 font-semibold text-base">
                    ¿Tienes dolor dental actualmente?
                  </Label>
                  <select
                    id="dolorActual"
                    value={formData.dolorActual}
                    onChange={(e) => handleInputChange("dolorActual", e.target.value)}
                    className="w-full p-4 border-2 border-emerald-200 rounded-xl focus:border-emerald-500 focus:outline-none text-base transition-all duration-200"
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="No tengo dolor">No tengo dolor</option>
                    <option value="Dolor leve ocasional">Dolor leve ocasional</option>
                    <option value="Dolor moderado">Dolor moderado</option>
                    <option value="Dolor intenso">Dolor intenso</option>
                    <option value="Dolor severo constante">Dolor severo constante</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="ultimaVisita" className="text-emerald-700 font-semibold text-base">
                    ¿Cuándo fue tu última visita al dentista?
                  </Label>
                  <select
                    id="ultimaVisita"
                    value={formData.ultimaVisita}
                    onChange={(e) => handleInputChange("ultimaVisita", e.target.value)}
                    className="w-full p-4 border-2 border-emerald-200 rounded-xl focus:border-emerald-500 focus:outline-none text-base transition-all duration-200"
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

              <div className="space-y-3">
                <Label htmlFor="tratamientoPrevio" className="text-emerald-700 font-semibold text-base">
                  ¿Has recibido algún tratamiento dental recientemente?
                </Label>
                <Textarea
                  id="tratamientoPrevio"
                  value={formData.tratamientoPrevio}
                  onChange={(e) => handleInputChange("tratamientoPrevio", e.target.value)}
                  className="border-2 border-emerald-200 focus:border-emerald-500 text-base rounded-xl transition-all duration-200"
                  placeholder="Describe cualquier tratamiento dental reciente..."
                />
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl">💼</span>
              </div>
              <h2 className="text-3xl font-bold text-emerald-800">Servicios de Interés</h2>
              <p className="text-emerald-600 text-lg">Selecciona los tratamientos que te interesan</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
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
                  className={`p-5 border-2 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                    formData.serviciosInteres.includes(servicio.name)
                      ? "border-emerald-500 bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-800 shadow-lg"
                      : "border-emerald-200 hover:border-emerald-300 text-emerald-700 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">{servicio.icon}</div>
                    <div className="flex-1">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mb-2 ${
                          formData.serviciosInteres.includes(servicio.name)
                            ? "border-emerald-500 bg-emerald-500"
                            : "border-emerald-300"
                        }`}
                      >
                        {formData.serviciosInteres.includes(servicio.name) && (
                          <span className="text-white text-xs">✓</span>
                        )}
                      </div>
                      <span className="font-semibold text-sm leading-tight">{servicio.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl border-2 border-emerald-200">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">💰</div>
                <div>
                  <h3 className="font-bold text-emerald-800 text-xl mb-2">Precios Accesibles</h3>
                  <p className="text-emerald-700">
                    Nuestros tratamientos comienzan desde <strong className="text-2xl">S/. 99 soles</strong>. Durante tu
                    consulta gratuita, te daremos un presupuesto personalizado sin compromiso.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl">📋</span>
              </div>
              <h2 className="text-3xl font-bold text-emerald-800">Detalles Finales</h2>
              <p className="text-emerald-600 text-lg">Últimos detalles para tu consulta gratuita</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="presupuesto" className="text-emerald-700 font-semibold text-base">
                  ¿Cuál es tu presupuesto aproximado? *
                </Label>
                <select
                  id="presupuesto"
                  value={formData.presupuesto}
                  onChange={(e) => handleInputChange("presupuesto", e.target.value)}
                  className="w-full p-4 border-2 border-emerald-200 rounded-xl focus:border-emerald-500 focus:outline-none text-base transition-all duration-200"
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

              <div className="space-y-3">
                <Label htmlFor="urgencia" className="text-emerald-700 font-semibold text-base">
                  ¿Qué tan urgente es tu consulta? *
                </Label>
                <select
                  id="urgencia"
                  value={formData.urgencia}
                  onChange={(e) => handleInputChange("urgencia", e.target.value)}
                  className="w-full p-4 border-2 border-emerald-200 rounded-xl focus:border-emerald-500 focus:outline-none text-base transition-all duration-200"
                  required
                >
                  <option value="">Selecciona una opción</option>
                  <option value="No es urgente">No es urgente</option>
                  <option value="Moderadamente urgente">Moderadamente urgente</option>
                  <option value="Urgente">Urgente</option>
                  <option value="Muy urgente">Muy urgente</option>
                </select>
              </div>

              <div className="space-y-3 lg:col-span-2">
                <Label htmlFor="horarioPreferido" className="text-emerald-700 font-semibold text-base">
                  ¿Cuál es tu horario preferido?
                </Label>
                <select
                  id="horarioPreferido"
                  value={formData.horarioPreferido}
                  onChange={(e) => handleInputChange("horarioPreferido", e.target.value)}
                  className="w-full p-4 border-2 border-emerald-200 rounded-xl focus:border-emerald-500 focus:outline-none text-base transition-all duration-200"
                >
                  <option value="">Selecciona una opción</option>
                  <option value="Mañanas (8:00 - 12:00)">Mañanas (8:00 - 12:00)</option>
                  <option value="Tardes (12:00 - 18:00)">Tardes (12:00 - 18:00)</option>
                  <option value="Noches (18:00 - 20:00)">Noches (18:00 - 20:00)</option>
                  <option value="Fines de semana">Fines de semana</option>
                  <option value="Cualquier horario">Cualquier horario</option>
                </select>
              </div>

              <div className="space-y-3 lg:col-span-2">
                <Label htmlFor="comentarios" className="text-emerald-700 font-semibold text-base">
                  Comentarios adicionales
                </Label>
                <Textarea
                  id="comentarios"
                  value={formData.comentarios}
                  onChange={(e) => handleInputChange("comentarios", e.target.value)}
                  className="border-2 border-emerald-200 focus:border-emerald-500 text-base rounded-xl transition-all duration-200"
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
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header - Fixed contrast issues with solid backgrounds */}
      <div className="bg-white shadow-lg border-b border-emerald-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-emerald-700 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white text-3xl">🦷</span>
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-emerald-800">Consulta Dental Gratuita</h1>
                <p className="text-emerald-600 text-sm lg:text-base">Agenda tu cita sin costo</p>
              </div>
            </div>
            <div className="hidden sm:block">
              <Badge className="bg-emerald-700 text-white px-4 py-2 text-sm font-medium">✨ Gratis</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar - Enhanced with better mobile responsiveness */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-base font-semibold text-emerald-700">
              Paso {currentStep} de {totalSteps}
            </span>
            <span className="text-sm text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              {Math.round((currentStep / totalSteps) * 100)}% completado
            </span>
          </div>
          <div className="w-full bg-emerald-100 rounded-full h-3 shadow-inner">
            <div
              className="bg-gradient-to-r from-emerald-500 to-teal-600 h-3 rounded-full transition-all duration-500 ease-out shadow-sm"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card - Enhanced with better shadows and spacing */}
        <Card className="border-2 border-emerald-200 shadow-2xl rounded-3xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b-2 border-emerald-100 p-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {currentStep}
              </div>
              <div>
                <CardTitle className="text-emerald-800 text-xl lg:text-2xl">
                  {currentStep === 1 && "Información Personal"}
                  {currentStep === 2 && "Motivo de Consulta"}
                  {currentStep === 3 && "Servicios de Interés"}
                  {currentStep === 4 && "Detalles Finales"}
                </CardTitle>
                <CardDescription className="text-emerald-600 text-base">
                  Completa la información para tu consulta gratuita
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-8 lg:p-12">
            <form onSubmit={handleSubmit}>
              {renderStep()}

              {/* Navigation Buttons - Enhanced with better styling and validation */}
              <div className="flex flex-col sm:flex-row justify-between items-center mt-12 pt-8 border-t-2 border-emerald-100 space-y-4 sm:space-y-0">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="w-full sm:w-auto border-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50 bg-transparent px-8 py-3 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50"
                >
                  ← Anterior
                </Button>

                {currentStep < totalSteps ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    disabled={!isStepValid()}
                    className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Siguiente →
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition-all duration-200 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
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

        {/* Clinic Information - Enhanced with better mobile layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Location Card */}
          <Card className="border-2 border-emerald-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="text-emerald-800 flex items-center space-x-3 text-xl">
                <span className="text-2xl">📍</span>
                <span>Nuestra Ubicación</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-emerald-700 font-medium text-lg leading-relaxed">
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
                  className="inline-flex items-center space-x-3 text-emerald-600 hover:text-emerald-800 font-semibold bg-emerald-50 hover:bg-emerald-100 px-4 py-3 rounded-xl transition-all duration-200"
                >
                  <span className="text-xl">🗺️</span>
                  <span>Ver en Google Maps</span>
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Pricing Card */}
          <Card className="border-2 border-emerald-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-4">
              <CardTitle className="text-emerald-800 flex items-center space-x-3 text-xl">
                <span className="text-2xl">💰</span>
                <span>Precios Accesibles</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl">
                  <div className="text-4xl font-bold text-emerald-600 mb-2">S/. 99</div>
                  <div className="text-emerald-700 font-medium">Tratamientos desde</div>
                </div>
                <div className="text-emerald-600 space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-green-500">✓</span>
                    <span>Consulta inicial gratuita</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-500">✓</span>
                    <span>Presupuesto sin compromiso</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-green-500">✓</span>
                    <span>Facilidades de pago</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dental Office Images - Enhanced with better responsive grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="relative h-64 lg:h-72 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
            <img
              src="/dental-office-reception.jpg"
              alt="Recepción del consultorio dental"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-white font-semibold text-lg">Recepción Moderna</p>
            </div>
          </div>

          <div className="relative h-64 lg:h-72 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
            <img
              src="/professional-dental-treatment-room-with-modern-equ.jpg"
              alt="Sala de tratamiento dental"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-white font-semibold text-lg">Equipos de Última Generación</p>
            </div>
          </div>

          <div className="relative h-64 lg:h-72 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group md:col-span-2 lg:col-span-1">
            <img
              src="/professional-dentist-in-white-coat-smiling-in-dent.jpg"
              alt="Dentista profesional"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-white font-semibold text-lg">Profesionales Certificados</p>
            </div>
          </div>
        </div>

        {/* Trust Indicators - Enhanced with better mobile layout and animations */}
        <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-3xl border-2 border-emerald-200 p-8 shadow-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-3 group hover:scale-105 transition-transform duration-200">
              <div className="text-4xl group-hover:animate-bounce">🏆</div>
              <div className="text-emerald-800 font-bold text-2xl">+10 Años</div>
              <div className="text-emerald-600 font-medium">de Experiencia</div>
            </div>
            <div className="space-y-3 group hover:scale-105 transition-transform duration-200">
              <div className="text-4xl group-hover:animate-bounce">😊</div>
              <div className="text-emerald-800 font-bold text-2xl">+5000</div>
              <div className="text-emerald-600 font-medium">Pacientes Satisfechos</div>
            </div>
            <div className="space-y-3 group hover:scale-105 transition-transform duration-200">
              <div className="text-4xl group-hover:animate-bounce">🔬</div>
              <div className="text-emerald-800 font-bold text-xl">Tecnología</div>
              <div className="text-emerald-600 font-medium">de Vanguardia</div>
            </div>
            <div className="space-y-3 group hover:scale-105 transition-transform duration-200">
              <div className="text-4xl group-hover:animate-bounce">💯</div>
              <div className="text-emerald-800 font-bold text-xl">Garantía</div>
              <div className="text-emerald-600 font-medium">en Tratamientos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
