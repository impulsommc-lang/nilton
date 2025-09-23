"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Scissors, Factory, Building2, Wrench, Car, Zap } from "lucide-react"

const applications = [
  {
    icon: Factory,
    title: "Industria metalúrgica",
    description:
      "Corte de láminas de acero, aluminio y otros metales con precisión milimétrica para fabricación industrial.",
  },
  {
    icon: Building2,
    title: "Construcción y estructuras",
    description: "Corte de materiales para estructuras metálicas, marcos y componentes de construcción.",
  },
  {
    icon: Car,
    title: "Industria automotriz",
    description: "Fabricación de piezas y componentes metálicos para la industria automotriz y de transporte.",
  },
  {
    icon: Wrench,
    title: "Talleres mecánicos",
    description: "Corte de materiales para reparaciones, fabricación de piezas y trabajos de herrería especializada.",
  },
  {
    icon: Scissors,
    title: "Fabricación de muebles",
    description: "Corte preciso de láminas metálicas para muebles industriales, estanterías y mobiliario comercial.",
  },
  {
    icon: Zap,
    title: "Industria eléctrica",
    description: "Corte de materiales para paneles eléctricos, gabinetes y componentes de instalaciones eléctricas.",
  },
]

export function Applications() {
  return (
    <section id="aplicaciones" className="py-20 bg-gradient-to-br from-white to-gray-50">
      <div className="container mx-auto px-4 max-w-screen-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            ¿Para qué <span className="text-[#C1121F]">se usa?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Versatilidad comprobada en corte de metales para múltiples industrias con tecnología japonesa
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {applications.map((app, index) => (
            <motion.div
              key={app.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:border-[#C1121F]/30 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl bg-white border-2 border-gray-100 rounded-2xl overflow-hidden group">
                <CardHeader className="text-center pb-6 pt-8">
                  <div className="mx-auto mb-6 p-6 bg-gradient-to-br from-[#C1121F]/10 to-[#C1121F]/5 rounded-2xl w-fit border-2 border-[#C1121F]/10 group-hover:border-[#C1121F]/20 transition-all duration-300">
                    <app.icon className="h-10 w-10 text-[#C1121F]" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-[#C1121F] transition-colors duration-300">
                    {app.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <p className="text-gray-600 text-center leading-relaxed text-lg">{app.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
