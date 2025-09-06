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
import { CheckCircle, Globe, Users, Target, Palette, Code, Clock, Send } from "lucide-react"

interface FormData {
  // Sección 1 - Objetivo del proyecto
  projectObjective: string
  projectReason: string

  // Sección 2 - Información de la empresa
  companyName: string
  businessType: string
  mission: string
  vision: string
  values: string
  mainServices: string
  hasLogo: string

  // Sección 3 - Público objetivo
  targetAudience: string
  customerBehavior: string

  // Sección 4 - Competencia
  competitor1: string
  competitor2: string
  competitor3: string
  competitorLikes: string
  competitorDislikes: string

  // Sección 5 - Funcionalidades deseadas
  onlineStore: boolean
  paymentMethods: string[]
  liveChat: boolean
  whatsappIntegration: boolean
  contactForms: boolean
  maps: boolean

  // Sección 6 - Estética y diseño
  designReferences: string
  avoidStyles: string

  // Sección 7 - Estructura del sitio
  siteStructure: string

  // Sección 8 - Contenido
  hasContent: string
  needsContentSupport: string
  hasLegalPolicies: string

  // Sección 9 - Aspectos técnicos
  hasHostingDomain: string
  needsTechnicalSetup: string

  // Sección 10 - Plazos y expectativas
  expectations: string
}

const initialFormData: FormData = {
  projectObjective: "",
  projectReason: "",
  companyName: "",
  businessType: "",
  mission: "",
  vision: "",
  values: "",
  mainServices: "",
  hasLogo: "",
  targetAudience: "",
  customerBehavior: "",
  competitor1: "",
  competitor2: "",
  competitor3: "",
  competitorLikes: "",
  competitorDislikes: "",
  onlineStore: false,
  paymentMethods: [],
  liveChat: false,
  whatsappIntegration: false,
  contactForms: false,
  maps: false,
  designReferences: "",
  avoidStyles: "",
  siteStructure: "",
  hasContent: "",
  needsContentSupport: "",
  hasLegalPolicies: "",
  hasHostingDomain: "",
  needsTechnicalSetup: "",
  expectations: "",
}

export function WebBriefForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [currentSection, setCurrentSection] = useState(1)
  const totalSections = 10

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handlePaymentMethodChange = (method: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      paymentMethods: checked ? [...prev.paymentMethods, method] : prev.paymentMethods.filter((m) => m !== method),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Aquí iría la lógica para enviar el formulario
    alert("¡Formulario enviado exitosamente! Nos pondremos en contacto contigo pronto.")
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
          Sección {currentSection} de {totalSections}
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
                <Target className="h-5 w-5 text-primary" />
                Objetivo del Proyecto
              </CardTitle>
              <CardDescription>Ayúdanos a entender el propósito principal de tu página web</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="projectObjective">¿Cuál es el verdadero objetivo de la página web? *</Label>
                <Textarea
                  id="projectObjective"
                  placeholder="Ej: Generar leads, vender productos online, mostrar portafolio, etc."
                  value={formData.projectObjective}
                  onChange={(e) => updateFormData("projectObjective", e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectReason">¿Por qué desea crearla en este momento? *</Label>
                <Textarea
                  id="projectReason"
                  placeholder="Ej: Expansión del negocio, competencia digital, nueva línea de productos, etc."
                  value={formData.projectReason}
                  onChange={(e) => updateFormData("projectReason", e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
            </CardContent>
          </Card>
        )

      case 2:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                Información de la Empresa
              </CardTitle>
              <CardDescription>Cuéntanos sobre tu empresa y su identidad</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Nombre de la empresa *</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => updateFormData("companyName", e.target.value)}
                    placeholder="Nombre de tu empresa"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessType">Giro o actividad *</Label>
                  <Input
                    id="businessType"
                    value={formData.businessType}
                    onChange={(e) => updateFormData("businessType", e.target.value)}
                    placeholder="Ej: Restaurante, Consultoría, E-commerce"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mission">Misión</Label>
                <Textarea
                  id="mission"
                  value={formData.mission}
                  onChange={(e) => updateFormData("mission", e.target.value)}
                  placeholder="La misión de tu empresa (opcional)"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vision">Visión</Label>
                <Textarea
                  id="vision"
                  value={formData.vision}
                  onChange={(e) => updateFormData("vision", e.target.value)}
                  placeholder="La visión de tu empresa (opcional)"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="values">Valores</Label>
                <Textarea
                  id="values"
                  value={formData.values}
                  onChange={(e) => updateFormData("values", e.target.value)}
                  placeholder="Los valores de tu empresa (opcional)"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mainServices">Servicios/productos principales *</Label>
                <Textarea
                  id="mainServices"
                  value={formData.mainServices}
                  onChange={(e) => updateFormData("mainServices", e.target.value)}
                  placeholder="Describe tus principales servicios o productos"
                  className="min-h-[100px]"
                />
              </div>

              <div className="space-y-3">
                <Label>¿Cuenta con logotipo e identidad visual? *</Label>
                <RadioGroup value={formData.hasLogo} onValueChange={(value) => updateFormData("hasLogo", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="logo-yes" />
                    <Label htmlFor="logo-yes">Sí, tengo logotipo y manual de marca</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="partial" id="logo-partial" />
                    <Label htmlFor="logo-partial">Solo tengo logotipo</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="logo-no" />
                    <Label htmlFor="logo-no">No, necesito ayuda con el diseño</Label>
                  </div>
                </RadioGroup>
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
                Público Objetivo
              </CardTitle>
              <CardDescription>Define a quién va dirigida tu página web</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="targetAudience">Descripción del público ideal *</Label>
                <Textarea
                  id="targetAudience"
                  value={formData.targetAudience}
                  onChange={(e) => updateFormData("targetAudience", e.target.value)}
                  placeholder="Edad, ubicación, nivel socioeconómico, intereses, hábitos de compra, etc."
                  className="min-h-[120px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customerBehavior">¿Cómo suelen buscar y contratar sus servicios/productos? *</Label>
                <Textarea
                  id="customerBehavior"
                  value={formData.customerBehavior}
                  onChange={(e) => updateFormData("customerBehavior", e.target.value)}
                  placeholder="Ej: Búsquedas en Google, redes sociales, recomendaciones, etc."
                  className="min-h-[100px]"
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
                <Target className="h-5 w-5 text-primary" />
                Competencia
              </CardTitle>
              <CardDescription>Analicemos a tu competencia para diferenciarte</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>Mencione 3 principales competidores *</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="competitor1">Competidor 1</Label>
                    <Input
                      id="competitor1"
                      value={formData.competitor1}
                      onChange={(e) => updateFormData("competitor1", e.target.value)}
                      placeholder="Nombre o sitio web"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="competitor2">Competidor 2</Label>
                    <Input
                      id="competitor2"
                      value={formData.competitor2}
                      onChange={(e) => updateFormData("competitor2", e.target.value)}
                      placeholder="Nombre o sitio web"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="competitor3">Competidor 3</Label>
                    <Input
                      id="competitor3"
                      value={formData.competitor3}
                      onChange={(e) => updateFormData("competitor3", e.target.value)}
                      placeholder="Nombre o sitio web"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="competitorLikes">¿Qué le gusta de sus páginas web? *</Label>
                <Textarea
                  id="competitorLikes"
                  value={formData.competitorLikes}
                  onChange={(e) => updateFormData("competitorLikes", e.target.value)}
                  placeholder="Elementos, funciones o diseños que le parecen atractivos"
                  className="min-h-[100px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="competitorDislikes">¿Qué no le gusta o qué mejoraría? *</Label>
                <Textarea
                  id="competitorDislikes"
                  value={formData.competitorDislikes}
                  onChange={(e) => updateFormData("competitorDislikes", e.target.value)}
                  placeholder="Aspectos que considera que se pueden mejorar"
                  className="min-h-[100px]"
                />
              </div>
            </CardContent>
          </Card>
        )

      case 5:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                Funcionalidades Deseadas
              </CardTitle>
              <CardDescription>Selecciona las funciones que necesitas en tu sitio web</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="onlineStore"
                    checked={formData.onlineStore}
                    onCheckedChange={(checked) => updateFormData("onlineStore", checked)}
                  />
                  <Label htmlFor="onlineStore">Tienda online</Label>
                </div>

                {formData.onlineStore && (
                  <div className="ml-6 space-y-3">
                    <Label>Métodos de pago deseados:</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {[
                        "Tarjeta de crédito/débito",
                        "Transferencia bancaria",
                        "PayPal",
                        "Efectivo contra entrega",
                        "Mercado Pago",
                        "Stripe",
                      ].map((method) => (
                        <div key={method} className="flex items-center space-x-2">
                          <Checkbox
                            id={method}
                            checked={formData.paymentMethods.includes(method)}
                            onCheckedChange={(checked) => handlePaymentMethodChange(method, checked as boolean)}
                          />
                          <Label htmlFor={method}>{method}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="liveChat"
                    checked={formData.liveChat}
                    onCheckedChange={(checked) => updateFormData("liveChat", checked)}
                  />
                  <Label htmlFor="liveChat">Chat en vivo</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="whatsappIntegration"
                    checked={formData.whatsappIntegration}
                    onCheckedChange={(checked) => updateFormData("whatsappIntegration", checked)}
                  />
                  <Label htmlFor="whatsappIntegration">Integración con WhatsApp</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="contactForms"
                    checked={formData.contactForms}
                    onCheckedChange={(checked) => updateFormData("contactForms", checked)}
                  />
                  <Label htmlFor="contactForms">Formularios de contacto</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="maps"
                    checked={formData.maps}
                    onCheckedChange={(checked) => updateFormData("maps", checked)}
                  />
                  <Label htmlFor="maps">Mapas (ubicación)</Label>
                </div>
              </div>
            </CardContent>
          </Card>
        )

      case 6:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-primary" />
                Estética y Diseño
              </CardTitle>
              <CardDescription>Define el estilo visual de tu página web</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="designReferences">¿Tiene alguna referencia visual de páginas que le gustan?</Label>
                <Textarea
                  id="designReferences"
                  value={formData.designReferences}
                  onChange={(e) => updateFormData("designReferences", e.target.value)}
                  placeholder="Comparta URLs o describa el estilo que le gusta (moderno, minimalista, colorido, etc.)"
                  className="min-h-[100px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="avoidStyles">¿Hay estilos o elementos que desea evitar?</Label>
                <Textarea
                  id="avoidStyles"
                  value={formData.avoidStyles}
                  onChange={(e) => updateFormData("avoidStyles", e.target.value)}
                  placeholder="Elementos, colores o estilos que no desea en su sitio web"
                  className="min-h-[100px]"
                />
              </div>
            </CardContent>
          </Card>
        )

      case 7:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" />
                Estructura del Sitio
              </CardTitle>
              <CardDescription>Define las secciones principales de tu sitio web</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="siteStructure">¿Qué secciones debe tener? *</Label>
                <Textarea
                  id="siteStructure"
                  value={formData.siteStructure}
                  onChange={(e) => updateFormData("siteStructure", e.target.value)}
                  placeholder="Ej: Inicio, Nosotros, Servicios, Productos, Blog, Contacto, etc."
                  className="min-h-[120px]"
                />
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-medium mb-2">Secciones comunes sugeridas:</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Inicio",
                    "Nosotros",
                    "Servicios",
                    "Productos",
                    "Portafolio",
                    "Blog",
                    "Testimonios",
                    "Contacto",
                    "FAQ",
                  ].map((section) => (
                    <Badge key={section} variant="secondary">
                      {section}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )

      case 8:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                Contenido
              </CardTitle>
              <CardDescription>Información sobre el contenido de tu sitio web</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>¿Cuenta con textos, imágenes y fotos propias? *</Label>
                <RadioGroup value={formData.hasContent} onValueChange={(value) => updateFormData("hasContent", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="complete" id="content-complete" />
                    <Label htmlFor="content-complete">Sí, tengo todo el contenido listo</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="partial" id="content-partial" />
                    <Label htmlFor="content-partial">Tengo algunos textos e imágenes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="none" id="content-none" />
                    <Label htmlFor="content-none">No tengo contenido preparado</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>¿Requiere apoyo para crear contenido? *</Label>
                <RadioGroup
                  value={formData.needsContentSupport}
                  onValueChange={(value) => updateFormData("needsContentSupport", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="support-yes" />
                    <Label htmlFor="support-yes">Sí, necesito ayuda con textos e imágenes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="partial" id="support-partial" />
                    <Label htmlFor="support-partial">Solo necesito ayuda con algunos elementos</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="support-no" />
                    <Label htmlFor="support-no">No, me haré cargo del contenido</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>¿Tiene políticas legales (privacidad, términos y condiciones)? *</Label>
                <RadioGroup
                  value={formData.hasLegalPolicies}
                  onValueChange={(value) => updateFormData("hasLegalPolicies", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="legal-yes" />
                    <Label htmlFor="legal-yes">Sí, las tengo preparadas</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="need-help" id="legal-help" />
                    <Label htmlFor="legal-help">Necesito ayuda para crearlas</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="legal-no" />
                    <Label htmlFor="legal-no">No las necesito por ahora</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        )

      case 9:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                Aspectos Técnicos
              </CardTitle>
              <CardDescription>Información sobre hosting, dominio y configuración técnica</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>¿Ya cuenta con hosting y dominio? *</Label>
                <RadioGroup
                  value={formData.hasHostingDomain}
                  onValueChange={(value) => updateFormData("hasHostingDomain", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="both" id="hosting-both" />
                    <Label htmlFor="hosting-both">Sí, tengo hosting y dominio</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="domain-only" id="hosting-domain" />
                    <Label htmlFor="hosting-domain">Solo tengo el dominio</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="hosting-only" id="hosting-hosting" />
                    <Label htmlFor="hosting-hosting">Solo tengo el hosting</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="none" id="hosting-none" />
                    <Label htmlFor="hosting-none">No tengo ninguno</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>¿Necesita que se los proporcione o configuremos? *</Label>
                <RadioGroup
                  value={formData.needsTechnicalSetup}
                  onValueChange={(value) => updateFormData("needsTechnicalSetup", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="full-service" id="tech-full" />
                    <Label htmlFor="tech-full">Sí, necesito servicio completo</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="configuration" id="tech-config" />
                    <Label htmlFor="tech-config">Solo necesito configuración</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="recommendations" id="tech-recommendations" />
                    <Label htmlFor="tech-recommendations">Solo necesito recomendaciones</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="none" id="tech-none" />
                    <Label htmlFor="tech-none">No necesito ayuda técnica</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        )

      case 10:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Plazos y Expectativas
              </CardTitle>
              <CardDescription>Define tus expectativas y objetivos a corto plazo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="expectations">¿Qué espera obtener de la página web en los primeros meses? *</Label>
                <Textarea
                  id="expectations"
                  value={formData.expectations}
                  onChange={(e) => updateFormData("expectations", e.target.value)}
                  placeholder="Ej: Aumentar ventas en 30%, generar 50 leads mensuales, mejorar presencia online, etc."
                  className="min-h-[120px]"
                />
              </div>

              <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
                <h4 className="font-medium mb-2 text-accent-foreground">¡Casi terminamos!</h4>
                <p className="text-sm text-muted-foreground">
                  Revisa toda la información antes de enviar el formulario. Nos pondremos en contacto contigo en las
                  próximas 24 horas para discutir tu proyecto.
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
          <Button type="submit" className="flex items-center gap-2">
            <Send className="h-4 w-4" />
            Enviar Brief
          </Button>
        )}
      </div>
    </form>
  )
}
