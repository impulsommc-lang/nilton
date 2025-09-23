"use client"

import { motion } from "framer-motion"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const specifications = [
  { category: "General", key: "Marca", value: "AMADA" },
  { category: "General", key: "Modelo", value: "S-2532" },
  { category: "General", key: "Procedencia", value: "Japón" },
  { category: "General", key: "Número de serie", value: "253214330" },
  { category: "General", key: "Año", value: "2014" },
  { category: "Capacidad", key: "Espesor máximo", value: "11 gauge (3.175 mm)" },
  { category: "Capacidad", key: "Longitud máxima", value: "8 pies (2.4 metros)" },
  { category: "Capacidad", key: "Longitud de cuchillas", value: "100 pulgadas (2,540 mm)" },
  { category: "Capacidad", key: "Distancia entre bastidores", value: "102 pulgadas (2,590 mm)" },
  { category: "Operación", key: "Ángulo de corte", value: "1°18'" },
  { category: "Operación", key: "Velocidad de corte", value: "23 a 52 cortes/min" },
  { category: "Operación", key: "Sujetadores hidráulicos", value: "12 unidades" },
  { category: "Operación", key: "Tipo de operación", value: "Hidráulica" },
  { category: "Motor", key: "Potencia principal", value: "7.4 HP (5.5 kW)" },
  { category: "Motor", key: "Potencia tope trasero", value: "0.5 HP" },
  { category: "Dimensiones", key: "Largo total", value: "118 pulgadas (3,000 mm)" },
  { category: "Dimensiones", key: "Ancho total", value: "62 pulgadas (1,575 mm)" },
  { category: "Dimensiones", key: "Alto total", value: "50 pulgadas (1,270 mm)" },
  { category: "Dimensiones", key: "Altura mesa", value: "30 pulgadas (762 mm)" },
  { category: "Peso", key: "Peso aproximado", value: "6,400 libras (2,903 kg)" },
  { category: "Mesa", key: "Dimensiones mesa", value: "2,800 mm x 500 mm" },
  { category: "Mesa", key: "Tope trasero", value: "27.5 pulgadas (700 mm)" },
]

export function SpecTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-white to-gray-50 border-2 border-gray-100 rounded-2xl overflow-hidden shadow-2xl"
    >
      <div className="p-8 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
        <h3 className="text-3xl font-bold text-gray-900 mb-2">Especificaciones técnicas completas</h3>
        <p className="text-gray-600 text-lg">Detalles técnicos verificados de la guillotina hidráulica AMADA S-2532</p>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-gradient-to-r from-[#C1121F]/5 to-[#C1121F]/10 border-b-2 border-[#C1121F]/20">
            <TableHead className="font-bold text-gray-900 text-base py-4">Categoría</TableHead>
            <TableHead className="font-bold text-gray-900 text-base py-4">Especificación</TableHead>
            <TableHead className="font-bold text-gray-900 text-base py-4">Valor</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {specifications.map((spec, index) => (
            <TableRow
              key={`${spec.category}-${spec.key}`}
              className={`hover:bg-[#C1121F]/5 transition-all duration-200 border-b border-gray-100 ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
              }`}
            >
              <TableCell className="font-semibold text-[#C1121F] py-4">{spec.category}</TableCell>
              <TableCell className="text-gray-700 py-4 font-medium">{spec.key}</TableCell>
              <TableCell className="font-bold text-gray-900 py-4">{spec.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </motion.div>
  )
}
