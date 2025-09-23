import { Nav } from "@/components/nav"
import { VideoHero } from "@/components/video-hero"
import { SpecChips } from "@/components/spec-chips"
import { SpecTable } from "@/components/spec-table"
import { Applications } from "@/components/applications"
import { PriceCard } from "@/components/price-card"
import { VideoSection } from "@/components/video-section"
import { StickyBar } from "@/components/sticky-bar"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <VideoHero />

        <section id="especificaciones" className="py-16">
          <div className="container mx-auto px-4 max-w-screen-xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Especificaciones técnicas
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Detalles completos de la maquinaria reacondicionada con garantía
              </p>
            </div>
            <SpecChips />
            <SpecTable />
          </div>
        </section>

        <Applications />

        <PriceCard />

        <VideoSection />

        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4 max-w-screen-xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Preguntas <span className="text-[#C1121F]">frecuentes</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Resolvemos las dudas más comunes sobre la guillotina hidráulica AMADA S-2532
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-[#C1121F]/20">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  ¿Qué materiales puede cortar la guillotina AMADA S-2532?
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Puede cortar acero al carbono, acero inoxidable, aluminio y otros metales no ferrosos hasta 5mm de
                  espesor en una longitud máxima de 2.5 metros con precisión industrial japonesa.
                </p>
              </div>

              <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-[#C1121F]/20">
                <h3 className="text-xl font-bold text-gray-900 mb-4">¿Qué incluye la venta de la máquina?</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Incluye la guillotina AMADA S-2532 completamente reacondicionada, pedal de control, manuales de
                  operación en español, 6 meses de garantía, y capacitación básica para el operador.
                </p>
              </div>

              <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-[#C1121F]/20">
                <h3 className="text-xl font-bold text-gray-900 mb-4">¿Qué requerimientos eléctricos necesita?</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Requiere conexión trifásica 380V, motor de 7.4 HP. Recomendamos instalación por electricista
                  certificado y conexión a tierra adecuada para operación segura.
                </p>
              </div>

              <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-[#C1121F]/20">
                <h3 className="text-xl font-bold text-gray-900 mb-4">¿Incluye instalación y puesta en marcha?</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Sí, incluimos transporte, instalación, calibración y puesta en marcha dentro de Lima. Para provincias
                  cotizamos el servicio técnico por separado con nuestros técnicos especializados.
                </p>
              </div>

              <div className="bg-white border-2 border-gray-100 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-[#C1121F]/20">
                <h3 className="text-xl font-bold text-gray-900 mb-4">¿Tienen repuestos y servicio técnico AMADA?</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Sí, contamos con stock de repuestos originales AMADA y servicio técnico especializado. Ofrecemos
                  mantenimiento preventivo y correctivo con técnicos certificados en maquinaria japonesa.
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#C1121F]/5 to-[#C1121F]/10 border-2 border-[#C1121F]/20 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
                <h3 className="text-xl font-bold text-gray-900 mb-4">¿Ofrecen financiamiento para la compra?</h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Sí, ofrecemos financiamiento directo. Disponemos de planes hasta 6 meses con un interés adicional del
                  10% del valor del saldo restante. Debe tener forma de sustentar el financiamiento solicitado.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyBar />
    </div>
  )
}
