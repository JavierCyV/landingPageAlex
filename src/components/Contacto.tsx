import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, Mail, Send, CheckCircle2, Clock } from 'lucide-react'

const WA_LINK =
  'https://wa.me/542996826101?text=Hola%20Alejandro%2C%20me%20interesa%20recibir%20asesoramiento%20sobre%20seguros.'

type FormState = { nombre: string; contacto: string; mensaje: string }

export default function Contacto() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState<FormState>({ nombre: '', contacto: '', mensaje: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setError(false)
    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSent(true)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    }
    setSending(false)
  }

  const field = (
    id: keyof FormState,
    label: string,
    placeholder: string,
    type = 'text'
  ) => (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        value={form[id]}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        placeholder={placeholder}
        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
      />
    </div>
  )

  return (
    <section id="contacto" className="py-20 lg:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-3">
            Contacto
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-navy mb-4">
            Hablemos de tu cobertura ideal
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            Completá el formulario o escribinos directamente por WhatsApp.
            Te respondemos a la brevedad.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 lg:p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} className="text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-2">¡Mensaje enviado!</h3>
                  <p className="text-slate-600 text-sm">
                    Me voy a comunicar con vos a la brevedad. Gracias por contactarte.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {field('nombre', 'Nombre completo *', 'Juan Pérez')}
                  {field('contacto', 'Email o teléfono *', 'ejemplo@mail.com o 299 XXX XXXX')}
                  <div>
                    <label htmlFor="mensaje" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      ¿En qué puedo ayudarte?
                    </label>
                    <textarea
                      id="mensaje"
                      rows={4}
                      value={form.mensaje}
                      onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                      placeholder="Contame qué tipo de seguro buscás o cuáles son tus dudas..."
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition resize-none"
                    />
                  </div>
                  {error && (
                    <p className="text-red-500 text-xs">
                      Hubo un error al enviar. Escribinos por WhatsApp o al mail directamente.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full flex items-center justify-center gap-2 bg-navy text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-navy-dark hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none"
                  >
                    <Send size={16} />
                    {sending ? 'Enviando...' : 'Enviar consulta'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-wa-green text-white rounded-2xl p-5 hover:bg-wa-dark hover:-translate-y-1 hover:shadow-xl transition-all duration-200"
            >
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                <MessageCircle size={24} />
              </div>
              <div>
                <p className="font-bold text-base leading-tight">Consultar por WhatsApp</p>
                <p className="text-white/80 text-sm mt-0.5">+54 9 299 682-6101</p>
              </div>
            </a>

            <div className="flex items-center gap-4 bg-slate-50 border border-slate-100 rounded-2xl p-5">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                <Mail size={20} className="text-accent" />
              </div>
              <div>
                <p className="font-semibold text-navy text-sm">Email</p>
                <a
                  href="mailto:alecyv@edersa.com.ar"
                  className="text-accent text-sm hover:underline"
                >
                  alecyv@edersa.com.ar
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-blue-50 rounded-2xl p-5">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                <Clock size={15} className="text-accent" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-navy font-semibold">Tiempo de respuesta:</strong>{' '}
                Me comprometo a responderte dentro de las primeras 24 horas hábiles.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
