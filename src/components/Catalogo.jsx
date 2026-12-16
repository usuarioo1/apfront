import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Catalogo = ({ imageUrl }) => {
  return (
    <section className="bg-calcite-100 pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/catalogo"
          className="group relative block h-72 overflow-hidden bg-lapis-950 sm:h-80 lg:h-[22rem]"
          aria-label="Ir al catálogo completo"
        >
          <img
            src={imageUrl}
            alt=""
            loading="lazy"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-[center_30%] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
          />
          <div
            className="absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(78deg, rgba(9,18,41,.92) 8%, rgba(11,23,52,.78) 42%, rgba(13,27,60,.42) 78%, rgba(13,27,60,.3) 100%)",
            }}
          />
          <svg
            className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-96 opacity-80 md:block"
            viewBox="0 0 384 352"
            fill="none"
            preserveAspectRatio="xMaxYMid slice"
            aria-hidden="true"
          >
            <path pathLength="1" className="contour-path animate-draw" d="M120 60 C 220 20, 330 40, 356 130 C 378 208, 320 280, 236 276 C 160 272, 90 220, 104 140 C 112 96, 140 76, 180 76" stroke="#E4C26A" strokeOpacity="0.32" strokeWidth="1.3" />
            <path pathLength="1" className="contour-path animate-draw" d="M150 96 C 226 66, 310 82, 328 148 C 344 208, 300 258, 240 254 C 182 250, 126 210, 138 150 C 144 122, 164 108, 192 108" stroke="#E4C26A" strokeOpacity="0.18" strokeWidth="1.1" />
          </svg>

          <div className="relative flex h-full max-w-2xl flex-col justify-center p-6 sm:p-10 lg:p-12">
            <h2 className="font-serif text-4xl leading-[1.06] text-calcite-50 sm:text-5xl">
              Catálogo completo
            </h2>
            <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-calcite-100/75 lg:text-lg">
              Todas las piezas disponibles, en una sola vista: elige por
              categoría o encuentra la que buscas.
            </p>
            <span className="mt-7 inline-flex w-fit items-center gap-3 bg-pyrite-400 px-6 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 transition-colors duration-300 group-hover:bg-pyrite-300">
              Explorar el catálogo
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.4} aria-hidden="true" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
};

export default Catalogo;
