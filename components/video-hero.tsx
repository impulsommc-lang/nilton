"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
import { motion } from "framer-motion"
import { useState, useRef } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"

const productImages = [
  "/images/amada-main.jpg",
  "/images/amada-side1.jpg",
  "/images/amada-side2.jpg",
  "/images/amada-control.jpg",
  "/images/amada-nameplate.jpg",
  "/images/amada-pedal.jpg",
]

export function VideoHero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [modalImageIndex, setModalImageIndex] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      "Hola, me interesa la Guillotina Hidráulica AMADA S-2532. ¿Podrían brindarme más información?",
    )
    window.open(`https://wa.me/51960639250?text=${message}`, "_blank")
  }

  const scrollToImage = (index: number) => {
    setActiveIndex(index)
    if (scrollRef.current) {
      const scrollLeft = index * scrollRef.current.offsetWidth
      scrollRef.current.scrollTo({ left: scrollLeft, behavior: "smooth" })
    }
  }

  const scrollPrev = () => {
    const newIndex = activeIndex > 0 ? activeIndex - 1 : productImages.length - 1
    scrollToImage(newIndex)
  }

  const scrollNext = () => {
    const newIndex = activeIndex < productImages.length - 1 ? activeIndex + 1 : 0
    scrollToImage(newIndex)
  }

  const modalPrev = () => {
    setModalImageIndex(modalImageIndex > 0 ? modalImageIndex - 1 : productImages.length - 1)
  }

  const modalNext = () => {
    setModalImageIndex(modalImageIndex < productImages.length - 1 ? modalImageIndex + 1 : 0)
  }

  return (
    <section id="video" className="pt-20 pb-16 bg-white">
      <div className="container mx-auto px-4 max-w-screen-xl">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                <span className="text-[#C1121F]">Guillotina Hidráulica</span>
                <br />
                <span className="text-gray-900">AMADA S-2532</span>
              </h1>

              <div className="flex flex-wrap justify-center gap-3">
                <Badge
                  variant="secondary"
                  className="bg-[#C1121F]/10 text-[#C1121F] border-[#C1121F]/20 px-4 py-2 text-sm font-semibold"
                >
                  Calidad japonesa AMADA
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-[#C1121F]/10 text-[#C1121F] border-[#C1121F]/20 px-4 py-2 text-sm font-semibold"
                >
                  6 meses de garantía
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-[#C1121F]/10 text-[#C1121F] border-[#C1121F]/20 px-4 py-2 text-sm font-semibold"
                >
                  Lista para operar
                </Badge>
              </div>

              <div className="space-y-3 p-8 bg-gray-50 rounded-2xl border border-gray-200 max-w-2xl mx-auto">
                <div className="text-4xl md:text-5xl font-bold text-[#C1121F]">USD $9,500 + IGV</div>
                <p className="text-gray-700 text-lg font-medium">
                  Inversión completa • Garantía incluida • Financiamiento disponible
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Disponible para entrega inmediata
                </div>
              </div>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="relative aspect-video bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 mb-4">
                <div
                  ref={scrollRef}
                  className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide"
                  style={{ scrollSnapType: "x mandatory" }}
                >
                  {productImages.map((src, index) => (
                    <Dialog key={index}>
                      <DialogTrigger asChild>
                        <div
                          className="flex-none w-full h-full snap-start relative cursor-pointer group"
                          onClick={() => setModalImageIndex(index)}
                        >
                          <Image
                            src={src || "/placeholder.svg"}
                            alt={`AMADA S-2532 Guillotina Hidráulica - Vista ${index + 1}`}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                            <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </div>
                        </div>
                      </DialogTrigger>

                      <DialogContent className="max-w-7xl w-[95vw] h-[95vh] p-0 bg-black/95 border-none">
                        <div className="relative w-full h-full flex items-center justify-center">
                          <Image
                            src={productImages[modalImageIndex] || "/placeholder.svg"}
                            alt={`AMADA S-2532 - Vista completa ${modalImageIndex + 1}`}
                            fill
                            className="object-contain"
                            sizes="95vw"
                          />

                          <Button
                            variant="secondary"
                            size="lg"
                            onClick={modalPrev}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20"
                          >
                            <ChevronLeft className="h-6 w-6" />
                          </Button>
                          <Button
                            variant="secondary"
                            size="lg"
                            onClick={modalNext}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-white/20"
                          >
                            <ChevronRight className="h-6 w-6" />
                          </Button>

                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                            <span className="text-white font-medium">
                              {modalImageIndex + 1} / {productImages.length}
                            </span>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={scrollPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg border-0 text-gray-900"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={scrollNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg border-0 text-gray-900"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>

                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1 shadow-lg">
                  <span className="text-gray-900 font-medium text-sm">
                    {activeIndex + 1} / {productImages.length}
                  </span>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="flex gap-2 overflow-x-auto pb-2 max-w-full">
                  {productImages.map((src, index) => (
                    <button
                      key={index}
                      onClick={() => scrollToImage(index)}
                      className={`flex-none w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 hover:scale-105 ${
                        activeIndex === index
                          ? "border-[#C1121F] shadow-lg ring-2 ring-[#C1121F]/20"
                          : "border-gray-200 hover:border-[#C1121F]/50 shadow-md"
                      }`}
                    >
                      <Image
                        src={src || "/placeholder.svg"}
                        alt={`Thumbnail ${index + 1}`}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <Button
                onClick={handleWhatsAppClick}
                className="bg-[#C1121F] hover:bg-[#A00E1A] text-white font-semibold px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Solicitar información
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
