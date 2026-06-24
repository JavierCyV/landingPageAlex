import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  Car, Home, Heart, Activity, HeartHandshake,
  Building2, Building, Scale, FileCheck, Wrench, Flame,
  Truck, Package, ShieldCheck,
  CloudRain, Tractor, Users, UserCheck, TrendingUp, DollarSign,
  HardHat,
} from 'lucide-react'

type Category = {
  id: string
  label: string
  icon: React.ElementType
  services: { icon: React.ElementType; name: string; desc: string }[]
}

const categories: Category[] = [
  {
    id: 'personas',
    label: 'Personas y Familias',
    icon: Users,
    services: [
      { icon: Car, name: 'Auto y Moto', desc: 'Cobertura ante accidentes, robo y daños a terceros para tu vehículo.' },
      { icon: Home, name: 'Hogar', desc: 'Protección integral de tu vivienda: incendio, robo y responsabilidad civil.' },
      { icon: Heart, name: 'Vida Individual', desc: 'Seguridad económica para vos y tu familia ante cualquier imprevisto.' },
      { icon: Activity, name: 'Accidentes Personales', desc: 'Cobertura ante lesiones, incapacidad temporal o permanente.' },
      { icon: HeartHandshake, name: 'Sepelio Colectivo', desc: 'Tranquilidad familiar ante el fallecimiento de un ser querido.' },
    ],
  },
  {
    id: 'empresas',
    label: 'Empresas y Comercios',
    icon: Building2,
    services: [
      { icon: HardHat, name: 'ART – Riesgos del Trabajo', desc: 'Cumplimiento legal y protección para tus empleados en el ámbito laboral.' },
      { icon: Building, name: 'Integral de Comercio', desc: 'Protección completa para tu negocio: incendio, robo y responsabilidad civil.' },
      { icon: Building2, name: 'Integral de Consorcio', desc: 'Cobertura para edificios y consorcios de propietarios.' },
      { icon: Scale, name: 'Responsabilidad Civil', desc: 'Protección ante daños a terceros en el ejercicio de tu actividad.' },
      { icon: FileCheck, name: 'Caución', desc: 'Garantías para licitaciones, contratos de alquiler y obligaciones contractuales.' },
      { icon: Wrench, name: 'Seguro Técnico', desc: 'Cobertura para maquinaria, equipos electrónicos y de construcción.' },
      { icon: Flame, name: 'Incendio y Robo', desc: 'Protección específica para bienes ante incendio y robo.' },
    ],
  },
  {
    id: 'transporte',
    label: 'Transporte y Logística',
    icon: Truck,
    services: [
      { icon: Truck, name: 'Flota Automotor', desc: 'Gestión integral del seguro para flotas de vehículos empresariales.' },
      { icon: Package, name: 'Transporte de Mercaderías', desc: 'Cobertura para mercadería transportada por vía terrestre, aérea o marítima.' },
      { icon: ShieldCheck, name: 'Todo Riesgo Operativo', desc: 'Cobertura amplia para equipos y maquinaria en operación.' },
    ],
  },
  {
    id: 'agro',
    label: 'Agro y Colectivos',
    icon: Tractor,
    services: [
      { icon: CloudRain, name: 'Agrogranizo', desc: 'Protección para cultivos ante granizo y otros fenómenos climáticos.' },
      { icon: Tractor, name: 'Riesgos Agropecuarios', desc: 'Coberturas especializadas para la actividad rural y agroindustrial.' },
      { icon: Users, name: 'Vida Colectivo', desc: 'Seguro de vida grupal para empleados de empresas y organizaciones.' },
      { icon: UserCheck, name: 'Vida Obligatorio', desc: 'Cumplimiento del Decreto 1567/74 para empleados en relación de dependencia.' },
      { icon: TrendingUp, name: 'Retiro Colectivo', desc: 'Planificación previsional complementaria para empresas y colaboradores.' },
      { icon: DollarSign, name: 'Servicios Financieros', desc: 'Soluciones financieras y de protección patrimonial a medida.' },
    ],
  },
]

export default function Servicios() {
  const [activeTab, setActiveTab] = useState('personas')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const active = categories.find((c) => c.id === activeTab)!

  return (
    <section id="servicios" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-accent text-sm font-semibold uppercase tracking-wider mb-3">
            Servicios
          </span>
          <h2 className="text-3xl lg:text-4xl font-black text-navy mb-4">
            Cobertura para cada necesidad
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Una amplia cartera de seguros para proteger lo que más importa, ya sea tu
            vehículo, tu hogar, tu empresa o tu actividad agropecuaria.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeTab === cat.id
                    ? 'bg-navy text-white shadow-md shadow-navy/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Icon size={15} />
                {cat.label}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {active.services.map((service, i) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.35 }}
                  whileHover={{ y: -3, transition: { duration: 0.18 } }}
                  className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-100 transition-shadow cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-3">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <h3 className="text-sm font-bold text-navy mb-1.5">{service.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{service.desc}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-slate-500 text-sm mb-4">
            ¿No encontrás lo que buscás? Consultame, tengo más opciones disponibles.
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 bg-navy text-white font-semibold px-6 py-3 rounded-xl hover:bg-navy-dark hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
          >
            Consultar sobre otros seguros
          </a>
        </motion.div>
      </div>
    </section>
  )
}
