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
import { Badge } from "@/components/ui/badge"
import {
  Stethoscope,
  User,
  Users,
  Globe,
  Palette,
  Send,
  Star,
  Shield,
  Award,
  CheckCircle,
  Sparkles,
} from "lucide-react"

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

export function PremiumDentalForm() {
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
    const message = `🦷 *NUEVA SOLICITUD DE DEMO DENTAL PREMIUM*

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

💰 *PRECIO ESPECIAL: S/. 499 soles si aprueba la demo*

---
Solicitud enviada desde el formulario premium dental`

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
    <div className="mb-8 animate-fade-in-up">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-primary">
            Paso {currentSection} de {totalSections}
          </span>
        </div>
        <Badge variant="secondary" className="bg-primary text-primary-foreground border-primary">
          {Math.round((currentSection / totalSections) * 100)}% completado
        </Badge>
      </div>
      <div className="w-full bg-muted/50 rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-500 ease-out animate-pulse-green"
          style={{ width: `${(currentSection / totalSections) * 100}%` }}
        />
      </div>
    </div>
  )

  const renderSection = () => {
    switch (currentSection) {
      case 1:
        return (
          <Card className="premium-card-gradient border-primary/20 animate-fade-in-up">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <User className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold text-balance">Información Básica</CardTitle>
              <CardDescription className="text-lg text-pretty">
                Cuéntanos sobre ti y tu práctica dental profesional
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="doctorName" className="text-sm font-semibold text-foreground">
                    Nombre del Doctor *
                  </Label>
                  <Input
                    id="doctorName"
                    value={formData.doctorName}
                    onChange={(e) => updateFormData("doctorName", e.target.value)}
                    placeholder="Dr. Juan Pérez"
                    className="premium-input-focus h-12 text-base"
                    required
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="clinicName" className="text-sm font-semibold text-foreground">
                    Nombre de la Clínica *
                  </Label>
                  <Input
                    id="clinicName"
                    value={formData.clinicName}
                    onChange={(e) => updateFormData("clinicName", e.target.value)}
                    placeholder="Clínica Dental Sonrisa"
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
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    placeholder="doctor@clinica.com"
                    className="premium-input-focus h-12 text-base"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 pt-4 border-t border-primary/10">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4 text-primary" />
                  <span>100% Seguro</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Award className="h-4 w-4 text-primary" />
                  <span>Profesional</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 text-primary" />
                  <span>Premium</span>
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
                <Stethoscope className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold text-balance">Servicios Dentales</CardTitle>
              <CardDescription className="text-lg text-pretty">
                ¿Qué servicios especializados ofreces en tu clínica?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-6">
                <Label className="text-base font-semibold text-foreground">
                  Selecciona los servicios que ofreces: *
                </Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dentalServices.map((service) => (
                    <div
                      key={service}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors"
                    >
                      <Checkbox
                        id={service}
                        checked={formData.services.includes(service)}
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

              <div className="space-y-3">
                <Label htmlFor="specialties" className="text-base font-semibold text-foreground">
                  ¿Tienes alguna especialidad o servicio único?
                </Label>
                <Textarea
                  id="specialties"
                  value={formData.specialties}
                  onChange={(e) => updateFormData("specialties", e.target.value)}
                  placeholder="Ej: Especialista en implantes, Odontología estética, Tratamientos con sedación..."
                  className="premium-input-focus min-h-[120px] text-base resize-none"
                />
              </div>
            </CardContent>
          </Card>
        )

      case 3:
        return (
          <Card className="premium-card-gradient border-primary/20 animate-fade-in-up">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold text-balance">Pacientes y Presencia Actual</CardTitle>
              <CardDescription className="text-lg text-pretty">
                Cuéntanos sobre tus pacientes y situación digital actual
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-3">
                <Label htmlFor="targetPatients" className="text-base font-semibold text-foreground">
                  ¿Qué tipo de pacientes atiendes principalmente? *
                </Label>
                <Textarea
                  id="targetPatients"
                  value={formData.targetPatients}
                  onChange={(e) => updateFormData("targetPatients", e.target.value)}
                  placeholder="Ej: Familias con niños, adultos jóvenes, pacientes de seguros, casos estéticos..."
                  className="premium-input-focus min-h-[120px] text-base resize-none"
                  required
                />
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold text-foreground">¿Actualmente tienes página web? *</Label>
                <RadioGroup
                  value={formData.hasWebsite}
                  onValueChange={(value) => updateFormData("hasWebsite", value)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="yes-good" id="web-yes-good" className="border-primary text-primary" />
                    <Label htmlFor="web-yes-good" className="text-sm font-medium cursor-pointer">
                      Sí, y funciona bien
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem
                      value="yes-outdated"
                      id="web-yes-outdated"
                      className="border-primary text-primary"
                    />
                    <Label htmlFor="web-yes-outdated" className="text-sm font-medium cursor-pointer">
                      Sí, pero está desactualizada
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="basic" id="web-basic" className="border-primary text-primary" />
                    <Label htmlFor="web-basic" className="text-sm font-medium cursor-pointer">
                      Solo redes sociales
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="no" id="web-no" className="border-primary text-primary" />
                    <Label htmlFor="web-no" className="text-sm font-medium cursor-pointer">
                      No tengo presencia digital
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label htmlFor="currentChallenges" className="text-base font-semibold text-foreground">
                  ¿Cuál es tu mayor desafío para atraer nuevos pacientes? *
                </Label>
                <Textarea
                  id="currentChallenges"
                  value={formData.currentChallenges}
                  onChange={(e) => updateFormData("currentChallenges", e.target.value)}
                  placeholder="Ej: Poca visibilidad online, competencia, pacientes no encuentran información..."
                  className="premium-input-focus min-h-[120px] text-base resize-none"
                  required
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
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold text-balance">Funcionalidades Premium</CardTitle>
              <CardDescription className="text-lg text-pretty">
                ¿Qué funciones avanzadas te gustaría tener en tu página web?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-5">
                <div className="flex items-center space-x-4 p-4 rounded-lg border border-primary/20 hover:bg-primary/5 transition-colors">
                  <Checkbox
                    id="onlineAppointments"
                    checked={formData.onlineAppointments}
                    onCheckedChange={(checked) => updateFormData("onlineAppointments", checked)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <div className="flex-1">
                    <Label htmlFor="onlineAppointments" className="text-base font-medium cursor-pointer">
                      Sistema de citas online
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">Permite a tus pacientes agendar citas 24/7</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 rounded-lg border border-primary/20 hover:bg-primary/5 transition-colors">
                  <Checkbox
                    id="patientPortal"
                    checked={formData.patientPortal}
                    onCheckedChange={(checked) => updateFormData("patientPortal", checked)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <div className="flex-1">
                    <Label htmlFor="patientPortal" className="text-base font-medium cursor-pointer">
                      Portal de pacientes
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">Acceso a historial médico y resultados</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 rounded-lg border border-primary/20 hover:bg-primary/5 transition-colors">
                  <Checkbox
                    id="beforeAfterGallery"
                    checked={formData.beforeAfterGallery}
                    onCheckedChange={(checked) => updateFormData("beforeAfterGallery", checked)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <div className="flex-1">
                    <Label htmlFor="beforeAfterGallery" className="text-base font-medium cursor-pointer">
                      Galería de casos antes/después
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">Muestra tus mejores resultados</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 rounded-lg border border-primary/20 hover:bg-primary/5 transition-colors">
                  <Checkbox
                    id="emergencyContact"
                    checked={formData.emergencyContact}
                    onCheckedChange={(checked) => updateFormData("emergencyContact", checked)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <div className="flex-1">
                    <Label htmlFor="emergencyContact" className="text-base font-medium cursor-pointer">
                      Contacto de emergencias
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">Línea directa para urgencias dentales</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold text-foreground">
                  ¿Qué estilo prefieres para tu página web? *
                </Label>
                <RadioGroup
                  value={formData.designStyle}
                  onValueChange={(value) => updateFormData("designStyle", value)}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="modern-clean" id="style-modern" className="border-primary text-primary" />
                    <Label htmlFor="style-modern" className="text-sm font-medium cursor-pointer">
                      Moderno y minimalista
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem
                      value="professional"
                      id="style-professional"
                      className="border-primary text-primary"
                    />
                    <Label htmlFor="style-professional" className="text-sm font-medium cursor-pointer">
                      Profesional y confiable
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="warm-friendly" id="style-warm" className="border-primary text-primary" />
                    <Label htmlFor="style-warm" className="text-sm font-medium cursor-pointer">
                      Cálido y familiar
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary/5 transition-colors">
                    <RadioGroupItem value="luxury" id="style-luxury" className="border-primary text-primary" />
                    <Label htmlFor="style-luxury" className="text-sm font-medium cursor-pointer">
                      Elegante y premium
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
                <Palette className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold text-balance">Objetivos y Expectativas</CardTitle>
              <CardDescription className="text-lg text-pretty">
                ¿Qué esperas lograr con tu nueva página web profesional?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-3">
                <Label htmlFor="mainGoals" className="text-base font-semibold text-foreground">
                  ¿Cuáles son tus principales objetivos? *
                </Label>
                <Textarea
                  id="mainGoals"
                  value={formData.mainGoals}
                  onChange={(e) => updateFormData("mainGoals", e.target.value)}
                  placeholder="Ej: Atraer 20 pacientes nuevos por mes, mostrar profesionalismo, facilitar agendamiento de citas..."
                  className="premium-input-focus min-h-[140px] text-base resize-none"
                  required
                />
              </div>

              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-xl border border-primary/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-2 text-primary">🎉 ¡Oferta Especial!</h4>
                    <p className="text-sm text-foreground/80 mb-3">
                      Con esta información crearemos una demo personalizada de tu página web dental. Te contactaremos en
                      las próximas 24 horas para mostrarte cómo se vería tu nueva presencia digital profesional.
                    </p>
                    <div className="bg-white/80 p-4 rounded-lg border border-primary/30">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Si te gusta la demo, puedes contratarlo por:</p>
                          <p className="text-2xl font-bold text-primary">Solo S/. 499 soles</p>
                        </div>
                        <Badge className="bg-secondary text-secondary-foreground">Precio Especial</Badge>
                      </div>
                    </div>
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

  return (
    <div className="min-h-screen premium-gradient">
      <div className="max-w-3xl mx-auto p-6 py-12">
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <Star className="h-4 w-4" />
            Demo Premium Gratuita
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Página Web Dental Profesional
          </h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Completa este formulario y te mostraremos cómo se vería tu página web profesional que atraerá más pacientes
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {renderProgressBar()}
          {renderSection()}

          <div className="flex justify-between items-center pt-8 border-t border-primary/10">
            <Button
              type="button"
              variant="outline"
              onClick={prevSection}
              disabled={currentSection === 1}
              className="premium-button-hover border-primary/20 hover:border-primary/40 bg-transparent"
            >
              Anterior
            </Button>

            <div className="flex gap-2">
              {Array.from({ length: totalSections }, (_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i + 1 <= currentSection ? "bg-primary shadow-lg" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>

            {currentSection < totalSections ? (
              <Button
                type="button"
                onClick={nextSection}
                className="premium-button-hover bg-primary hover:bg-primary/90"
              >
                Siguiente
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={isSubmitting}
                className="premium-button-hover bg-primary hover:bg-primary/90 flex items-center gap-2 px-8"
              >
                <Send className="h-4 w-4" />
                {isSubmitting ? "Enviando..." : "Solicitar Demo"}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
