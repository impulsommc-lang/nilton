"use client"

import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main className="py-16">
        <div className="container mx-auto px-4 max-w-screen-xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-display text-foreground mb-4">Contacto</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Visítanos en nuestras instalaciones o contáctanos para más información sobre nuestra maquinaria.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-gm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Ubicación
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Av. Industrial 123
                  <br />
                  Lima, Perú
                </p>
                <Button
                  className="gradient-cta text-white hover:opacity-90 transition-opacity"
                  onClick={() => window.open("https://maps.google.com", "_blank")}
                >
                  Ver en Google Maps
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-gm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Horarios
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-muted-foreground">
                  <p>Lunes - Viernes: 8:00 AM - 6:00 PM</p>
                  <p>Sábados: 8:00 AM - 2:00 PM</p>
                  <p>Domingos: Cerrado</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
