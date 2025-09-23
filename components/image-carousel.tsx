"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
import { motion } from "framer-motion"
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

export function ImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [modalImageIndex, setModalImageIndex] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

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
    <section id="fotos" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 max-w-screen-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Galería de <span className="text-[#C1121F]">fotos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explora cada detalle de nuestra guillotina hidráulica AMADA S-2532 con calidad japonesa
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative aspect-video bg-white rounded-2xl overflow-hidden shadow-2xl border border-gray-200 mb-8">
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
                        <ZoomIn className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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

                      {/* Modal Navigation */}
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

                      {/* Image Counter */}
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
              size="lg"
              onClick={scrollPrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white shadow-xl border-0 text-gray-900"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={scrollNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white shadow-xl border-0 text-gray-900"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
              <span className="text-gray-900 font-semibold">
                {activeIndex + 1} / {productImages.length}
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex gap-3 overflow-x-auto pb-2 max-w-full">
              {productImages.map((src, index) => (
                <button
                  key={index}
                  onClick={() => scrollToImage(index)}
                  className={`flex-none w-20 h-20 rounded-xl overflow-hidden border-3 transition-all duration-300 hover:scale-110 ${
                    activeIndex === index
                      ? "border-[#C1121F] shadow-xl ring-4 ring-[#C1121F]/20"
                      : "border-gray-200 hover:border-[#C1121F]/50 shadow-lg"
                  }`}
                >
                  <Image
                    src={src || "/placeholder.svg"}
                    alt={`Thumbnail ${index + 1}`}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
