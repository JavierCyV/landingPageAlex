import { Shield } from 'lucide-react'

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#faq', label: 'Preguntas frecuentes' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-10">

          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shrink-0">
                <Shield size={16} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-sm">Alejandro Cabral y Vedia</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Productor Asesor de Seguros matriculado. Asesoramiento profesional
              para personas y empresas en toda Argentina.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-4">
              Contacto
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:alecyv@edersa.com.ar"
                  className="text-slate-400 text-sm hover:text-white transition-colors duration-200"
                >
                  alecyv@edersa.com.ar
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/542996826101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 text-sm hover:text-white transition-colors duration-200"
                >
                  +54 9 299 682-6101
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Alejandro Cabral y Vedia. Todos los derechos reservados.</p>
          <p className="text-center sm:text-right">
            Productor Asesor de Seguros matriculado ante la Superintendencia de Seguros de la Nación.
          </p>
        </div>
      </div>
    </footer>
  )
}
