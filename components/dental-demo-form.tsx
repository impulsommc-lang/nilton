"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Stethoscope, User, Users, Globe, Palette, Send } from "lucide-react"

interface DentalFormData {
  // Información básica
  doctorName: string
  clinicName: string
  phone: string
  email: string

  // Servicios dentales
  services: string[]
  specialties: string

  // Público objetivo
  targetPatients: string

  // Presencia actual
  hasWebsite: string
  currentChallenges: string

  // Funcionalidades deseadas
  onlineAppointments: boolean
  patientPortal: boolean
  beforeAfterGallery: boolean
  emergencyContact: boolean

  // Estilo preferido
  designStyle: string

  // Expectativas
  mainGoals: string
}

const initialFormData: DentalFormData = {
  doctorName: "",
  clinicName: "",
  phone: "",
  email: "",
  services: [],
  specialties: "",
  targetPatients: "",
  hasWebsite: "",
  currentChallenges: "",
  onlineAppointments: false,
  patientPortal: false,
  beforeAfterGallery: false,
  emergencyContact: false,
  designStyle: "",
  mainGoals: "",
}

const dentalServices = [
  "Limpieza dental",
  "Blanqueamiento",
  "Ortodoncia",
  "Implantes dentales",
  "Endodoncia",
  "Periodoncia",
  "Cirugía oral",
  "Odontopediatría",
  "Prótesis dentales",
  "Estética dental",
]

export function DentalDemoForm() {
  const [formData, setFormData] = useState<DentalFormData>(initialFormData)
  const [currentSection, setCurrentSection] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const totalSections = 5

  const updateFormData = (field: keyof DentalFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleServiceChange = (service: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      services: checked ? [...prev.services, service] : prev.services.filter((s) => s !== service),
    }))
  }

  const sendToWhatsApp = (data: DentalFormData) => {
    const message = `🦷 *NUEVA SOLICITUD DE DEMO DENTAL*

👨‍⚕️ *Doctor:* ${data.doctorName}
🏥 *Clínica:* ${data.clinicName}
📱 *Teléfono:* ${data.phone}
📧 *Email:* ${data.email}

🔧 *Servicios que ofrece:*
${data.services.join(", ")}

🎯 *Especialidades:*
${data.specialties}

👥 *Pacientes objetivo:*
${data.targetPatients}

🌐 *Situación actual:*
${data.hasWebsite}

⚠️ *Desafíos actuales:*
${data.currentChallenges}

✅ *Funcionalidades deseadas:*
${data.onlineAppointments ? "• Citas online\n" : ""}${data.patientPortal ? "• Portal de pacientes\n" : ""}${data.beforeAfterGallery ? "• Galería antes/después\n" : ""}${data.emergencyContact ? "• Contacto de emergencia\n" : ""}

🎨 *Estilo preferido:*
${data.designStyle}

🎯 *Objetivos principales:*
${data.mainGoals}

---
Solicitud enviada desde el formulario de demo dental`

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
      alert("¡Solicitud enviada! Te contactaremos pronto para programar tu demo gratuita.")
    }, 1000)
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

  const renderProgressBar = () => (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-muted-foreground">
          Paso {currentSection} de {totalSections}
        </span>
        <span className="text-sm font-medium text-primary">
          {Math.round((currentSection / totalSections) * 100)}% completado
        </span>
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${(currentSection / totalSections) * 100}%` }}
        />
      </div>
    </div>
  )

  const renderSection = () => {
    switch (currentSection) {
      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Información Básica
              </CardTitle>
              <CardDescription>Cuéntanos sobre ti y tu práctica dental</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="doctorName">Nombre del Doctor *</Label>
                  <Input
                    id="doctorName"
                    value={formData.doctorName}
                    onChange={(e) => updateFormData("doctorName", e.target.value)}
                    placeholder="Dr. Juan Pérez"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clinicName">Nombre de la Clínica *</Label>
                  <Input
                    id="clinicName"
                    value={formData.clinicName}
                    onChange={(e) => updateFormData("clinicName", e.target.value)}
                    placeholder="Clínica Dental Sonrisa"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => updateFormData("phone", e.target.value)}
                    placeholder="+51 999 888 777"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    placeholder="doctor@clinica.com"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )

      case 2:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-primary" />
                Servicios Dentales
              </CardTitle>
              <CardDescription>¿Qué servicios ofreces en tu clínica?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>Selecciona los servicios que ofreces: *</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {dentalServices.map((service) => (
                    <div key={service} className="flex items-center space-x-2">
                      <Checkbox
                        id={service}
                        checked={formData.services.includes(service)}
                        onCheckedChange={(checked) => handleServiceChange(service, checked as boolean)}
                      />
                      <Label htmlFor={service}>{service}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialties">¿Tienes alguna especialidad o servicio único?</Label>
                <Textarea
                  id="specialties"
                  value={formData.specialties}
                  onChange={(e) => updateFormData("specialties", e.target.value)}
                  placeholder="Ej: Especialista en implantes, Odontología estética, Tratamientos con sedación..."
                  className="min-h-[100px]"
                />
              </div>
            </CardContent>
          </Card>
        )

      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Pacientes y Presencia Actual
              </CardTitle>
              <CardDescription>Cuéntanos sobre tus pacientes y situación actual</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="targetPatients">¿Qué tipo de pacientes atiendes principalmente? *</Label>
                <Textarea
                  id="targetPatients"
                  value={formData.targetPatients}
                  onChange={(e) => updateFormData("targetPatients", e.target.value)}
                  placeholder="Ej: Familias con niños, adultos jóvenes, pacientes de seguros, casos estéticos..."
                  className="min-h-[100px]"
                  required
                />
              </div>

              <div className="space-y-3">
                <Label>¿Actualmente tienes página web? *</Label>
                <RadioGroup value={formData.hasWebsite} onValueChange={(value) => updateFormData("hasWebsite", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes-good" id="web-yes-good" />
                    <Label htmlFor="web-yes-good">Sí, y funciona bien</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes-outdated" id="web-yes-outdated" />
                    <Label htmlFor="web-yes-outdated">Sí, pero está desactualizada</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="basic" id="web-basic" />
                    <Label htmlFor="web-basic">Solo redes sociales</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="web-no" />
                    <Label htmlFor="web-no">No tengo presencia digital</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="currentChallenges">¿Cuál es tu mayor desafío para atraer nuevos pacientes? *</Label>
                <Textarea
                  id="currentChallenges"
                  value={formData.currentChallenges}
                  onChange={(e) => updateFormData("currentChallenges", e.target.value)}
                  placeholder="Ej: Poca visibilidad online, competencia, pacientes no encuentran información..."
                  className="min-h-[100px]"
                  required
                />
              </div>
            </CardContent>
          </Card>
        )

      case 4:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                Funcionalidades Deseadas
              </CardTitle>
              <CardDescription>¿Qué funciones te gustaría tener en tu página web?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="onlineAppointments"
                    checked={formData.onlineAppointments}
                    onCheckedChange={(checked) => updateFormData("onlineAppointments", checked)}
                  />
                  <Label htmlFor="onlineAppointments">Sistema de citas online</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="patientPortal"
                    checked={formData.patientPortal}
                    onCheckedChange={(checked) => updateFormData("patientPortal", checked)}
                  />
                  <Label htmlFor="patientPortal">Portal de pacientes (historial, resultados)</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="beforeAfterGallery"
                    checked={formData.beforeAfterGallery}
                    onCheckedChange={(checked) => updateFormData("beforeAfterGallery", checked)}
                  />
                  <Label htmlFor="beforeAfterGallery">Galería de casos antes/después</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="emergencyContact"
                    checked={formData.emergencyContact}
                    onCheckedChange={(checked) => updateFormData("emergencyContact", checked)}
                  />
                  <Label htmlFor="emergencyContact">Contacto de emergencias</Label>
                </div>
              </div>

              <div className="space-y-3">
                <Label>¿Qué estilo prefieres para tu página web? *</Label>
                <RadioGroup
                  value={formData.designStyle}
                  onValueChange={(value) => updateFormData("designStyle", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="modern-clean" id="style-modern" />
                    <Label htmlFor="style-modern">Moderno y minimalista</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="professional" id="style-professional" />
                    <Label htmlFor="style-professional">Profesional y confiable</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="warm-friendly" id="style-warm" />
                    <Label htmlFor="style-warm">Cálido y familiar</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="luxury" id="style-luxury" />
                    <Label htmlFor="style-luxury">Elegante y premium</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        )

      case 5:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-primary" />
                Objetivos y Expectativas
              </CardTitle>
              <CardDescription>¿Qué esperas lograr con tu nueva página web?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="mainGoals">¿Cuáles son tus principales objetivos? *</Label>
                <Textarea
                  id="mainGoals"
                  value={formData.mainGoals}
                  onChange={(e) => updateFormData("mainGoals", e.target.value)}
                  placeholder="Ej: Atraer 20 pacientes nuevos por mes, mostrar profesionalismo, facilitar agendamiento de citas..."
                  className="min-h-[120px]"
                  required
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-medium mb-2 text-blue-900">🎉 ¡Perfecto!</h4>
                <p className="text-sm text-blue-700">
                  Con esta información crearemos una demo personalizada de tu página web dental. Te contactaremos en las
                  próximas 24 horas para mostrarte cómo se vería tu nueva presencia digital.
                </p>
              </div>
            </CardContent>
          </Card>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Demo Gratuita - Página Web Dental</h1>
        <p className="text-muted-foreground">
          Completa este breve formulario y te mostraremos cómo se vería tu página web profesional
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {renderProgressBar()}
        {renderSection()}

        <div className="flex justify-between items-center pt-6">
          <Button type="button" variant="outline" onClick={prevSection} disabled={currentSection === 1}>
            Anterior
          </Button>

          <div className="flex gap-2">
            {Array.from({ length: totalSections }, (_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i + 1 <= currentSection ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>

          {currentSection < totalSections ? (
            <Button type="button" onClick={nextSection}>
              Siguiente
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting} className="flex items-center gap-2">
              <Send className="h-4 w-4" />
              {isSubmitting ? "Enviando..." : "Solicitar Demo"}
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
