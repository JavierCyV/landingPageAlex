import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShieldCheck, Users, Award, MessageSquare } from 'lucide-react'

const highlights = [
  {
    icon: ShieldCheck,
    title: 'Asesoramiento honesto',
    desc: 'Te ayudo a entender cada cobertura para que tomes la mejor decisión.',
  },
  {
    icon: Users,
    title: 'Para todos',
    desc: 'Atendo personas, familias y empresas de cualquier tamaño.',
  },
  {
    icon: Award,
    title: 'Profesional matriculado',
    desc: 'Habilitado por la SSN con todas las garantías que eso implica.',
  },
  {
    icon: MessageSquare,
    title: 'Gestión de siniestros',
    desc: 'Estoy con vos desde la contratación hasta la resolución de cualquier siniestro.',
  },
]

export default function SobreMi() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="sobre-mi" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-72 h-80 rounded-3xl bg-gradient-to-br from-navy to-navy-light flex flex-col items-center justify-center text-white shadow-2xl">
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mb-4">
                  <span className="text-2xl font-black tracking-tight">AC</span>
                </div>
                <p className="text-base font-bold">Alejandro Cabral y Vedia</p>
                <p className="text-white/70 text-sm mt-1">Prod. Asesor de Seguros</p>
                <div className="mt-5 bg-white/10 rounded-full px-4 py-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider">
                    Matriculado SSN
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-5 w-28 h-28 rounded-2xl bg-blue-50 border-4 border-white flex flex-col items-center justify-center shadow-lg">
                <p className="text-accent text-2xl font-black leading-none">+20</p>
                <p className="text-slate-600 text-[11px] font-medium leading-tight text-center mt-1">
                  coberturas<br />disponibles
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          >
            <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-4">
              Sobre mí
            </span>
            <h2 className="text-3xl lg:text-4xl font-black text-navy leading-tight mb-5">
              Un profesional a tu lado cuando más lo necesitás
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Soy Alejandro Cabral y Vedia, Productor Asesor de Seguros matriculado. Me dedico
              a brindar soluciones de protección a medida para personas, familias y empresas
              en todo el territorio argentino.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Mi enfoque es claro: entender tus necesidades reales y ofrecerte la cobertura más
              adecuada al mejor valor del mercado. No vendo pólizas, construyo tranquilidad.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.09 }}
                  className="flex items-start gap-3 bg-white rounded-xl p-4 border border-slate-100 shadow-sm"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    <h.icon size={16} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy mb-0.5">{h.title}</p>
                    <p className="text-xs text-slate-500 leading-relaxed">{h.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
