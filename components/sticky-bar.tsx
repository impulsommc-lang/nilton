"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useFacebookPixel } from "@/components/facebook-pixel"

export function StickyBar() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const { trackEvent } = useFacebookPixel()

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar after scrolling 500px
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleWhatsAppClick = () => {
    trackEvent("Lead", {
      content_name: "AMADA S-2532 Guillotina Hidráulica",
      content_category: "Industrial Machinery",
      value: 9500,
      currency: "USD",
      source: "sticky_bar",
    })

    const message = encodeURIComponent(
      "Hola, me interesa cotizar la Guillotina Hidráulica AMADA S-2532. ¿Podrían brindarme más información?",
    )
    window.open(`https://wa.me/51960639250?text=${message}`, "_blank")
  }

  const handleDismiss = () => {
    trackEvent("CustomizeProduct", {
      content_name: "Sticky Bar Dismissed",
      source: "sticky_bar",
    })
    setIsDismissed(true)
  }

  if (isDismissed) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Mobile Sticky Bar */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-2xl"
          >
            <div className="p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-900">Guillotina AMADA S-2532</div>
                  <div className="text-xs text-gray-600">USD $9,500 + IGV • Disponible ahora</div>
                </div>
                <Button
                  onClick={handleWhatsAppClick}
                  className="bg-[#C1121F] hover:bg-[#A00E1A] text-white hover:opacity-90 transition-opacity font-semibold px-6"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Cotizar ahora
                </Button>
                <Button variant="ghost" size="sm" onClick={handleDismiss} className="h-8 w-8 p-0">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Desktop Sticky Bar */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed right-6 bottom-6 z-40 hidden md:block"
          >
            <div className="bg-white/95 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-2xl p-6 max-w-sm">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <div className="text-sm font-semibold text-gray-900">¿Interesado en esta máquina?</div>
                  <div className="text-xs text-gray-600">Cotiza sin compromiso</div>
                </div>
                <Button variant="ghost" size="sm" onClick={handleDismiss} className="h-8 w-8 p-0">
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <Button
                onClick={handleWhatsAppClick}
                className="bg-[#C1121F] hover:bg-[#A00E1A] text-white hover:opacity-90 transition-opacity font-semibold w-full"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Cotizar por WhatsApp
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
