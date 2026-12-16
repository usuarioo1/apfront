import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
    {
        href: "/aros",
        title: "Aros",
        image: "https://res.cloudinary.com/dc9kszgso/image/upload/v1732043343/artesanias%20pachy/aros/x100u2qplydrkuwwxxbr.jpg",
    },
    {
        href: "/colgantes",
        title: "Colgantes",
        image: "https://res.cloudinary.com/dpbpyzl96/image/upload/v1729644005/apweb/categorias/aytpslpajger7xqgphuw.jpg",
    },
    {
        href: "/pulseras",
        title: "Pulseras",
        image: "https://res.cloudinary.com/dpbpyzl96/image/upload/v1732673059/apweb/categorias/n7ig73ogksba81il4vf6.jpg",
    },
    {
        href: "/conjuntos",
        title: "Conjuntos",
        image: "https://res.cloudinary.com/dpbpyzl96/image/upload/v1729643715/apweb/categorias/gfvdovj17bxnqwpxsc8r.jpg",
    },
    {
        href: "/collares",
        title: "Collares",
        image: "https://res.cloudinary.com/dpbpyzl96/image/upload/v1732672464/apweb/categorias/p25fdimvekebue4oura0.jpg",
    },
    {
        href: "/figuras",
        title: "Figuras",
        image: "https://res.cloudinary.com/dpbpyzl96/image/upload/v1732672183/apweb/categorias/yenzmeacznb5i0sjoohb.jpg",
    },
    {
        href: "/cadenas",
        title: "Cadenas",
        image: "https://res.cloudinary.com/dc9kszgso/image/upload/v1731939414/artesanias%20pachy/cadenas/uehrmjiwwopvyoq1kunr.webp",
    },
    {
        href: "/accesorios",
        title: "Accesorios",
        image: "https://res.cloudinary.com/dpbpyzl96/image/upload/v1732672510/apweb/categorias/nicrh71xpwqllmypukpl.jpg",
    },
    // {
    //     href: "/ofertas",
    //     title: "OFERTAS",
    //     image: "https://res.cloudinary.com/dpbpyzl96/image/upload/v1732672987/apweb/categorias/wumywjbhylxi1jxbmn2y.png"
    // }
];

const CardCategory = () => {
    return (
        <section id="categorias" className="scroll-mt-24 bg-calcite-100">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <h2 className="max-w-xl font-serif text-4xl leading-[1.08] text-ink sm:text-5xl">
                        Explora por categoría
                    </h2>
                    <Link
                        href="/catalogo"
                        className="group inline-flex items-center gap-2 pb-1 text-[13px] font-semibold uppercase tracking-[0.16em] text-pyrite-600 transition-colors duration-300 hover:text-lapis-800"
                    >
                        Todo el catálogo
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.2} />
                    </Link>
                </div>

                <div className="mt-6 border-t border-ink/10" aria-hidden="true" />

                <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category) => (
                        <Link key={category.href} href={category.href} className="group block">
                            <div className="relative aspect-[4/5] overflow-hidden bg-lapis-900">
                                <img
                                    src={category.image}
                                    alt={category.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                                />
                                {/* Velo inferior para la etiqueta */}
                                <div
                                    className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-90"
                                    aria-hidden="true"
                                    style={{
                                        background:
                                            "linear-gradient(180deg, rgba(9,18,41,0) 46%, rgba(9,18,41,.55) 74%, rgba(9,18,41,.88) 100%)",
                                    }}
                                />
                                {/* Filete de pirita al pasar */}
                                <div
                                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-pyrite-400 transition-transform duration-500 ease-out group-hover:scale-x-100"
                                    aria-hidden="true"
                                />
                                {/* Etiqueta de artefacto */}
                                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                                    <h3 className="font-serif text-3xl text-calcite-50">
                                        {category.title}
                                    </h3>
                                    <span className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-calcite-100/30 text-calcite-50 opacity-0 transition-all duration-300 group-hover:border-pyrite-400 group-hover:text-pyrite-300 group-hover:opacity-100">
                                        <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}

                    {/* Tarjeta de catálogo completo */}
                    <Link href="/catalogo" className="group block">
                        <div className="relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-lapis-950 p-5 sm:p-6">
                            <svg
                                className="pointer-events-none absolute -right-16 -top-10 h-72 w-72"
                                viewBox="0 0 288 288"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path pathLength="1" className="contour-path animate-draw" d="M60 190 C 40 130, 90 70, 150 74 C 210 78, 248 130, 230 182 C 214 228, 150 248, 104 226 C 74 212, 62 200, 60 190 Z" stroke="#E4C26A" strokeOpacity="0.5" strokeWidth="1.4" />
                                <path pathLength="1" className="contour-path animate-draw" d="M92 172 C 82 132, 116 96, 156 100 C 196 104, 220 138, 208 172 C 198 202, 152 214, 122 200 C 104 192, 94 184, 92 172 Z" stroke="#E4C26A" strokeOpacity="0.28" strokeWidth="1.2" />
                                <path pathLength="1" className="contour-path animate-draw" d="M124 156 C 120 134, 138 118, 158 122 C 178 126, 190 144, 182 162 C 176 176, 154 182, 140 174 C 132 170, 126 164, 124 156 Z" stroke="#E4C26A" strokeOpacity="0.16" strokeWidth="1" />
                            </svg>
                            <div>
                                <h3 className="font-serif text-3xl text-calcite-50">
                                    Todo el catálogo
                                </h3>
                                <p className="mt-3 max-w-[30ch] text-[13px] leading-snug text-calcite-100/65">
                                    Las ocho categorías y cada pieza disponible,
                                    en una sola vista.
                                </p>
                                <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-pyrite-300 transition-colors duration-300 group-hover:text-pyrite-400">
                                    Ver ahora
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.2} aria-hidden="true" />
                                </span>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default CardCategory;
