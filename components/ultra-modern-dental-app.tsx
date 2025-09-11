"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Shield,
  Award,
  Users,
  MapPin,
  CheckCircle,
  Star,
  Heart,
  Clock,
  Phone,
  Stethoscope,
  Camera,
  Calculator,
  Brain,
} from "lucide-react"

interface FormData {
  // Datos Personales
  nombreCompleto: string
  edad: string
  telefono: string
  email: string

  // Motivo de Consulta
  motivoConsulta: string

  // Diagnóstico Básico
  dolorIntenso: boolean
  sangradoEncias: boolean
  piezasFracturadas: boolean
  descripcionBreve: string

  // Disponibilidad
  diaPreferido: string
  horaPreferida: string
}

const treatmentPrices = {
  dolor: {
    name: "Tratamiento de dolor",
    price: 150,
    description: "Evaluación y tratamiento del dolor dental",
    duration: "1 sesión",
    warranty: "6 meses",
  },
  limpieza: {
    name: "Limpieza dental",
    price: 80,
    description: "Profilaxis y limpieza profunda",
    duration: "1 hora",
    warranty: "3 meses",
  },
  ortodoncia: {
    name: "Ortodoncia",
    price: 2500,
    description: "Tratamiento completo de ortodoncia",
    duration: "12-24 meses",
    warranty: "2 años",
  },
  estetica: {
    name: "Estética dental",
    price: 400,
    description: "Blanqueamiento y carillas",
    duration: "2-3 sesiones",
    warranty: "1 año",
  },
  emergencia: {
    name: "Atención de emergencia",
    price: 200,
    description: "Atención inmediata 24/7",
    duration: "Inmediato",
    warranty: "1 mes",
  },
  otro: {
    name: "Consulta especializada",
    price: 120,
    description: "Evaluación especializada",
    duration: "45 minutos",
    warranty: "3 meses",
  },
}

const beforeAfterCases = [
  {
    id: 1,
    title: "Ortodoncia Completa",
    before: "/teeth-before-orthodontics.jpg",
    after: "/perfect-smile-after-orthodontics.jpg",
    treatment: "Brackets metálicos - 18 meses",
    result: "Sonrisa perfectamente alineada",
  },
  {
    id: 2,
    title: "Blanqueamiento Dental",
    before: "/yellow-stained-teeth.jpg",
    after: "/white-bright-smile.jpg",
    treatment: "Blanqueamiento profesional",
    result: "Dientes 8 tonos más blancos",
  },
  {
    id: 3,
    title: "Implante Dental",
    before: "/missing-tooth-gap.jpg",
    after: "/perfect-dental-implant.jpg",
    treatment: "Implante de titanio",
    result: "Sonrisa completa restaurada",
  },
]

const motivosConsulta = [
  { id: "dolor", nombre: "Dolor dental", icono: <Heart className="w-6 h-6" /> },
  { id: "limpieza", nombre: "Limpieza", icono: <Shield className="w-6 h-6" /> },
  { id: "ortodoncia", nombre: "Ortodoncia", icono: <Award className="w-6 h-6" /> },
  { id: "estetica", nombre: "Estética dental", icono: <Star className="w-6 h-6" /> },
  { id: "emergencia", nombre: "Emergencia", icono: <Phone className="w-6 h-6" /> },
  { id: "otro", nombre: "Otro", icono: <Stethoscope className="w-6 h-6" /> },
]

const diasSemana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
const horasDisponibles = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

export function UltraModernDentalApp() {
  const [currentStep, setCurrentStep] = useState(1)
  const [showGallery, setShowGallery] = useState(false)
  const [showCalculator, setShowCalculator] = useState(false)
  const [aiDiagnosis, setAiDiagnosis] = useState("")
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>([])
  const [paymentPlan, setPaymentPlan] = useState("contado")
  const [installments, setInstallments] = useState(3)
  const [formData, setFormData] = useState<FormData>({
    nombreCompleto: "",
    edad: "",
    telefono: "",
    email: "",
    motivoConsulta: "",
    dolorIntenso: false,
    sangradoEncias: false,
    piezasFracturadas: false,
    descripcionBreve: "",
    diaPreferido: "",
    horaPreferida: "",
  })

  useEffect(() => {
    if (formData.dolorIntenso || formData.sangradoEncias || formData.piezasFracturadas || formData.descripcionBreve) {
      const diagnosis = generateAIDiagnosis()
      setAiDiagnosis(diagnosis)
    } else {
      setAiDiagnosis("")
    }
  }, [formData.dolorIntenso, formData.sangradoEncias, formData.piezasFracturadas, formData.descripcionBreve])

  const generateAIDiagnosis = () => {
    const symptoms = []
    if (formData.dolorIntenso) symptoms.push("dolor intenso")
    if (formData.sangradoEncias) symptoms.push("sangrado de encías")
    if (formData.piezasFracturadas) symptoms.push("piezas fracturadas")

    if (symptoms.length === 0 && !formData.descripcionBreve) {
      return "Consulta preventiva recomendada. Mantener higiene dental regular."
    }

    let diagnosis = "🤖 **Diagnóstico preliminar IA:** "

    if (symptoms.includes("dolor intenso")) {
      diagnosis += "Posible caries profunda o infección. Requiere atención urgente. "
    }
    if (symptoms.includes("sangrado de encías")) {
      diagnosis += "Signos de gingivitis o periodontitis. Limpieza profesional recomendada. "
    }
    if (symptoms.includes("piezas fracturadas")) {
      diagnosis += "Evaluación para restauración o extracción necesaria. "
    }

    if (formData.descripcionBreve) {
      diagnosis += "Síntomas adicionales requieren evaluación personalizada. "
    }

    diagnosis +=
      "\n\n⚠️ **Importante:** Este es un diagnóstico preliminar basado en IA. Se requiere consulta presencial para confirmación y tratamiento definitivo."

    return diagnosis
  }

  const updateFormData = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 1:
        return formData.nombreCompleto && formData.edad && formData.telefono && formData.email
      case 2:
        return formData.motivoConsulta !== ""
      case 3:
        return true // Diagnóstico básico es opcional pero siempre válido
      case 4:
        return formData.diaPreferido && formData.horaPreferida
      default:
        return false
    }
  }

  const nextStep = () => {
    if (currentStep < 5 && isStepValid(currentStep)) {
      setCurrentStep((prev) => prev + 1)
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

    const diagnosticoItems = []
    if (formData.dolorIntenso) diagnosticoItems.push("Dolor intenso")
    if (formData.sangradoEncias) diagnosticoItems.push("Sangrado de encías")
    if (formData.piezasFracturadas) diagnosticoItems.push("Piezas fracturadas o flojas")

    const diagnostico = diagnosticoItems.length > 0 ? diagnosticoItems.join(", ") : "Sin síntomas específicos"
    const estimatedPrice = treatmentPrices[formData.motivoConsulta as keyof typeof treatmentPrices]?.price || 0

    const mensaje = `🦷 *NUEVA CONSULTA DENTAL GRATUITA*

👤 *DATOS PERSONALES*
• Nombre: ${formData.nombreCompleto}
• Edad: ${formData.edad} años
• Teléfono: ${formData.telefono}
• Email: ${formData.email}

🩺 *MOTIVO DE CONSULTA*
• ${formData.motivoConsulta}
• Precio estimado: S/ ${estimatedPrice}

📋 *DIAGNÓSTICO BÁSICO*
• Síntomas: ${diagnostico}
• Descripción: ${formData.descripcionBreve || "No especificada"}

${aiDiagnosis}

📅 *DISPONIBILIDAD*
• Día preferido: ${formData.diaPreferido}
• Hora preferida: ${formData.horaPreferida}

📍 *Consultorio:* Jr. Los Sauces 3761, San Martín de Porres, Lima

💰 *VALOR DEL LEAD:* S/ ${estimatedPrice} (Lead calificado automáticamente)`

    const whatsappUrl = `https://wa.me/51959587531?text=${encodeURIComponent(mensaje)}`
    window.open(whatsappUrl, "_blank")
  }

  const toggleTreatment = (treatmentKey: string) => {
    setSelectedTreatments((prev) =>
      prev.includes(treatmentKey) ? prev.filter((t) => t !== treatmentKey) : [...prev, treatmentKey],
    )
  }

  const calculateTotal = () => {
    const baseTotal = selectedTreatments.reduce((total, key) => {
      return total + (treatmentPrices[key as keyof typeof treatmentPrices]?.price || 0)
    }, 0)

    let discount = 0
    if (selectedTreatments.length >= 3)
      discount = 0.15 // 15% descuento por 3+ tratamientos
    else if (selectedTreatments.length >= 2) discount = 0.1 // 10% descuento por 2 tratamientos

    const discountedTotal = baseTotal * (1 - discount)

    if (paymentPlan === "cuotas") {
      return discountedTotal / installments
    }

    return discountedTotal
  }

  const steps = [
    { number: 1, title: "Datos personales", icon: <Users className="w-5 h-5" /> },
    { number: 2, title: "Motivo de consulta", icon: <Heart className="w-5 h-5" /> },
    { number: 3, title: "Diagnóstico básico", icon: <Stethoscope className="w-5 h-5" /> },
    { number: 4, title: "Disponibilidad", icon: <Clock className="w-5 h-5" /> },
    { number: 5, title: "Confirmación", icon: <CheckCircle className="w-5 h-5" /> },
  ]

  if (showGallery) {
    return (
      <div className="min-h-screen healthcare-gradient p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-primary">Galería de Casos</h1>
            <Button onClick={() => setShowGallery(false)} variant="outline">
              Volver
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beforeAfterCases.map((case_) => (
              <div key={case_.id} className="trust-card p-6 rounded-2xl">
                <h3 className="text-xl font-bold mb-4">{case_.title}</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-semibold mb-2">Antes</div>
                    <img
                      src={case_.before || "/placeholder.svg"}
                      alt="Antes"
                      className="w-full h-40 object-cover rounded-xl"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold mb-2">Después</div>
                    <img
                      src={case_.after || "/placeholder.svg"}
                      alt="Después"
                      className="w-full h-40 object-cover rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <strong>Tratamiento:</strong> {case_.treatment}
                    </div>
                    <div className="text-sm">
                      <strong>Resultado:</strong> {case_.result}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (showCalculator) {
    return (
      <div className="min-h-screen healthcare-gradient p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-primary">Calculadora de Precios Inteligente</h1>
            <Button onClick={() => setShowCalculator(false)} variant="outline">
              Volver
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="trust-card p-6 rounded-2xl">
                <h2 className="text-xl font-bold mb-4">Selecciona tus tratamientos</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(treatmentPrices).map(([key, treatment]) => (
                    <div
                      key={key}
                      className={`service-option p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                        selectedTreatments.includes(key) ? "selected ring-2 ring-primary/50" : ""
                      }`}
                      onClick={() => toggleTreatment(key)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-lg">{treatment.name}</h3>
                        <div className="text-2xl font-bold text-primary">S/ {treatment.price}</div>
                      </div>
                      <p className="text-muted-foreground text-sm mb-2">{treatment.description}</p>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>⏱️ {treatment.duration}</span>
                        <span>🛡️ Garantía {treatment.warranty}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="trust-card p-6 rounded-2xl">
                <h2 className="text-xl font-bold mb-4">Plan de Pago</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div
                    className={`service-option p-4 rounded-xl cursor-pointer ${
                      paymentPlan === "contado" ? "selected ring-2 ring-primary/50" : ""
                    }`}
                    onClick={() => setPaymentPlan("contado")}
                  >
                    <h3 className="font-bold">Pago al Contado</h3>
                    <p className="text-sm text-muted-foreground">5% descuento adicional</p>
                  </div>
                  <div
                    className={`service-option p-4 rounded-xl cursor-pointer ${
                      paymentPlan === "cuotas" ? "selected ring-2 ring-primary/50" : ""
                    }`}
                    onClick={() => setPaymentPlan("cuotas")}
                  >
                    <h3 className="font-bold">Pago en Cuotas</h3>
                    <p className="text-sm text-muted-foreground">Sin intereses hasta 12 meses</p>
                  </div>
                </div>

                {paymentPlan === "cuotas" && (
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold">Número de cuotas</Label>
                    <div className="flex gap-2">
                      {[3, 6, 9, 12].map((num) => (
                        <Button
                          key={num}
                          variant={installments === num ? "default" : "outline"}
                          size="sm"
                          onClick={() => setInstallments(num)}
                        >
                          {num} cuotas
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="trust-card p-6 rounded-2xl sticky top-6">
                <h2 className="text-xl font-bold mb-4">Resumen de Costos</h2>

                {selectedTreatments.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">Selecciona tratamientos para ver el costo</p>
                ) : (
                  <div className="space-y-4">
                    {selectedTreatments.map((key) => {
                      const treatment = treatmentPrices[key as keyof typeof treatmentPrices]
                      return (
                        <div key={key} className="flex justify-between items-center py-2 border-b border-border/20">
                          <span className="text-sm">{treatment.name}</span>
                          <span className="font-semibold">S/ {treatment.price}</span>
                        </div>
                      )
                    })}

                    {selectedTreatments.length >= 2 && (
                      <div className="flex justify-between items-center py-2 text-green-600">
                        <span className="text-sm">Descuento por múltiples tratamientos</span>
                        <span className="font-semibold">-{selectedTreatments.length >= 3 ? "15%" : "10%"}</span>
                      </div>
                    )}

                    {paymentPlan === "contado" && (
                      <div className="flex justify-between items-center py-2 text-green-600">
                        <span className="text-sm">Descuento pago al contado</span>
                        <span className="font-semibold">-5%</span>
                      </div>
                    )}

                    <div className="border-t border-border pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold">
                          {paymentPlan === "cuotas" ? `Cuota mensual (${installments}x)` : "Total"}
                        </span>
                        <span className="text-2xl font-bold text-primary">
                          S/ {Math.round(calculateTotal() * (paymentPlan === "contado" ? 0.95 : 1))}
                        </span>
                      </div>

                      {paymentPlan === "cuotas" && (
                        <div className="text-sm text-muted-foreground mt-2">
                          Total: S/ {Math.round(calculateTotal() * installments)}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 text-xs text-muted-foreground bg-muted/30 p-4 rounded-xl">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span>Consulta inicial incluida</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span>Garantía en todos los tratamientos</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span>Seguimiento post-tratamiento</span>
                      </div>
                    </div>

                    <Button className="w-full professional-button">
                      <Phone className="w-4 h-4 mr-2" />
                      Agendar Consulta
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen healthcare-gradient relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-blue-100/30 to-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-br from-blue-50/40 to-blue-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-gradient-to-br from-blue-200/20 to-blue-300/10 rounded-full blur-3xl"></div>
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
                  Consulta Dental Gratuita
                </h1>
                <p className="text-muted-foreground text-sm font-medium">Diagnóstico profesional sin costo</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button onClick={() => setShowGallery(true)} variant="outline" size="sm" className="hidden md:flex">
                <Camera className="w-4 h-4 mr-2" />
                Casos
              </Button>
              <Button onClick={() => setShowCalculator(true)} variant="outline" size="sm" className="hidden md:flex">
                <Calculator className="w-4 h-4 mr-2" />
                Precios
              </Button>
              <div className="confidence-badge px-6 py-3 rounded-full border border-primary/20 bg-primary/5">
                <span className="text-sm font-bold text-primary flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  100% Gratuito
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-foreground">Paso {currentStep} de 5</span>
            <span className="text-sm font-bold text-primary">{Math.round((currentStep / 5) * 100)}% completado</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden border border-border/50">
            <div
              className="progress-healthcare h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${(currentStep / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 sm:py-4 rounded-2xl transition-all duration-500 ${
                  step.number === currentStep
                    ? "trust-card border-2 border-primary/40 trust-glow shadow-lg"
                    : step.number < currentStep
                      ? "bg-primary/10 border border-primary/30 shadow-md"
                      : "bg-muted/50 border border-border hover:bg-muted"
                }`}
              >
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    step.number === currentStep
                      ? "medical-icon shadow-md"
                      : step.number < currentStep
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted-foreground/20 text-muted-foreground"
                  }`}
                >
                  {step.number < currentStep ? <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" /> : step.icon}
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
          <div className="trust-card p-6 sm:p-10 rounded-3xl shadow-xl">
            {currentStep === 1 && (
              <div className="space-y-8">
                <div className="text-center mb-10">
                  <div className="medical-icon w-20 h-20 rounded-3xl mx-auto mb-6 floating-element shadow-xl">
                    <Users className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-3">Datos Personales</h2>
                  <p className="text-muted-foreground text-lg">Información básica para tu consulta dental</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3 md:col-span-2">
                    <Label htmlFor="nombreCompleto" className="text-sm font-semibold text-foreground">
                      Nombre completo *
                    </Label>
                    <Input
                      id="nombreCompleto"
                      placeholder="Ingresa tu nombre completo"
                      value={formData.nombreCompleto}
                      onChange={(e) => updateFormData("nombreCompleto", e.target.value)}
                      className="medical-input h-14 text-lg"
                      required
                    />
                  </div>
                  <div className="space-y-3">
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
                  <div className="space-y-3">
                    <Label htmlFor="telefono" className="text-sm font-semibold text-foreground">
                      Teléfono/WhatsApp *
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
                  <div className="space-y-3 md:col-span-2">
                    <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                      Correo electrónico *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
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
                  <p className="text-muted-foreground text-lg">Selecciona el motivo principal de tu visita</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                  {motivosConsulta.map((motivo) => (
                    <Label
                      key={motivo.id}
                      htmlFor={`motivo-${motivo.id}`}
                      className={`service-option p-6 sm:p-8 rounded-2xl cursor-pointer transition-all duration-500 min-h-[140px] sm:min-h-[160px] flex flex-col justify-between hover:scale-[1.02] active:scale-[0.98] ${
                        formData.motivoConsulta === motivo.id ? "selected ring-2 ring-primary/50" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <input
                            type="radio"
                            id={`motivo-${motivo.id}`}
                            name="motivoConsulta"
                            value={motivo.id}
                            checked={formData.motivoConsulta === motivo.id}
                            onChange={(e) => updateFormData("motivoConsulta", e.target.value)}
                            className="sr-only"
                          />
                          <div className="medical-icon w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex-shrink-0">
                            {motivo.icono}
                          </div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground mb-2 text-base sm:text-lg leading-tight">
                          {motivo.nombre}
                        </h3>
                      </div>
                    </Label>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-8">
                <div className="text-center mb-10">
                  <div className="medical-icon w-20 h-20 rounded-3xl mx-auto mb-6 floating-element shadow-xl">
                    <Stethoscope className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-3">Diagnóstico Básico</h2>
                  <p className="text-muted-foreground text-lg">Ayúdanos a entender mejor tu situación</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      ¿Presentas alguno de estos síntomas? (Selecciona todos los que apliquen)
                    </h3>

                    <div className="grid grid-cols-1 gap-4">
                      <Label className="flex items-center space-x-4 service-option p-6 rounded-2xl cursor-pointer">
                        <Checkbox
                          checked={formData.dolorIntenso}
                          onCheckedChange={(checked) => updateFormData("dolorIntenso", checked as boolean)}
                        />
                        <span className="font-semibold text-foreground">Dolor intenso</span>
                      </Label>

                      <Label className="flex items-center space-x-4 service-option p-6 rounded-2xl cursor-pointer">
                        <Checkbox
                          checked={formData.sangradoEncias}
                          onCheckedChange={(checked) => updateFormData("sangradoEncias", checked as boolean)}
                        />
                        <span className="font-semibold text-foreground">Sangrado de encías</span>
                      </Label>

                      <Label className="flex items-center space-x-4 service-option p-6 rounded-2xl cursor-pointer">
                        <Checkbox
                          checked={formData.piezasFracturadas}
                          onCheckedChange={(checked) => updateFormData("piezasFracturadas", checked as boolean)}
                        />
                        <span className="font-semibold text-foreground">Piezas fracturadas o flojas</span>
                      </Label>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="descripcionBreve" className="text-sm font-semibold text-foreground">
                      Descripción breve (opcional)
                    </Label>
                    <Textarea
                      id="descripcionBreve"
                      placeholder="Describe brevemente tu situación o cualquier otro síntoma..."
                      value={formData.descripcionBreve}
                      onChange={(e) => updateFormData("descripcionBreve", e.target.value)}
                      className="medical-input min-h-[120px] resize-none text-lg"
                    />
                  </div>

                  {aiDiagnosis && (
                    <div className="confidence-badge p-6 rounded-2xl border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5">
                      <div className="flex items-start gap-4">
                        <div className="medical-icon w-12 h-12 rounded-xl shadow-lg flex-shrink-0">
                          <Brain className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
                            Diagnóstico Preliminar IA
                          </h4>
                          <div className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                            {aiDiagnosis}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-8">
                <div className="text-center mb-10">
                  <div className="medical-icon w-20 h-20 rounded-3xl mx-auto mb-6 floating-element shadow-xl">
                    <Clock className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-3">Disponibilidad</h2>
                  <p className="text-muted-foreground text-lg">Selecciona tu día y hora preferida</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <Label className="text-sm font-semibold text-foreground">Día preferido *</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {diasSemana.map((dia) => (
                        <Label
                          key={dia}
                          htmlFor={`dia-${dia}`}
                          className={`service-option p-4 rounded-2xl cursor-pointer text-center ${
                            formData.diaPreferido === dia ? "selected ring-2 ring-primary/50" : ""
                          }`}
                        >
                          <input
                            type="radio"
                            id={`dia-${dia}`}
                            name="diaPreferido"
                            value={dia}
                            checked={formData.diaPreferido === dia}
                            onChange={(e) => updateFormData("diaPreferido", e.target.value)}
                            className="sr-only"
                          />
                          <span className="font-semibold text-foreground">{dia}</span>
                        </Label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-semibold text-foreground">Hora preferida *</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {horasDisponibles.map((hora) => (
                        <Label
                          key={hora}
                          htmlFor={`hora-${hora}`}
                          className={`service-option p-4 rounded-2xl cursor-pointer text-center ${
                            formData.horaPreferida === hora ? "selected ring-2 ring-primary/50" : ""
                          }`}
                        >
                          <input
                            type="radio"
                            id={`hora-${hora}`}
                            name="horaPreferida"
                            value={hora}
                            checked={formData.horaPreferida === hora}
                            onChange={(e) => updateFormData("horaPreferida", e.target.value)}
                            className="sr-only"
                          />
                          <span className="font-semibold text-foreground">{hora}</span>
                        </Label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-8">
                <div className="text-center mb-10">
                  <div className="medical-icon w-20 h-20 rounded-3xl mx-auto mb-6 floating-element shadow-xl trust-glow">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-3">¡Listo!</h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    Gracias por confiar en nosotros. Un especialista revisará tu consulta y se comunicará contigo para
                    confirmar la cita.
                  </p>

                  <div className="confidence-badge p-8 rounded-3xl border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5 mb-8">
                    <div className="flex items-center justify-center gap-4 mb-6">
                      <div className="medical-icon w-16 h-16 rounded-2xl shadow-lg">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <div className="text-left">
                        <h3 className="text-2xl font-bold text-primary mb-2">Consulta 100% Gratuita</h3>
                        <p className="text-muted-foreground font-medium">
                          Sin compromiso • Diagnóstico profesional • Atención personalizada
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={handleSubmit}
                    className="professional-button px-12 py-6 h-auto text-white font-bold rounded-2xl text-xl trust-glow"
                  >
                    <Phone className="w-6 h-6 mr-3" />
                    Confirmar mi cita ahora
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          {currentStep < 5 && (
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

              <Button
                type="button"
                onClick={nextStep}
                disabled={!isStepValid(currentStep)}
                className="professional-button px-10 py-4 h-auto text-white font-bold rounded-xl"
              >
                Siguiente →
              </Button>
            </div>
          )}
        </form>
      </div>

      {/* Footer Information */}
      <footer className="mt-16 pb-8 relative z-10">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            <Button onClick={() => setShowGallery(true)} variant="outline" className="h-auto p-6 flex-col gap-2">
              <Camera className="w-8 h-8 text-primary" />
              <span className="font-semibold">Ver Casos</span>
            </Button>
            <Button onClick={() => setShowCalculator(true)} variant="outline" className="h-auto p-6 flex-col gap-2">
              <Calculator className="w-8 h-8 text-primary" />
              <span className="font-semibold">Calcular Precio</span>
            </Button>
            <div className="trust-card p-6 flex-col gap-2 flex items-center">
              <Brain className="w-8 h-8 text-primary" />
              <span className="font-semibold">IA Diagnóstico</span>
            </div>
          </div>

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
                <h3 className="font-bold text-xl text-foreground">¿Por qué elegirnos?</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">Consulta inicial gratuita</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">Tecnología de vanguardia</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">Profesionales certificados</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">Facilidades de pago</span>
                </div>
              </div>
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
