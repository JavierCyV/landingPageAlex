import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: '¿Qué es un Productor Asesor de Seguros?',
    a: 'Es un profesional matriculado ante la Superintendencia de Seguros de la Nación (SSN) que actúa como intermediario entre el asegurado y las compañías de seguros. Su rol es asesorarte para encontrar la cobertura más adecuada a tus necesidades, gestionar tu póliza y acompañarte en todo el proceso, incluido el manejo de siniestros.',
  },
  {
    q: '¿Por qué conviene contratar con un Productor Asesor en lugar de hacerlo directamente con la aseguradora?',
    a: 'Al contratar a través de un Productor Asesor tenés un profesional de tu lado. Te ayudo a comparar opciones del mercado, entender las coberturas reales de cada póliza y elegir la que mejor se adapte a tu situación. Además, en caso de siniestro, te acompaño y gestiono el reclamo para que la resolución sea lo más favorable posible.',
  },
  {
    q: '¿Cómo puedo obtener una cotización?',
    a: 'Podés completar el formulario de contacto en esta página o escribirme directamente por WhatsApp. Te respondo a la brevedad con las mejores opciones del mercado, adaptadas a tus necesidades y presupuesto.',
  },
  {
    q: '¿Con qué compañías de seguros trabajás?',
    a: 'Trabajo con las principales compañías aseguradoras habilitadas en Argentina. Esto me permite ofrecerte opciones competitivas y diversas, sin estar atado a una sola aseguradora. El objetivo siempre es la mejor relación precio-cobertura para cada cliente.',
  },
  {
    q: '¿Puedo contratar seguros para mi empresa o comercio?',
    a: 'Sí, absolutamente. Cuento con una amplia cartera de productos para empresas de todo tipo y tamaño: ART, Responsabilidad Civil, Integral de Comercio, Caución, Flota Automotor, Seguro Técnico y muchos más. Podemos analizar juntos las necesidades específicas de tu negocio.',
  },
  {
    q: '¿Qué hago si tengo un siniestro?',
    a: 'Lo primero es comunicarte conmigo. Te guío en cada paso del proceso de denuncia y gestión del siniestro. Mi trabajo no termina cuando firmás la póliza: estoy disponible para acompañarte en cualquier situación que se presente durante la vigencia de tu seguro.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="faq" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-3">
            Preguntas frecuentes
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-navy mb-4">
            Todo lo que necesitás saber
          </h2>
          <p className="text-slate-600">
            Respondemos las consultas más comunes. Si tenés alguna pregunta adicional,
            estamos disponibles para atenderte.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left group"
              >
                <span className="text-sm font-semibold text-navy pr-4 group-hover:text-accent transition-colors duration-200">
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center shrink-0"
                >
                  <ChevronDown size={14} className="text-slate-500" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                    <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-50 pt-3">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
