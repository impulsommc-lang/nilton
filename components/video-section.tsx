"use client"
import { motion } from "framer-motion"

export function VideoSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-screen-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Guillotina en funcionamiento
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Observa la precisión y potencia de la AMADA S-2532 en acción
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl border border-gray-200 p-2 md:p-4">
            <div className="relative w-full" style={{ paddingBottom: "177.8%" }}>
              <iframe
                src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1106947120858971%2F&show_text=false&width=267&t=0"
                className="absolute inset-0 w-full h-full rounded-xl"
                style={{ border: "none", overflow: "hidden" }}
                scrolling="no"
                frameBorder="0"
                allowFullScreen={true}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
