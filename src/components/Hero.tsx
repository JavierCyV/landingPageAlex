import { motion } from 'framer-motion'
import { Shield, MessageCircle, ChevronRight, CheckCircle2, Star } from 'lucide-react'

const WA_LINK =
  'https://wa.me/542996826101?text=Hola%20Alejandro%2C%20me%20interesa%20recibir%20asesoramiento%20sobre%20seguros.'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: 'easeOut' as const },
})

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-16 bg-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-dot-pattern opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_-10%,rgba(37,99,235,0.06),transparent)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          <div>
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 bg-blue-50 text-accent text-xs font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-7">
                <Shield size={11} />
                Productor Asesor de Seguros Matriculado
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="text-5xl sm:text-6xl font-black text-navy leading-[1.08] tracking-tight mb-6"
            >
              Tu tranquilidad,{' '}
              <span className="text-accent">nuestra</span>{' '}
              prioridad.
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="text-lg text-slate-600 leading-relaxed mb-9 max-w-lg"
            >
              Asesoramiento profesional y personalizado en seguros para personas y
              empresas. Encontrá la cobertura que realmente necesitás al mejor
              valor del mercado.
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="flex flex-col sm:flex-row gap-3 mb-10"
            >
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 bg-navy text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-navy-dark hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                Solicitar asesoramiento
                <ChevronRight size={16} />
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-wa-green text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-wa-dark hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <MessageCircle size={18} />
                Consultar por WhatsApp
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-5 pt-7 border-t border-slate-100"
            >
              {[
                'Asesoramiento personalizado',
                'Todas las compañías',
                'Gestión de siniestros',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-accent shrink-0" />
                  <span className="text-sm text-slate-600 font-medium">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              <div className="relative bg-gradient-to-br from-navy to-navy-light rounded-3xl p-8 text-white shadow-2xl overflow-hidden">
                <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/5 rounded-full" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/5 rounded-full" />

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mb-6">
                    <Shield size={28} className="text-white" />
                  </div>

                  <h3 className="text-xl font-bold mb-2">Cobertura integral</h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-7">
                    Más de 20 tipos de seguros para cada necesidad: personal,
                    empresarial, transporte y agro.
                  </p>

                  <div className="grid grid-cols-2 gap-2.5">
                    {['Personas', 'Empresas', 'Transporte', 'Agro'].map((cat) => (
                      <div
                        key={cat}
                        className="bg-white/10 hover:bg-white/15 transition-colors rounded-xl px-3 py-2.5 text-sm font-medium text-white/90"
                      >
                        {cat}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-5 -right-5 bg-white rounded-2xl shadow-xl border border-slate-100 px-4 py-3 flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                  <Star size={14} className="text-accent" fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 leading-tight">Atención personalizada</p>
                  <p className="text-[10px] text-slate-500">Siempre disponible</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl border border-slate-100 px-4 py-3 flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle2 size={14} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 leading-tight">Gestión de siniestros</p>
                  <p className="text-[10px] text-slate-500">Te acompañamos siempre</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
