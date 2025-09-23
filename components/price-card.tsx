"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, MapPin, Shield, Clock, CheckCircle, Star } from "lucide-react"

export function PriceCard() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      "Hola, me interesa cotizar la Guillotina Hidráulica AMADA S-2532. ¿Podrían enviarme más detalles?",
    )
    window.open(`https://wa.me/51960639250?text=${message}`, "_blank")
  }

  const handleLocationClick = () => {
    window.open("https://maps.google.com", "_blank")
  }

  return (
    <section id="precio" className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-screen-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Precio y disponibilidad</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Guillotina hidráulica japonesa lista para trabajar con garantía incluida
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Card className="shadow-2xl border-2 border-primary/20 bg-gradient-to-br from-background via-panel to-background relative overflow-hidden">
            {/* Premium background effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5"></div>

            <CardHeader className="text-center pb-6 relative">
              <div className="flex justify-center mb-4">
                <Badge
                  variant="secondary"
                  className="bg-gradient-to-r from-primary/20 to-primary/10 text-primary border-primary/30 px-6 py-3 text-lg font-bold"
                >
                  <Star className="mr-2 h-4 w-4" />
                  Disponible ahora
                </Badge>
              </div>
              <CardTitle className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent mb-2">
                USD $9,500 + IGV
              </CardTitle>
              <p className="text-muted-foreground text-lg">Precio final • Sin costos ocultos</p>
            </CardHeader>

            <CardContent className="space-y-6 relative">
              {/* Status and Location */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-muted/50 to-muted/30 rounded-lg border border-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-semibold text-foreground">Ubicación</div>
                    <div className="text-sm text-muted-foreground">Lima, Perú</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-muted/50 to-muted/30 rounded-lg border border-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-semibold text-foreground">Estado</div>
                    <div className="text-sm text-muted-foreground">Lista para entrega</div>
                  </div>
                </div>
              </div>

              {/* Guarantee */}
              <div className="flex items-center gap-3 p-6 bg-gradient-to-r from-primary/10 to-primary/5 border-2 border-primary/20 rounded-xl">
                <Shield className="h-6 w-6 text-primary" />
                <div>
                  <div className="font-semibold text-foreground text-lg">Garantía incluida</div>
                  <div className="text-sm text-muted-foreground">
                    6 meses de garantía por máquina • Repuestos originales AMADA disponibles
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground text-lg">Incluye:</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "Inspección técnica completa",
                    "Certificado de calidad AMADA",
                    "Manual de operación en español",
                    "Soporte técnico especializado",
                    "Financiamiento disponible",
                    "Entrega e instalación",
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-3 p-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button
                  onClick={handleWhatsAppClick}
                  className="gradient-cta text-white hover:opacity-90 transition-all duration-200 font-semibold px-8 py-4 text-lg flex-1 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Cotizar por WhatsApp
                </Button>
                <Button
                  variant="outline"
                  onClick={handleLocationClick}
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-200 px-8 py-4 text-lg bg-transparent hover:shadow-lg"
                >
                  <MapPin className="mr-2 h-5 w-5" />
                  Ver ubicación
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
