"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
// import { Heart, User, Calendar, MapPin, Star, Shield, Award, CheckCircle, Clock } from 'lucide-react'

interface PatientFormData {
  // Información personal
  fullName: string
  age: string
  phone: string
  email: string
  address: string

  // Motivo de consulta
  mainConcern: string
  painLevel: string
  urgency: string

  // Historial dental
  lastDentalVisit: string
  currentTreatments: string
  allergies: string

  // Servicios de interés
  interestedServices: string[]

  // Preferencias
  preferredTime: string
  hasInsurance: string

  // Expectativas
  expectations: string
}

const initialFormData: PatientFormData = {
  fullName: "",
  age: "",
  phone: "",
  email: "",
  address: "",
  mainConcern: "",
  painLevel: "",
  urgency: "",
  lastDentalVisit: "",
  currentTreatments: "",
  allergies: "",
  interestedServices: [],
  preferredTime: "",
  hasInsurance: "",
  expectations: "",
}

const dentalServices = [
  "Limpieza dental",
  "Blanqueamiento dental",
  "Ortodoncia (brackets)",
  "Implantes dentales",
  "Tratamiento de caries",
  "Tratamiento de encías",
  "Extracción de muelas",
  "Odontología para niños",
  "Prótesis dentales",
  "Estética dental",
]

export function PatientConsultationForm() {
  const [formData, setFormData] = useState<PatientFormData>(initialFormData)
  const [currentSection, setCurrentSection] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const totalSections = 5

  const updateFormData = (field: keyof PatientFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleServiceChange = (service: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      interestedServices: checked
        ? [...prev.interestedServices, service]
        : prev.interestedServices.filter((s) => s !== service),
    }))
  }

  const sendToWhatsApp = (data: PatientFormData) => {
    const message = `🦷 *NUEVA CONSULTA DENTAL GRATUITA*

👤 *Paciente:* ${data.fullName}
🎂 *Edad:* ${data.age} años
📱 *Teléfono:* ${data.phone}
📧 *Email:* ${data.email}
📍 *Dirección:* ${data.address}

🚨 *Motivo de consulta:*
${data.mainConcern}

😣 *Nivel de dolor:* ${data.painLevel}
⏰ *Urgencia:* ${data.urgency}

🦷 *Historial dental:*
• Última visita: ${data.lastDentalVisit}
• Tratamientos actuales: ${data.currentTreatments || "Ninguno"}
• Alergias: ${data.allergies || "Ninguna"}

💡 *Servicios de interés:*
${data.interestedServices.length > 0 ? data.interestedServices.join(", ") : "Por definir"}

⏰ *Horario preferido:* ${data.preferredTime}
🏥 *Seguro dental:* ${data.hasInsurance}

🎯 *Expectativas:*
${data.expectations}

---
✅ *CONSULTA GRATUITA SOLICITADA*
📞 Contactar lo antes posible para agendar cita`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/51959587531?text=${encodedMessage}`

    window.open(whatsappUrl, "_blank")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    sendToWhatsApp(formData)

    setTimeout(() => {
      setIsSubmitting(false)
      alert("¡Consulta solicitada! Te contactaremos pronto para agendar tu cita gratuita.")
    }, 1000)
  }

  const renderSection = () => {
    switch (currentSection) {
      case 1:
        return (
          <Card className="premium-card-gradient border-primary/20 animate-fade-in-up">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">👤</span>
              </div>
              <CardTitle className="text-2xl font-bold text-balance">Información Personal</CardTitle>
              <CardDescription className="text-lg text-pretty">
                Cuéntanos sobre ti para brindarte la mejor atención dental
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* ... existing form fields ... */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="fullName" className="text-sm font-semibold text-foreground">
                    Nombre completo *
                  </Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => updateFormData("fullName", e.target.value)}
                    placeholder="Juan Pérez García"
                    className="premium-input-focus h-12 text-base"
                    required
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="age" className="text-sm font-semibold text-foreground">
                    Edad *
                  </Label>
                  <Input
                    id="age"
                    value={formData.age}
                    onChange={(e) => updateFormData("age", e.target.value)}
                    placeholder="35"
                    className="premium-input-focus h-12 text-base"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-sm font-semibold text-foreground">
                    Teléfono *
                  </Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => updateFormData("phone", e.target.value)}
                    placeholder="+51 999 888 777"
                    className="premium-input-focus h-12 text-base"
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
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    placeholder="juan@email.com"
                    className="premium-input-focus h-12 text-base"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="address" className="text-sm font-semibold text-foreground">
                  Dirección (distrito)
                </Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => updateFormData("address", e.target.value)}
                  placeholder="San Isidro, Lima"
                  className="premium-input-focus h-12 text-base"
                />
              </div>

              <div className="flex items-center justify-center gap-6 pt-4 border-t border-primary/10">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="text-primary">🛡️</span>
                  <span>100% Confidencial</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="text-primary">🏆</span>
                  <span>Consulta Gratuita</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="text-primary">⭐</span>
                  <span>Atención Premium</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )

      case 2:
        return (
          <Card className="premium-card-gradient border-primary/20 animate-fade-in-up">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">❤️</span>
              </div>
              <CardTitle className="text-2xl font-bold text-balance">Motivo de Consulta</CardTitle>
              <CardDescription className="text-lg text-pretty">
                ¿Qué te trae hoy a nuestra consulta dental?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* ... existing form content ... */}
              <div className="space-y-3">
                <Label htmlFor="mainConcern" className="text-base font-semibold text-foreground">
                  ¿Cuál es tu principal preocupación dental? *
                </Label>
                <Textarea
                  id="mainConcern"
                  value={formData.mainConcern}
                  onChange={(e) => updateFormData("mainConcern", e.target.value)}
                  placeholder="Ej: Dolor en muela, quiero blanquear mis dientes, necesito limpieza, tengo una caries..."
                  className="premium-input-focus min-h-[120px] text-base resize-none"
                  required
                />
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold text-foreground">¿Tienes dolor actualmente? *</Label>
                <RadioGroup
                  value={formData.painLevel}
                  onValueChange={(value) => updateFormData("painLevel", value)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="no-pain" id="pain-no" className="border-primary text-primary" />
                    <Label htmlFor="pain-no" className="text-sm font-medium cursor-pointer">
                      No tengo dolor
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="mild" id="pain-mild" className="border-primary text-primary" />
                    <Label htmlFor="pain-mild" className="text-sm font-medium cursor-pointer">
                      Dolor leve (1-3)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="moderate" id="pain-moderate" className="border-primary text-primary" />
                    <Label htmlFor="pain-moderate" className="text-sm font-medium cursor-pointer">
                      Dolor moderado (4-6)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="severe" id="pain-severe" className="border-primary text-primary" />
                    <Label htmlFor="pain-severe" className="text-sm font-medium cursor-pointer">
                      Dolor fuerte (7-10)
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold text-foreground">¿Qué tan urgente es tu consulta? *</Label>
                <RadioGroup
                  value={formData.urgency}
                  onValueChange={(value) => updateFormData("urgency", value)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="routine" id="urgency-routine" className="border-primary text-primary" />
                    <Label htmlFor="urgency-routine" className="text-sm font-medium cursor-pointer">
                      Revisión de rutina
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="soon" id="urgency-soon" className="border-primary text-primary" />
                    <Label htmlFor="urgency-soon" className="text-sm font-medium cursor-pointer">
                      En los próximos días
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="urgent" id="urgency-urgent" className="border-primary text-primary" />
                    <Label htmlFor="urgency-urgent" className="text-sm font-medium cursor-pointer">
                      Es urgente (hoy o mañana)
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        )

      case 3:
        return (
          <Card className="premium-card-gradient border-primary/20 animate-fade-in-up">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">📅</span>
              </div>
              <CardTitle className="text-2xl font-bold text-balance">Historial Dental</CardTitle>
              <CardDescription className="text-lg text-pretty">
                Información importante sobre tu salud dental
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* ... existing form content ... */}
              <div className="space-y-4">
                <Label className="text-base font-semibold text-foreground">
                  ¿Cuándo fue tu última visita al dentista? *
                </Label>
                <RadioGroup
                  value={formData.lastDentalVisit}
                  onValueChange={(value) => updateFormData("lastDentalVisit", value)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="recent" id="visit-recent" className="border-primary text-primary" />
                    <Label htmlFor="visit-recent" className="text-sm font-medium cursor-pointer">
                      Hace menos de 6 meses
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="year" id="visit-year" className="border-primary text-primary" />
                    <Label htmlFor="visit-year" className="text-sm font-medium cursor-pointer">
                      Hace 6 meses a 1 año
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="years" id="visit-years" className="border-primary text-primary" />
                    <Label htmlFor="visit-years" className="text-sm font-medium cursor-pointer">
                      Hace más de 1 año
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="never" id="visit-never" className="border-primary text-primary" />
                    <Label htmlFor="visit-never" className="text-sm font-medium cursor-pointer">
                      Nunca he ido al dentista
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label htmlFor="currentTreatments" className="text-base font-semibold text-foreground">
                  ¿Estás recibiendo algún tratamiento dental actualmente?
                </Label>
                <Textarea
                  id="currentTreatments"
                  value={formData.currentTreatments}
                  onChange={(e) => updateFormData("currentTreatments", e.target.value)}
                  placeholder="Ej: Ortodoncia, tratamiento de conducto, medicamentos..."
                  className="premium-input-focus min-h-[100px] text-base resize-none"
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="allergies" className="text-base font-semibold text-foreground">
                  ¿Tienes alguna alergia o condición médica importante?
                </Label>
                <Textarea
                  id="allergies"
                  value={formData.allergies}
                  onChange={(e) => updateFormData("allergies", e.target.value)}
                  placeholder="Ej: Alergia a penicilina, diabetes, hipertensión, embarazo..."
                  className="premium-input-focus min-h-[100px] text-base resize-none"
                />
              </div>
            </CardContent>
          </Card>
        )

      case 4:
        return (
          <Card className="premium-card-gradient border-primary/20 animate-fade-in-up">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">📍</span>
              </div>
              <CardTitle className="text-2xl font-bold text-balance">Servicios de Interés</CardTitle>
              <CardDescription className="text-lg text-pretty">
                ¿Qué tratamientos dentales te interesan?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* ... existing form content ... */}
              <div className="space-y-6">
                <Label className="text-base font-semibold text-foreground">
                  Selecciona los servicios que te interesan:
                </Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dentalServices.map((service) => (
                    <div
                      key={service}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors"
                    >
                      <Checkbox
                        id={service}
                        checked={formData.interestedServices.includes(service)}
                        onCheckedChange={(checked) => handleServiceChange(service, checked as boolean)}
                        className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                      <Label htmlFor={service} className="text-sm font-medium cursor-pointer">
                        {service}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold text-foreground">¿Cuál es tu horario preferido? *</Label>
                <RadioGroup
                  value={formData.preferredTime}
                  onValueChange={(value) => updateFormData("preferredTime", value)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="morning" id="time-morning" className="border-primary text-primary" />
                    <Label htmlFor="time-morning" className="text-sm font-medium cursor-pointer">
                      Mañanas (8:00 AM - 12:00 PM)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="afternoon" id="time-afternoon" className="border-primary text-primary" />
                    <Label htmlFor="time-afternoon" className="text-sm font-medium cursor-pointer">
                      Tardes (2:00 PM - 6:00 PM)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="evening" id="time-evening" className="border-primary text-primary" />
                    <Label htmlFor="time-evening" className="text-sm font-medium cursor-pointer">
                      Noches (6:00 PM - 8:00 PM)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="flexible" id="time-flexible" className="border-primary text-primary" />
                    <Label htmlFor="time-flexible" className="text-sm font-medium cursor-pointer">
                      Flexible (cualquier horario)
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold text-foreground">¿Tienes seguro dental?</Label>
                <RadioGroup
                  value={formData.hasInsurance}
                  onValueChange={(value) => updateFormData("hasInsurance", value)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="yes" id="insurance-yes" className="border-primary text-primary" />
                    <Label htmlFor="insurance-yes" className="text-sm font-medium cursor-pointer">
                      Sí, tengo seguro dental
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="no" id="insurance-no" className="border-primary text-primary" />
                    <Label htmlFor="insurance-no" className="text-sm font-medium cursor-pointer">
                      No tengo seguro
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="unsure" id="insurance-unsure" className="border-primary text-primary" />
                    <Label htmlFor="insurance-unsure" className="text-sm font-medium cursor-pointer">
                      No estoy seguro
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        )

      case 5:
        return (
          <Card className="premium-card-gradient border-primary/20 animate-fade-in-up">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">⏰</span>
              </div>
              <CardTitle className="text-2xl font-bold text-balance">Expectativas y Consulta Gratuita</CardTitle>
              <CardDescription className="text-lg text-pretty">¿Qué esperas de tu visita dental?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-3">
                <Label htmlFor="expectations" className="text-base font-semibold text-foreground">
                  ¿Qué esperas lograr con tu tratamiento dental? *
                </Label>
                <Textarea
                  id="expectations"
                  value={formData.expectations}
                  onChange={(e) => updateFormData("expectations", e.target.value)}
                  placeholder="Ej: Eliminar el dolor, mejorar mi sonrisa, mantener mis dientes sanos, sentirme más seguro..."
                  className="premium-input-focus min-h-[140px] text-base resize-none"
                  required
                />
              </div>

              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-xl border border-primary/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">✅</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-2 text-primary">🎉 ¡Consulta Completamente Gratuita!</h4>
                    <p className="text-sm text-foreground/80 mb-3">
                      Con esta información podremos brindarte una consulta dental gratuita personalizada. Te
                      contactaremos en las próximas 24 horas para agendar tu cita sin costo alguno.
                    </p>
                    <div className="bg-white/80 p-4 rounded-lg border border-primary/30">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Incluye:</p>
                          <ul className="text-sm text-foreground/80 mt-1">
                            <li>• Evaluación dental completa</li>
                            <li>• Diagnóstico profesional</li>
                            <li>• Plan de tratamiento personalizado</li>
                          </ul>
                        </div>
                        <Badge className="bg-secondary text-secondary-foreground">100% Gratis</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl border border-green-200">
                <div className="text-center">
                  <h4 className="font-bold text-lg mb-2 text-green-700">💰 Tratamientos Accesibles</h4>
                  <p className="text-sm text-green-600 mb-3">
                    Ofrecemos tratamientos dentales de calidad a precios justos
                  </p>
                  <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full">
                    <span className="text-2xl">🦷</span>
                    <span className="font-bold text-green-700">Tratamientos desde S/. 99</span>
                  </div>
                  <p className="text-xs text-green-600 mt-2">
                    *Precios varían según el tratamiento. Consulta gratuita incluye presupuesto sin compromiso.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border border-blue-200">
                <div className="text-center">
                  <h4 className="font-bold text-lg mb-3 text-blue-700">📍 Nuestra Ubicación</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-center gap-2 text-blue-600">
                      <span className="text-xl">🏥</span>
                      <span className="font-medium">Jr. Los Sauces 3761, San Martín de Porres</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-blue-600">
                      <span className="text-xl">🌍</span>
                      <span className="font-medium">Lima, Perú</span>
                    </div>
                    <a
                      href="https://maps.google.com/?q=Jr.+Los+Sauces+3761,+San+Martín+de+Porres,+Lima,+Perú"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      <span className="text-lg">🗺️</span>
                      Ver en Google Maps
                    </a>
                    <p className="text-xs text-blue-600 mt-2">
                      Fácil acceso en transporte público • Estacionamiento disponible
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )

      default:
        return null
    }
  }

  const nextSection = () => {
    if (currentSection < totalSections) {
      setCurrentSection(currentSection + 1)
    }
  }

  const prevSection = () => {
    if (currentSection > 1) {
      setCurrentSection(currentSection - 1)
    }
  }

  const isCurrentSectionValid = () => {
    switch (currentSection) {
      case 1:
        return formData.fullName && formData.age && formData.phone
      case 2:
        return formData.mainConcern && formData.painLevel && formData.urgency
      case 3:
        return formData.lastDentalVisit
      case 4:
        return formData.preferredTime
      case 5:
        return formData.expectations
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span>🦷</span>
            Consulta Dental Gratuita
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-balance mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Solicita tu Consulta Dental Gratuita
          </h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Completa este formulario y recibe una evaluación dental profesional sin costo alguno
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              Paso {currentSection} de {totalSections}
            </span>
            <span className="text-sm font-medium text-primary">
              {Math.round((currentSection / totalSections) * 100)}% completado
            </span>
          </div>
          <div className="w-full bg-secondary/20 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(currentSection / totalSections) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {renderSection()}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-6">
            <button
              type="button"
              onClick={prevSection}
              disabled={currentSection === 1}
              className="px-6 py-3 text-sm font-medium text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              ← Anterior
            </button>

            {currentSection < totalSections ? (
              <button
                type="button"
                onClick={nextSection}
                disabled={!isCurrentSectionValid()}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Siguiente →
              </button>
            ) : (
              <button
                type="submit"
                disabled={!isCurrentSectionValid() || isSubmitting}
                className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
              >
                {isSubmitting ? "Enviando..." : "🚀 Solicitar Consulta Gratuita"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
