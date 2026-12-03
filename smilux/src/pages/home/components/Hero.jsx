// src/pages/home/components/Hero.jsx
import { Calendar } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] lg:min-h-screen w-full flex flex-col justify-center overflow-hidden bg-red-700 pt-20 pb-10 sm:pb-14">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(255,255,255,0.16),transparent_30%)] pointer-events-none" />

      {/* Contenedor principal alineado a la retícula global */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 flex flex-1 items-center my-auto">
        {/* Bloque de contenido */}
        <div className="w-full lg:w-7/12 xl:w-6/12 flex flex-col gap-6 lg:gap-7 py-6 lg:py-8 max-w-2xl">
          {/* Etiqueta clínica */}
          <div className="flex items-center gap-2.5 border-l-2 border-white pl-3">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-red-50">
              Atención Clínica Especializada
            </span>
          </div>

          {/* Titular principal con tamaño armónico */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
            Tu sonrisa merece <br />
            <span className="text-red-100">atención experta.</span>
          </h1>

          {/* Descripción */}
          <p className="text-base sm:text-lg text-red-50 font-medium max-w-xl leading-relaxed">
            Queremos que te sientas cómodo desde el primer momento, con atención personalizada,
            tecnología moderna y un equipo dispuesto a acompañarte.
          </p>

          {/* Botones de acción calibrados con todos los efectos originales */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-5.5 py-2.5 sm:py-3 rounded-xl bg-white hover:bg-red-50 hover:scale-103 active:scale-95 text-red-700 font-bold text-sm sm:text-base shadow-md shadow-red-950/20 transition-all duration-200 group cursor-pointer"
            >
              <Calendar className="w-4.5 h-4.5 stroke-[2.5] group-hover:scale-115 group-hover:rotate-6 transition-transform duration-200" />
              <span>Agendar una cita</span>
            </a>

            <a
              href="#tratamientos"
              className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl bg-white hover:bg-slate-50 hover:scale-102 active:scale-95 text-slate-900 font-bold text-sm sm:text-base border border-slate-300 shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer"
            >
              <span>Ver tratamientos</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
