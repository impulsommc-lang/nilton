"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Send, Building2, User, MessageSquare, CheckCircle } from "lucide-react"

interface QuoteFormProps {
  isOpen: boolean
  onClose: () => void
}

export function QuoteForm({ isOpen, onClose }: QuoteFormProps) {
  const [formData, setFormData] = useState({
    // Información personal
    fullName: "",
    company: "",
    position: "",
    phone: "",
    email: "",

    // Información del proyecto
    projectType: "",
    monthlyVolume: "",
    urgency: "",
    budget: "",
    paymentPreference: "",

    // Información adicional
    currentEquipment: "",
    specificRequirements: "",
    comments: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Create WhatsApp message with form data
    const message = `
🏭 *SOLICITUD DE COTIZACIÓN - GUILLOTINA AMADA S-2532*

👤 *INFORMACIÓN PERSONAL:*
• Nombre: ${formData.fullName}
• Empresa: ${formData.company}
• Cargo: ${formData.position}
• Teléfono: ${formData.phone}
• Email: ${formData.email}

🔧 *INFORMACIÓN DEL PROYECTO:*
• Tipo de trabajo: ${formData.projectType}
• Volumen mensual: ${formData.monthlyVolume}
• Urgencia: ${formData.urgency}
• Presupuesto: ${formData.budget}
• Forma de pago: ${formData.paymentPreference}

📋 *INFORMACIÓN ADICIONAL:*
• Equipo actual: ${formData.currentEquipment || "No especificado"}
• Requerimientos específicos: ${formData.specificRequirements || "No especificado"}
• Comentarios: ${formData.comments || "Ninguno"}

💰 *PRODUCTO DE INTERÉS:*
Guillotina Hidráulica AMADA S-2532 - USD $9,500 + IGV
    `.trim()

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/51995997196?text=${encodedMessage}`, "_blank")

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      onClose()
      setFormData({
        fullName: "",
        company: "",
        position: "",
        phone: "",
        email: "",
        projectType: "",
        monthlyVolume: "",
        urgency: "",
        budget: "",
        paymentPreference: "",
        currentEquipment: "",
        specificRequirements: "",
        comments: "",
      })
    }, 3000)
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <Card className="shadow-2xl border-2 border-primary/20 bg-white">
            <CardHeader className="bg-gradient-to-r from-[#C1121F] to-[#A00E1A] text-white relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="absolute right-4 top-4 text-white hover:bg-white/20 h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>

              <div className="pr-12">
                <CardTitle className="text-2xl md:text-3xl font-bold mb-2">Solicitar Cotización</CardTitle>
                <p className="text-white/90 text-lg">Guillotina Hidráulica AMADA S-2532 - USD $9,500 + IGV</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    Garantía 6 meses
                  </Badge>
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    Financiamiento disponible
                  </Badge>
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    Entrega inmediata
                  </Badge>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-8">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">¡Cotización enviada exitosamente!</h3>
                  <p className="text-gray-600 text-lg mb-6">
                    Hemos recibido tu solicitud y te contactaremos en las próximas 2 horas.
                  </p>
                  <p className="text-sm text-gray-500">
                    También se ha abierto WhatsApp con tu información para una respuesta más rápida.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Información Personal */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-4">
                      <User className="h-6 w-6 text-[#C1121F]" />
                      <h3 className="text-xl font-bold text-gray-900">Información Personal</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="fullName" className="text-sm font-semibold text-gray-700">
                          Nombre completo *
                        </Label>
                        <Input
                          id="fullName"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange("fullName", e.target.value)}
                          placeholder="Ej: Juan Carlos Pérez"
                          required
                          className="h-12 border-2 border-gray-200 focus:border-[#C1121F] transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm font-semibold text-gray-700">
                          Empresa *
                        </Label>
                        <Input
                          id="company"
                          value={formData.company}
                          onChange={(e) => handleInputChange("company", e.target.value)}
                          placeholder="Ej: Metalúrgica Industrial SAC"
                          required
                          className="h-12 border-2 border-gray-200 focus:border-[#C1121F] transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="position" className="text-sm font-semibold text-gray-700">
                          Cargo
                        </Label>
                        <Input
                          id="position"
                          value={formData.position}
                          onChange={(e) => handleInputChange("position", e.target.value)}
                          placeholder="Ej: Gerente de Producción"
                          className="h-12 border-2 border-gray-200 focus:border-[#C1121F] transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-semibold text-gray-700">
                          Teléfono *
                        </Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="Ej: +51 999 888 777"
                          required
                          className="h-12 border-2 border-gray-200 focus:border-[#C1121F] transition-colors"
                        />
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                          Email *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="Ej: gerencia@empresa.com"
                          required
                          className="h-12 border-2 border-gray-200 focus:border-[#C1121F] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Información del Proyecto */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Building2 className="h-6 w-6 text-[#C1121F]" />
                      <h3 className="text-xl font-bold text-gray-900">Información del Proyecto</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="projectType" className="text-sm font-semibold text-gray-700">
                          Tipo de trabajo principal *
                        </Label>
                        <Select
                          value={formData.projectType}
                          onValueChange={(value) => handleInputChange("projectType", value)}
                        >
                          <SelectTrigger className="h-12 border-2 border-gray-200 focus:border-[#C1121F]">
                            <SelectValue placeholder="Selecciona el tipo de trabajo" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="corte-laminas">Corte de láminas metálicas</SelectItem>
                            <SelectItem value="fabricacion-estructuras">Fabricación de estructuras</SelectItem>
                            <SelectItem value="talleres-mecanicos">Talleres mecánicos</SelectItem>
                            <SelectItem value="construccion-metalica">Construcción metálica</SelectItem>
                            <SelectItem value="carpinteria-metalica">Carpintería metálica</SelectItem>
                            <SelectItem value="otro">Otro (especificar en comentarios)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="monthlyVolume" className="text-sm font-semibold text-gray-700">
                          Volumen de trabajo mensual *
                        </Label>
                        <Select
                          value={formData.monthlyVolume}
                          onValueChange={(value) => handleInputChange("monthlyVolume", value)}
                        >
                          <SelectTrigger className="h-12 border-2 border-gray-200 focus:border-[#C1121F]">
                            <SelectValue placeholder="Selecciona el volumen" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="bajo">Bajo (1-50 cortes/mes)</SelectItem>
                            <SelectItem value="medio">Medio (51-200 cortes/mes)</SelectItem>
                            <SelectItem value="alto">Alto (201-500 cortes/mes)</SelectItem>
                            <SelectItem value="muy-alto">Muy alto (+500 cortes/mes)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="urgency" className="text-sm font-semibold text-gray-700">
                          Urgencia de adquisición *
                        </Label>
                        <Select value={formData.urgency} onValueChange={(value) => handleInputChange("urgency", value)}>
                          <SelectTrigger className="h-12 border-2 border-gray-200 focus:border-[#C1121F]">
                            <SelectValue placeholder="¿Cuándo necesitas la máquina?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="inmediata">Inmediata (esta semana)</SelectItem>
                            <SelectItem value="1-mes">En 1 mes</SelectItem>
                            <SelectItem value="2-3-meses">En 2-3 meses</SelectItem>
                            <SelectItem value="6-meses">En 6 meses</SelectItem>
                            <SelectItem value="evaluando">Solo evaluando opciones</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="budget" className="text-sm font-semibold text-gray-700">
                          Presupuesto disponible *
                        </Label>
                        <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                          <SelectTrigger className="h-12 border-2 border-gray-200 focus:border-[#C1121F]">
                            <SelectValue placeholder="Rango de presupuesto" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="exacto">USD $9,500 (precio exacto)</SelectItem>
                            <SelectItem value="flexible">USD $8,000 - $12,000</SelectItem>
                            <SelectItem value="mayor">USD $12,000 - $15,000</SelectItem>
                            <SelectItem value="negociable">Negociable según condiciones</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="paymentPreference" className="text-sm font-semibold text-gray-700">
                          Forma de pago preferida *
                        </Label>
                        <Select
                          value={formData.paymentPreference}
                          onValueChange={(value) => handleInputChange("paymentPreference", value)}
                        >
                          <SelectTrigger className="h-12 border-2 border-gray-200 focus:border-[#C1121F]">
                            <SelectValue placeholder="¿Cómo prefieres pagar?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="contado">Pago al contado (descuento disponible)</SelectItem>
                            <SelectItem value="financiamiento-3">Financiamiento 3 meses</SelectItem>
                            <SelectItem value="financiamiento-6">Financiamiento 6 meses</SelectItem>
                            <SelectItem value="leasing">Leasing empresarial</SelectItem>
                            <SelectItem value="consultar">Consultar otras opciones</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Información Adicional */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-4">
                      <MessageSquare className="h-6 w-6 text-[#C1121F]" />
                      <h3 className="text-xl font-bold text-gray-900">Información Adicional</h3>
                    </div>

                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="currentEquipment" className="text-sm font-semibold text-gray-700">
                          ¿Qué equipo usas actualmente?
                        </Label>
                        <Input
                          id="currentEquipment"
                          value={formData.currentEquipment}
                          onChange={(e) => handleInputChange("currentEquipment", e.target.value)}
                          placeholder="Ej: Guillotina manual, sierra circular, etc."
                          className="h-12 border-2 border-gray-200 focus:border-[#C1121F] transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="specificRequirements" className="text-sm font-semibold text-gray-700">
                          Requerimientos específicos
                        </Label>
                        <Textarea
                          id="specificRequirements"
                          value={formData.specificRequirements}
                          onChange={(e) => handleInputChange("specificRequirements", e.target.value)}
                          placeholder="Ej: Necesito cortar acero inoxidable de 3mm, requiero instalación, etc."
                          className="min-h-[100px] border-2 border-gray-200 focus:border-[#C1121F] transition-colors resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="comments" className="text-sm font-semibold text-gray-700">
                          Comentarios adicionales
                        </Label>
                        <Textarea
                          id="comments"
                          value={formData.comments}
                          onChange={(e) => handleInputChange("comments", e.target.value)}
                          placeholder="Cualquier información adicional que consideres importante..."
                          className="min-h-[100px] border-2 border-gray-200 focus:border-[#C1121F] transition-colors resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6 border-t border-gray-200">
                    <Button
                      type="submit"
                      disabled={
                        isSubmitting ||
                        !formData.fullName ||
                        !formData.company ||
                        !formData.phone ||
                        !formData.email ||
                        !formData.projectType ||
                        !formData.monthlyVolume ||
                        !formData.urgency ||
                        !formData.budget ||
                        !formData.paymentPreference
                      }
                      className="w-full bg-gradient-to-r from-[#C1121F] to-[#A00E1A] hover:from-[#A00E1A] hover:to-[#8B0C16] text-white font-bold py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-3">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Enviando cotización...
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <Send className="h-5 w-5" />
                          Solicitar Cotización Personalizada
                        </div>
                      )}
                    </Button>

                    <p className="text-center text-sm text-gray-500 mt-4">
                      Al enviar este formulario, también se abrirá WhatsApp con tu información para una respuesta más
                      rápida.
                    </p>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
