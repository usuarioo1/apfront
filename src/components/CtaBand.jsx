import React from "react";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";

const WHATSAPP_NUMBER = "+56938677974";
const WHATSAPP_MESSAGE = "Hola, me gustaría obtener más información.";

const CtaBand = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <section className="relative overflow-hidden bg-lapis-950">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 480"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path pathLength="1" className="contour-path animate-draw" d="M-40 120 C 160 60, 380 140, 560 110 C 760 78, 920 150, 1120 120 C 1260 100, 1380 130, 1480 108" stroke="#E4C26A" strokeOpacity="0.22" strokeWidth="1.3" />
        <path pathLength="1" className="contour-path animate-draw" d="M-40 168 C 180 106, 400 188, 590 156 C 790 124, 950 198, 1140 166 C 1280 143, 1400 176, 1480 152" stroke="#E4C26A" strokeOpacity="0.12" strokeWidth="1.1" />
        <path pathLength="1" className="contour-path animate-draw" d="M-40 402 C 200 356, 440 424, 680 396 C 920 368, 1160 428, 1480 384" stroke="#E4C26A" strokeOpacity="0.16" strokeWidth="1.2" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <h2 className="font-serif text-4xl leading-[1.08] text-calcite-50 sm:text-5xl">
            ¿Buscas una pieza <em className="italic text-pyrite-300">en particular</em>?
          </h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-calcite-100/75">
            Escríbenos por WhatsApp o visítanos en pleno centro de Santiago:
            te ayudamos a encontrar la joya exacta, con precios por mayor para
            tiendas y revendedores.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 bg-pyrite-400 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              Escribir por WhatsApp
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center border border-calcite-100/35 px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-calcite-50 transition-colors duration-300 hover:border-pyrite-400 hover:text-pyrite-300"
            >
              Formulario de contacto
            </Link>
          </div>
        </div>

        {/* Ficha de la tienda */}
        <address className="not-italic lg:justify-self-end">
          <div className="max-w-md border border-pyrite-400/25 bg-lapis-900/70 p-7 backdrop-blur-sm sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-pyrite-400">
              Nuestra tienda
            </p>
            <div className="mt-5 space-y-4 text-[15px] leading-snug text-calcite-100/80">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-pyrite-400" strokeWidth={1.8} aria-hidden="true" />
                <span>
                  Monjitas 873, Local 577
                  <br />
                  Galería Plaza de Armas, Santiago
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-[18px] w-[18px] shrink-0 text-pyrite-400" strokeWidth={1.8} aria-hidden="true" />
                <a href="tel:+56938677974" className="tabular transition-colors duration-200 hover:text-pyrite-300">
                  +56 9 3867 7974
                </a>
              </p>
            </div>
            <p className="mt-6 border-t border-calcite-100/10 pt-5 text-[13px] leading-relaxed text-calcite-100/55">
              Atención directa del taller: revisamos stock, coordinamos
              pedidos por mayor y despachamos a todo Chile.
            </p>
          </div>
        </address>
      </div>
    </section>
  );
};

export default CtaBand;
