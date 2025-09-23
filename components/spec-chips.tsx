"use client"
import { motion } from "framer-motion"
import { Zap, Weight, Scissors, Ruler } from "lucide-react"

const keySpecs = [
  {
    icon: Zap,
    label: "Potencia",
    value: "7.4 HP",
  },
  {
    icon: Weight,
    label: "Peso",
    value: "2.9 ton",
  },
  {
    icon: Scissors,
    label: "Corte máximo",
    value: "2.5 m x 5 mm",
  },
  {
    icon: Ruler,
    label: "Dimensiones",
    value: "3.0 x 1.6 x 1.3 m",
  },
]

export function SpecChips() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="mb-12"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {keySpecs.map((spec, index) => (
          <motion.div
            key={spec.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white to-gray-50 border-2 border-gray-100 rounded-2xl p-6 text-center hover:border-[#C1121F]/30 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <div className="bg-gradient-to-br from-[#C1121F]/10 to-[#C1121F]/5 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <spec.icon className="h-8 w-8 text-[#C1121F]" />
            </div>
            <div className="text-sm text-gray-600 mb-2 font-medium">{spec.label}</div>
            <div className="text-xl font-bold text-gray-900">{spec.value}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
