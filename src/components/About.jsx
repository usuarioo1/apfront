import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export default function Component() {
    return (
        <>
            {/* Cabecera de la página */}
            <section className="relative isolate overflow-hidden bg-lapis-950">
                <svg
                    className="pointer-events-none absolute -right-16 top-0 -z-10 hidden h-full w-[28rem] lg:block"
                    viewBox="0 0 448 320"
                    fill="none"
                    preserveAspectRatio="xMaxYMid slice"
                    aria-hidden="true"
                >
                    <path pathLength="1" className="contour-path animate-draw" d="M160 60 C 260 20, 380 44, 404 128 C 426 204, 368 276, 288 272 C 216 268, 148 216, 162 142 C 170 98, 196 78, 232 80" stroke="#E4C26A" strokeOpacity="0.32" strokeWidth="1.3" />
                    <path pathLength="1" className="contour-path animate-draw" d="M196 100 C 264 72, 344 90, 360 150 C 374 202, 334 246, 280 242 C 228 238, 180 200, 192 146 C 198 122, 214 112, 236 114" stroke="#E4C26A" strokeOpacity="0.18" strokeWidth="1.1" />
                    <path pathLength="1" className="contour-path animate-draw" d="M232 138 C 280 122, 326 138, 334 172 C 342 208, 314 232, 278 228 C 244 224, 216 196, 226 164 C 231 148, 240 142, 252 144" stroke="#E4C26A" strokeOpacity="0.1" strokeWidth="1" />
                </svg>
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <h1 className="max-w-2xl font-serif text-5xl leading-[1.05] text-calcite-50 sm:text-6xl">
                        Quiénes{" "}
                        <em className="italic text-pyrite-300">somos</em>
                    </h1>
                    <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-calcite-100/75">
                        El taller detrás de cada pieza de lapislázuli chileno,
                        en pleno centro de Santiago.
                    </p>
                </div>
            </section>

            {/* Cuerpo editorial */}
            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <p className="max-w-[65ch] text-xl leading-relaxed text-ink/90 lg:text-2xl lg:leading-relaxed">
                        Artesanías Pachy es una empresa dedicada a satisfacer
                        eficientemente las demandas de nuestros clientes
                        mediante la producción de piezas artesanales de alta
                        calidad. Nuestra fabricación se complementa con piezas
                        estampadas y micro fusión, lo que nos permite ofrecer
                        un servicio ágil y efectivo.
                    </p>
                    <div className="mt-8 h-px w-24 bg-pyrite-400" aria-hidden="true" />
                </div>
            </section>

            {/* Misión, Visión y Valores */}
            <section className="bg-white">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-24">
                    <div className="lg:col-span-4">
                        <h2 className="font-serif text-4xl leading-[1.08] text-ink lg:sticky lg:top-28">
                            Misión, Visión{" "}
                            <em className="italic text-pyrite-600">y Valores</em>
                        </h2>
                    </div>

                    <dl className="lg:col-span-8">
                        <div className="border-t border-ink/10 py-8 first:border-t-0 first:pt-0 lg:first:pt-2">
                            <dt className="font-serif text-2xl text-ink">Misión</dt>
                            <dd className="mt-3 max-w-[65ch] text-base leading-relaxed text-ink/70">
                                Ser la principal referencia en joyería de
                                lapislázuli, ofreciendo productos de excelencia
                                que reflejen la belleza y la riqueza cultural
                                de Chile.
                            </dd>
                        </div>
                        <div className="border-t border-ink/10 py-8">
                            <dt className="font-serif text-2xl text-ink">Visión</dt>
                            <dd className="mt-3 max-w-[65ch] text-base leading-relaxed text-ink/70">
                                Convertirnos en la marca de joyería de
                                lapislázuli más reconocida a nivel
                                internacional, llevando la belleza y la calidad
                                de nuestros productos a todo el mundo.
                            </dd>
                        </div>
                        <div className="border-t border-ink/10 py-8">
                            <dt className="font-serif text-2xl text-ink">Valores</dt>
                            <dd className="mt-3 max-w-[65ch] text-base leading-relaxed text-ink/70">
                                Pasión, Excelencia, Innovación, Responsabilidad
                                y Compromiso con la Comunidad.
                            </dd>
                        </div>
                    </dl>
                </div>
            </section>

            {/* Nota para compradores internacionales */}
            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
                    <div className="border-t border-ink/10 pt-10">
                        <h2 className="font-serif text-3xl italic text-ink/90">
                            Who We Are
                        </h2>
                        <p className="mt-4 max-w-[70ch] text-sm leading-relaxed text-ink/70">
                            Artesanías Pachy is a company dedicated to
                            efficiently meeting the demands of our clients
                            through the production of high-quality handcrafted
                            pieces. Our manufacturing is complemented by
                            stamped pieces and micro fusion, allowing us to
                            offer an agile and effective service.
                        </p>
                    </div>
                </div>
            </section>

            {/* Cierre: visita y contacto */}
            <section className="border-t border-ink/10 bg-calcite-100">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-8">
                    <div className="flex items-start gap-4">
                        <MapPin className="mt-1.5 h-[22px] w-[22px] shrink-0 text-pyrite-600" strokeWidth={1.8} aria-hidden="true" />
                        <div>
                            <h2 className="font-serif text-3xl leading-[1.1] text-ink">
                                Visítanos en Galería Plaza de Armas
                            </h2>
                            <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-ink/65">
                                Monjitas 873, Local 577, Santiago. Atención
                                directa del taller: stock, pedidos por mayor y
                                despachos a todo Chile.
                            </p>
                        </div>
                    </div>
                    <Link
                        href="/contacto"
                        className="group inline-flex shrink-0 items-center gap-3 border border-ink/25 bg-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-ink transition-colors duration-300 hover:border-pyrite-600 hover:text-pyrite-600"
                    >
                        Escribirnos
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.2} aria-hidden="true" />
                    </Link>
                </div>
            </section>
        </>
    );
}
