"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Shield, Award, Users, MapPin, CheckCircle, Star, Heart } from "lucide-react"

interface FormData {
  // Información Personal
  nombre: string
  apellido: string
  telefono: string
  email: string
  edad: string

  // Motivo de Consulta
  motivoConsulta: string
  dolorActual: string
  urgencia: string

  // Servicios de Interés
  serviciosInteres: string[]

  // Detalles Finales
  presupuesto: string
  disponibilidad: string
  comentarios: string
}

const serviciosDisponibles = [
  { id: "limpieza", nombre: "Limpieza Dental", precio: "S/. 99", icono: <Shield className="w-6 h-6" /> },
  { id: "blanqueamiento", nombre: "Blanqueamiento", precio: "S/. 299", icono: <Star className="w-6 h-6" /> },
  { id: "ortodoncia", nombre: "Ortodoncia", precio: "S/. 1,200", icono: <Award className="w-6 h-6" /> },
  { id: "implantes", nombre: "Implantes", precio: "S/. 2,500", icono: <Heart className="w-6 h-6" /> },
  { id: "endodoncia", nombre: "Endodoncia", precio: "S/. 450", icono: <CheckCircle className="w-6 h-6" /> },
  { id: "cirugia", nombre: "Cirugía Oral", precio: "S/. 800", icono: <Users className="w-6 h-6" /> },
]

export function UltraModernDentalApp() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    apellido: "",
    telefono: "",
    email: "",
    edad: "",
    motivoConsulta: "",
    dolorActual: "",
    urgencia: "",
    serviciosInteres: [],
    presupuesto: "",
    disponibilidad: "",
    comentarios: "",
  })

  const updateFormData = (field: keyof FormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleServiceToggle = (serviceId: string) => {
    const currentServices = formData.serviciosInteres
    const updatedServices = currentServices.includes(serviceId)
      ? currentServices.filter((id) => id !== serviceId)
      : [...currentServices, serviceId]
    updateFormData("serviciosInteres", updatedServices)
  }

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 1:
        return formData.nombre && formData.apellido && formData.telefono && formData.email && formData.edad
      case 2:
        return formData.motivoConsulta && formData.dolorActual && formData.urgencia
      case 3:
        return formData.serviciosInteres.length > 0
      case 4:
        return formData.presupuesto && formData.disponibilidad
      default:
        return false
    }
  }

  const nextStep = () => {
    if (currentStep < 4 && isStepValid(currentStep)) {
      setCurrentStep((prev) => prev + 1)
      // Smooth scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (currentStep !== 4 || !isStepValid(4)) {
      console.log("[v0] Form submission blocked - not on final step or invalid data")
      return
    }

    const serviciosSeleccionados = formData.serviciosInteres
      .map((id) => serviciosDisponibles.find((s) => s.id === id)?.nombre)
      .join(", ")

    const mensaje = `🦷 *NUEVA CONSULTA DENTAL GRATUITA*

👤 *INFORMACIÓN PERSONAL*
• Nombre: ${formData.nombre} ${formData.apellido}
• Teléfono: ${formData.telefono}
• Email: ${formData.email}
• Edad: ${formData.edad} años

🩺 *MOTIVO DE CONSULTA*
• Motivo: ${formData.motivoConsulta}
• Dolor actual: ${formData.dolorActual}
• Urgencia: ${formData.urgencia}

💎 *SERVICIOS DE INTERÉS*
• ${serviciosSeleccionados}

📋 *DETALLES ADICIONALES*
• Presupuesto: ${formData.presupuesto}
• Disponibilidad: ${formData.disponibilidad}
• Comentarios: ${formData.comentarios || "Ninguno"}

📍 *Consultorio:* Jr. Los Sauces 3761, San Martín de Porres, Lima`

    const whatsappUrl = `https://wa.me/51959587531?text=${encodeURIComponent(mensaje)}`
    window.open(whatsappUrl, "_blank")
  }

  const steps = [
    { number: 1, title: "Información Personal", icon: <Users className="w-5 h-5" /> },
    { number: 2, title: "Motivo de Consulta", icon: <Heart className="w-5 h-5" /> },
    { number: 3, title: "Servicios de Interés", icon: <Star className="w-5 h-5" /> },
    { number: 4, title: "Detalles Finales", icon: <CheckCircle className="w-5 h-5" /> },
  ]

  return (
    <div className="min-h-screen healthcare-gradient relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-emerald-100/30 to-emerald-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-br from-emerald-50/40 to-emerald-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-gradient-to-br from-emerald-200/20 to-emerald-300/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="trust-card border-0 border-b border-border/20 sticky top-0 z-50 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="medical-icon w-14 h-14 rounded-2xl floating-element shadow-lg">
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary bg-gradient-to-r from-primary to-accent bg-clip-text">
                  Consulta Dental Profesional
                </h1>
                <p className="text-muted-foreground text-sm font-medium">Cuidado dental de confianza</p>
              </div>
            </div>
            <div className="confidence-badge px-6 py-3 rounded-full border border-primary/20 bg-primary/5">
              <span className="text-sm font-bold text-primary flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Consulta Gratuita
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-foreground">Paso {currentStep} de 4</span>
            <span className="text-sm font-bold text-primary">{Math.round((currentStep / 4) * 100)}% completado</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden border border-border/50">
            <div
              className="progress-healthcare h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-500 ${
                  step.number === currentStep
                    ? "trust-card border-2 border-primary/40 trust-glow shadow-lg"
                    : step.number < currentStep
                      ? "bg-primary/10 border border-primary/30 shadow-md"
                      : "bg-muted/50 border border-border hover:bg-muted"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    step.number === currentStep
                      ? "medical-icon shadow-md"
                      : step.number < currentStep
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted-foreground/20 text-muted-foreground"
                  }`}
                >
                  {step.number < currentStep ? <CheckCircle className="w-5 h-5" /> : step.icon}
                </div>
                <div className="hidden sm:block">
                  <div
                    className={`font-semibold text-sm ${step.number <= currentStep ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {step.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="trust-card p-10 rounded-3xl shadow-xl">
            {currentStep === 1 && (
              <div className="space-y-8">
                <div className="text-center mb-10">
                  <div className="medical-icon w-20 h-20 rounded-3xl mx-auto mb-6 floating-element shadow-xl">
                    <Users className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-3">Información Personal</h2>
                  <p className="text-muted-foreground text-lg">Cuéntanos sobre ti para personalizar tu consulta</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="nombre" className="text-sm font-semibold text-foreground">
                      Nombre *
                    </Label>
                    <Input
                      id="nombre"
                      placeholder="Tu nombre"
                      value={formData.nombre}
                      onChange={(e) => updateFormData("nombre", e.target.value)}
                      className="medical-input h-14 text-lg"
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="apellido" className="text-sm font-semibold text-foreground">
                      Apellido *
                    </Label>
                    <Input
                      id="apellido"
                      placeholder="Tu apellido"
                      value={formData.apellido}
                      onChange={(e) => updateFormData("apellido", e.target.value)}
                      className="medical-input h-14 text-lg"
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="telefono" className="text-sm font-semibold text-foreground">
                      Teléfono *
                    </Label>
                    <Input
                      id="telefono"
                      placeholder="999 999 999"
                      value={formData.telefono}
                      onChange={(e) => updateFormData("telefono", e.target.value)}
                      className="medical-input h-14 text-lg"
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      className="medical-input h-14 text-lg"
                    />
                  </div>
                  <div className="space-y-3 md:col-span-1">
                    <Label htmlFor="edad" className="text-sm font-semibold text-foreground">
                      Edad *
                    </Label>
                    <Input
                      id="edad"
                      placeholder="25"
                      value={formData.edad}
                      onChange={(e) => updateFormData("edad", e.target.value)}
                      className="medical-input h-14 text-lg"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-8">
                <div className="text-center mb-10">
                  <div className="medical-icon w-20 h-20 rounded-3xl mx-auto mb-6 floating-element shadow-xl">
                    <Heart className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-3">Motivo de Consulta</h2>
                  <p className="text-muted-foreground text-lg">Ayúdanos a entender tu situación dental actual</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-3">
                    <Label htmlFor="motivoConsulta" className="text-sm font-semibold text-foreground">
                      ¿Cuál es el motivo principal de tu consulta? *
                    </Label>
                    <Textarea
                      id="motivoConsulta"
                      placeholder="Describe brevemente por qué necesitas atención dental..."
                      value={formData.motivoConsulta}
                      onChange={(e) => updateFormData("motivoConsulta", e.target.value)}
                      className="medical-input min-h-[120px] resize-none text-lg"
                      required
                    />
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-semibold text-foreground">¿Tienes dolor dental actualmente? *</Label>
                    <RadioGroup
                      value={formData.dolorActual}
                      onValueChange={(value) => updateFormData("dolorActual", value)}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                    >
                      {["No tengo dolor", "Dolor leve", "Dolor intenso"].map((option) => (
                        <Label
                          key={option}
                          htmlFor={`dolor-${option}`}
                          className="flex items-center space-x-4 service-option p-6 rounded-2xl cursor-pointer"
                        >
                          <RadioGroupItem value={option} id={`dolor-${option}`} />
                          <span className="font-semibold text-foreground">{option}</span>
                        </Label>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-semibold text-foreground">
                      ¿Qué tan urgente consideras tu caso? *
                    </Label>
                    <RadioGroup
                      value={formData.urgencia}
                      onValueChange={(value) => updateFormData("urgencia", value)}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                    >
                      {["No es urgente", "Moderadamente urgente", "Muy urgente"].map((option) => (
                        <Label
                          key={option}
                          htmlFor={`urgencia-${option}`}
                          className="flex items-center space-x-4 service-option p-6 rounded-2xl cursor-pointer"
                        >
                          <RadioGroupItem value={option} id={`urgencia-${option}`} />
                          <span className="font-semibold text-foreground">{option}</span>
                        </Label>
                      ))}
                    </RadioGroup>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-8">
                <div className="text-center mb-10">
                  <div className="medical-icon w-20 h-20 rounded-3xl mx-auto mb-6 floating-element shadow-xl">
                    <Star className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-3">Servicios de Interés</h2>
                  <p className="text-muted-foreground text-lg">Selecciona los tratamientos que te interesan</p>
                </div>

                <div className="confidence-badge p-6 rounded-2xl border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="medical-icon w-12 h-12 rounded-xl shadow-md">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-primary">Planes de Pago Disponibles</h3>
                  </div>
                  <div className="text-center space-y-2">
                    <p className="text-foreground font-semibold text-lg">
                      Ofrecemos facilidades de pago para todos nuestros tratamientos
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        Cuotas sin intereses
                      </span>
                      <span className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        Planes personalizados
                      </span>
                      <span className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        Consulta gratuita
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                  {serviciosDisponibles.map((servicio) => (
                    <Label
                      key={servicio.id}
                      htmlFor={`servicio-${servicio.id}`}
                      className={`service-option p-6 sm:p-8 rounded-2xl cursor-pointer transition-all duration-500 min-h-[140px] sm:min-h-[160px] flex flex-col justify-between hover:scale-[1.02] active:scale-[0.98] ${
                        formData.serviciosInteres.includes(servicio.id) ? "selected ring-2 ring-primary/50" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Checkbox
                            id={`servicio-${servicio.id}`}
                            checked={formData.serviciosInteres.includes(servicio.id)}
                            onCheckedChange={() => handleServiceToggle(servicio.id)}
                            className="mt-1"
                          />
                          <div className="medical-icon w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex-shrink-0">
                            {servicio.icono}
                          </div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground mb-2 text-base sm:text-lg leading-tight">
                          {servicio.nombre}
                        </h3>
                        <p className="text-primary font-bold text-lg sm:text-xl">{servicio.precio}</p>
                      </div>
                    </Label>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-8">
                <div className="text-center mb-10">
                  <div className="medical-icon w-20 h-20 rounded-3xl mx-auto mb-6 floating-element shadow-xl">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-3">Detalles Finales</h2>
                  <p className="text-muted-foreground text-lg">Últimos detalles para completar tu solicitud</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <Label className="text-sm font-semibold text-foreground">
                      ¿Cuál es tu presupuesto aproximado? *
                    </Label>
                    <RadioGroup
                      value={formData.presupuesto}
                      onValueChange={(value) => updateFormData("presupuesto", value)}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                      {["Menos de S/. 500", "S/. 500 - S/. 1,000", "S/. 1,000 - S/. 2,000", "Más de S/. 2,000"].map(
                        (option) => (
                          <Label
                            key={option}
                            htmlFor={`presupuesto-${option}`}
                            className="flex items-center space-x-4 service-option p-6 rounded-2xl cursor-pointer"
                          >
                            <RadioGroupItem value={option} id={`presupuesto-${option}`} />
                            <span className="font-semibold text-foreground">{option}</span>
                          </Label>
                        ),
                      )}
                    </RadioGroup>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-semibold text-foreground">
                      ¿Cuándo te gustaría agendar tu consulta? *
                    </Label>
                    <RadioGroup
                      value={formData.disponibilidad}
                      onValueChange={(value) => updateFormData("disponibilidad", value)}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                      {["Esta semana", "Próxima semana", "En 2-3 semanas", "El próximo mes"].map((option) => (
                        <Label
                          key={option}
                          htmlFor={`disponibilidad-${option}`}
                          className="flex items-center space-x-4 service-option p-6 rounded-2xl cursor-pointer"
                        >
                          <RadioGroupItem value={option} id={`disponibilidad-${option}`} />
                          <span className="font-semibold text-foreground">{option}</span>
                        </Label>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="comentarios" className="text-sm font-semibold text-foreground">
                      Comentarios adicionales
                    </Label>
                    <Textarea
                      id="comentarios"
                      placeholder="¿Hay algo más que te gustaría que sepamos?"
                      value={formData.comentarios}
                      onChange={(e) => updateFormData("comentarios", e.target.value)}
                      className="medical-input min-h-[120px] resize-none text-lg"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="px-8 py-4 h-auto border-2 hover:border-primary/50 transition-all duration-300 rounded-xl font-semibold bg-transparent"
            >
              ← Anterior
            </Button>

            {currentStep < 4 ? (
              <Button
                type="button"
                onClick={nextStep}
                disabled={!isStepValid(currentStep)}
                className="professional-button px-10 py-4 h-auto text-white font-bold rounded-xl"
              >
                Siguiente →
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={!isStepValid(4)}
                className="professional-button px-10 py-4 h-auto text-white font-bold rounded-xl trust-glow"
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                Solicitar Consulta Gratuita
              </Button>
            )}
          </div>
        </form>
      </div>

      {/* Footer Information */}
      <footer className="mt-16 pb-8 relative z-10">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="confidence-badge p-8 rounded-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="medical-icon w-12 h-12 rounded-2xl shadow-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-xl text-foreground">Nuestra Ubicación</h3>
              </div>
              <p className="text-muted-foreground mb-4 text-lg leading-relaxed">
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
                className="inline-flex items-center gap-3 text-primary hover:text-accent transition-colors font-semibold text-lg"
              >
                <MapPin className="w-5 h-5" />
                Ver en Google Maps
              </a>
            </div>

            <div className="confidence-badge p-8 rounded-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="medical-icon w-12 h-12 rounded-2xl shadow-lg">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-xl text-foreground">Precios Accesibles</h3>
              </div>
              <div className="text-center p-6 bg-primary/5 rounded-2xl mb-6 border border-primary/20">
                <div className="text-4xl font-bold text-primary mb-2">S/. 99</div>
                <div className="text-muted-foreground font-medium">Tratamientos desde</div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">Consulta inicial gratuita</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">Presupuesto sin compromiso</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">Facilidades de pago</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="confidence-badge p-6 rounded-3xl">
              <img
                src="/modern-dental-office-reception-area-with-comfortab.jpg"
                alt="Recepción moderna del consultorio dental"
                className="w-full h-56 object-cover rounded-2xl mb-4 shadow-lg"
              />
              <h4 className="font-bold text-center text-foreground text-lg">Recepción Moderna</h4>
            </div>
            <div className="confidence-badge p-6 rounded-3xl">
              <img
                src="/state-of-the-art-dental-treatment-room-with-advanc.jpg"
                alt="Equipos dentales de última generación"
                className="w-full h-56 object-cover rounded-2xl mb-4 shadow-lg"
              />
              <h4 className="font-bold text-center text-foreground text-lg">Equipos de Última Generación</h4>
            </div>
            <div className="confidence-badge p-6 rounded-3xl">
              <img
                src="/professional-dentist-in-white-coat-smiling-confide.jpg"
                alt="Profesionales dentales certificados"
                className="w-full h-56 object-cover rounded-2xl mb-4 shadow-lg"
              />
              <h4 className="font-bold text-center text-foreground text-lg">Profesionales Certificados</h4>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="trust-card p-8 rounded-3xl shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="confidence-badge p-6 rounded-2xl">
                <Award className="w-12 h-12 text-primary mx-auto mb-3" />
                <div className="font-bold text-primary text-2xl mb-1">+10 Años</div>
                <div className="text-muted-foreground font-medium">de Experiencia</div>
              </div>
              <div className="confidence-badge p-6 rounded-2xl">
                <Users className="w-12 h-12 text-primary mx-auto mb-3" />
                <div className="font-bold text-primary text-2xl mb-1">+5000</div>
                <div className="text-muted-foreground font-medium">Pacientes Satisfechos</div>
              </div>
              <div className="confidence-badge p-6 rounded-2xl">
                <Shield className="w-12 h-12 text-primary mx-auto mb-3" />
                <div className="font-bold text-primary text-2xl mb-1">Tecnología</div>
                <div className="text-muted-foreground font-medium">de Vanguardia</div>
              </div>
              <div className="confidence-badge p-6 rounded-2xl">
                <CheckCircle className="w-12 h-12 text-primary mx-auto mb-3" />
                <div className="font-bold text-primary text-2xl mb-1">Garantía</div>
                <div className="text-muted-foreground font-medium">en Tratamientos</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
