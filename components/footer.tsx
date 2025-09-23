"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  const handleMapsClick = () => {
    window.open("https://maps.app.goo.gl/U2kFuyoGDaq9kZvE7", "_blank")
  }

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      "Hola, me interesa la Guillotina Hidráulica AMADA S-2532. ¿Podrían contactarme para más información?",
    )
    window.open(`https://wa.me/51960639250?text=${message}`, "_blank")
  }

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
      <div className="container mx-auto px-4 max-w-screen-xl">
        <div className="grid md:grid-cols-3 gap-16">
          {/* Company Info */}
          <div className="space-y-8">
            <div className="flex items-center space-y-4">
              <Image src="/images/gmf-logo.png" alt="GMF Maquinarias" width={200} height={70} className="h-14 w-auto" />
            </div>
            <p className="text-gray-300 leading-relaxed text-lg">
              Especialistas en maquinaria industrial reacondicionada. Ofrecemos equipos de alta calidad con garantía y
              soporte técnico completo.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-gray-300 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                <div className="bg-[#C1121F]/20 p-2 rounded-lg">
                  <Phone className="h-5 w-5 text-[#C1121F]" />
                </div>
                <span className="text-lg font-medium">+51 995 997 196</span>
              </div>
              <div className="flex items-center gap-4 text-gray-300 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                <div className="bg-[#C1121F]/20 p-2 rounded-lg">
                  <Mail className="h-5 w-5 text-[#C1121F]" />
                </div>
                <span className="text-lg font-medium">contacto@gmfmaquinarias.com</span>
              </div>
              <div className="flex items-start gap-4 text-gray-300 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                <div className="bg-[#C1121F]/20 p-2 rounded-lg">
                  <MapPin className="h-5 w-5 text-[#C1121F] mt-1" />
                </div>
                <span className="text-lg leading-relaxed font-medium">
                  Av. San José Mz A Lote 7-A, Puente Piedra, Lima
                  <br />
                  (Km 29.5 Panamericana Norte)
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white">Navegación</h3>
            <div className="space-y-4">
              <a
                href="#video"
                className="block text-gray-300 hover:text-[#C1121F] transition-all duration-200 text-lg font-medium hover:translate-x-2"
              >
                Video demostrativo
              </a>
              <a
                href="#fotos"
                className="block text-gray-300 hover:text-[#C1121F] transition-all duration-200 text-lg font-medium hover:translate-x-2"
              >
                Galería de fotos
              </a>
              <a
                href="#especificaciones"
                className="block text-gray-300 hover:text-[#C1121F] transition-all duration-200 text-lg font-medium hover:translate-x-2"
              >
                Especificaciones técnicas
              </a>
              <a
                href="#aplicaciones"
                className="block text-gray-300 hover:text-[#C1121F] transition-all duration-200 text-lg font-medium hover:translate-x-2"
              >
                Aplicaciones industriales
              </a>
              <a
                href="#precio"
                className="block text-gray-300 hover:text-[#C1121F] transition-all duration-200 text-lg font-medium hover:translate-x-2"
              >
                Precio y financiamiento
              </a>
            </div>
          </div>

          {/* Location & CTA */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white">Visítanos</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Conoce nuestra maquinaria en persona. Te asesoramos para encontrar la solución perfecta para tu negocio.
            </p>
            <div className="space-y-4">
              <Button
                onClick={handleMapsClick}
                className="bg-gradient-to-r from-[#C1121F] to-[#A00E1A] hover:from-[#A00E1A] hover:to-[#8B0C16] text-white font-bold w-full py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:scale-105"
              >
                <MapPin className="mr-2 h-5 w-5" />
                Ver ubicación en Maps
              </Button>
              <Button
                onClick={handleWhatsAppClick}
                variant="outline"
                className="border-2 border-[#C1121F] text-[#C1121F] hover:bg-[#C1121F] hover:text-white w-full py-4 text-lg bg-transparent font-bold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                Contactar por WhatsApp
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-16 pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-400 text-lg font-medium">
              © 2024 GMF Maquinarias. Todos los derechos reservados.
            </div>
            <div className="flex gap-8 text-lg">
              <span className="text-gray-400 font-medium">Garantía de 6 meses</span>
              <span className="text-gray-400 font-medium">Soporte técnico</span>
              <span className="text-gray-400 font-medium">Financiamiento disponible</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
