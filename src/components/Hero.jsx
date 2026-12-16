import React from "react";
import Link from "next/link";
import { ArrowRight, Hand, Truck, Boxes, ShieldCheck } from "lucide-react";

const HERO_IMAGE =
  "https://res.cloudinary.com/dpbpyzl96/image/upload/v1729386317/apweb/b4anjv95ulg2sqkmc9cj.jpg";

const fieldNotes = [
  { icon: Hand, title: "Hecho a mano", detail: "Taller propio, piezas únicas" },
  { icon: Truck, title: "Envío gratis", detail: "Compras sobre $100.000" },
  { icon: Boxes, title: "Precios por mayor", detail: "Tiendas y vendedores particulares" },
  { icon: ShieldCheck, title: "Pago seguro", detail: "Pagos con MercadoPago" },
];

const Hero = () => {
  return (
    <section className="relative isolate flex min-h-[620px] flex-col overflow-hidden bg-lapis-950 lg:min-h-[calc(100svh-5rem)]">
      {/* Fotografía de la piedra en bruto */}
      <img
        src={HERO_IMAGE}
        alt="Piedras de lapislázuli chileno en bruto, con vetas doradas de pirita"
        className="absolute inset-0 -z-20 h-full w-full animate-drift object-cover object-[center_38%]"
        loading="eager"
        fetchPriority="high"
      />

      {/* Scrims para legibilidad */}
      <div
        className="absolute inset-0 -z-10 lg:hidden"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(180deg, rgba(9,18,41,.58) 0%, rgba(9,18,41,.2) 40%, rgba(9,18,41,.45) 68%, rgba(9,18,41,.92) 100%)",
        }}
      />
      <div
        className="absolute inset-0 -z-10 hidden lg:block"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(80deg, rgba(9,18,41,.94) 0%, rgba(11,23,52,.86) 32%, rgba(13,27,60,.5) 60%, rgba(13,27,60,.22) 100%)",
        }}
      />
      <div
        className="absolute inset-0 -z-10 hidden lg:block"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(180deg, rgba(9,18,41,.55) 0%, rgba(9,18,41,0) 26%, rgba(9,18,41,.08) 62%, rgba(9,18,41,.9) 100%)",
        }}
      />

      {/* Curvas de nivel — veta de pirita */}
      <svg
        className="pointer-events-none absolute -right-24 top-0 -z-10 hidden h-full w-[46rem] opacity-90 lg:block xl:-right-10"
        viewBox="0 0 720 900"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
        aria-hidden="true"
      >
        <path
          pathLength="1"
          className="contour-path animate-draw"
          d="M420 80 C 540 10, 680 20, 700 140 C 722 260, 640 340, 560 330 C 480 320, 380 260, 400 170 C 412 116, 448 92, 500 96"
          stroke="#E4C26A"
          strokeOpacity="0.4"
          strokeWidth="1.4"
        />
        <path
          pathLength="1"
          className="contour-path animate-draw"
          d="M455 130 C 550 78, 655 88, 668 175 C 682 268, 620 310, 566 302 C 500 292, 430 245, 448 180 C 457 148, 480 136, 510 140"
          stroke="#E4C26A"
          strokeOpacity="0.26"
          strokeWidth="1.2"
        />
        <path
          pathLength="1"
          className="contour-path animate-draw"
          d="M492 178 C 552 142, 628 150, 636 205 C 644 264, 604 284, 570 278 C 524 270, 486 240, 498 196 C 503 178, 516 172, 528 174"
          stroke="#E4C26A"
          strokeOpacity="0.15"
          strokeWidth="1"
        />
        <path
          pathLength="1"
          className="contour-path animate-draw"
          d="M360 620 C 470 580, 600 610, 660 580 C 700 560, 716 540, 730 520"
          stroke="#E4C26A"
          strokeOpacity="0.2"
          strokeWidth="1.2"
        />
        <path
          pathLength="1"
          className="contour-path animate-draw"
          d="M330 668 C 470 622, 610 656, 680 622 C 706 609, 720 596, 732 584"
          stroke="#E4C26A"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
      </svg>

      {/* Coordenadas de la tienda */}
      <p
        className="tabular absolute right-6 top-24 hidden text-right text-[11px] font-medium uppercase leading-[2.1] tracking-[0.28em] text-pyrite-400/80 xl:right-8 lg:block"
        aria-label="Ubicación de la tienda"
      >
        33.44° S — 70.65° O<br />
        Santiago · Chile<br />
        Galería Plaza de Armas
      </p>

      {/* Contenido */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-12 pt-32 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <h1 className="max-w-4xl font-serif text-[clamp(3rem,7.5vw,6rem)] leading-[1.04] text-calcite-50">
          El azul de la cordillera,{" "}
          <em className="block italic text-pyrite-300 sm:inline">hecho joya</em>
        </h1>
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-calcite-100/80 lg:text-xl">
          Joyas artesanales de lapislázuli chileno y plata alpaca, hechas a
          mano una por una. Aros, collares, pulseras y conjuntos únicos, con
          despacho a todo Chile.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="/catalogo"
            className="group inline-flex items-center justify-center gap-3 bg-pyrite-400 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift sm:inline-flex"
          >
            Explorar el catálogo
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.4} />
          </Link>
          <Link
            href="#categorias"
            className="inline-flex items-center justify-center border border-calcite-100/35 px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-calcite-50 transition-colors duration-300 hover:border-pyrite-400 hover:text-pyrite-300"
          >
            Ver categorías
          </Link>
        </div>
      </div>

      {/* Franja de notas de campo */}
      <div className="relative border-t border-pyrite-400/20 bg-lapis-950/70 backdrop-blur-sm">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-pyrite-400/10 lg:grid-cols-4">
          {fieldNotes.map(({ icon: Icon, title, detail }, i) => (
            <div
              key={title}
              className={`flex items-start gap-3 px-4 py-5 sm:px-6 lg:py-6 ${i >= 2 ? "border-t border-pyrite-400/10 lg:border-t-0" : ""}`}
            >
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-pyrite-400" strokeWidth={1.8} aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.22em] text-pyrite-300">
                  {title}
                </dt>
                <dd className="mt-1 text-[13px] leading-snug text-calcite-100/70">
                  {detail}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
