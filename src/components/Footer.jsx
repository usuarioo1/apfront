import React from "react";
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";

const storeLinks = [
    { href: "/colgantes", name: "Colgantes" },
    { href: "/pulseras", name: "Pulseras" },
    { href: "/conjuntos", name: "Conjuntos" },
    { href: "/collares", name: "Collares" },
    { href: "/aros", name: "Aros" },
    { href: "/figuras", name: "Figuras" },
    { href: "/cadenas", name: "Cadenas" },
    { href: "/accesorios", name: "Accesorios" },
    { href: "/catalogo", name: "Todos los productos" },
];

const Footer = () => {
    return (
        <footer className="border-t border-pyrite-400/15 bg-lapis-950 text-calcite-100">
            <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
                {/* Marca */}
                <div className="lg:col-span-4">
                    <Link href="/" className="inline-flex items-center gap-3 group">
                        <svg className="h-6 w-6 text-pyrite-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                            <path d="M7 3h10l4 6-9 12L3 9l4-6z" />
                            <path d="M3 9h18M12 3l-3 6 3 12 3-12-3-6z" />
                        </svg>
                        <span className="font-serif text-2xl text-calcite-50">
                            Artesanías <em className="text-pyrite-300">Pachy</em>
                        </span>
                    </Link>
                    <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-calcite-100/60">
                        Joyería artesanal de lapislázuli chileno, hecha a mano
                        en nuestro taller y despachada a todo Chile.
                    </p>
                    <div className="mt-6 flex gap-3">
                        <a
                            href="https://www.facebook.com/artesaniaspachy"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook de Artesanías Pachy"
                            className="flex h-10 w-10 items-center justify-center border border-calcite-100/20 text-calcite-100/70 transition-colors duration-300 hover:border-pyrite-400 hover:text-pyrite-300"
                        >
                            <Facebook className="h-4 w-4" strokeWidth={1.8} />
                        </a>
                        <a
                            href="https://www.instagram.com/artesaniaspachy"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram de Artesanías Pachy"
                            className="flex h-10 w-10 items-center justify-center border border-calcite-100/20 text-calcite-100/70 transition-colors duration-300 hover:border-pyrite-400 hover:text-pyrite-300"
                        >
                            <Instagram className="h-4 w-4" strokeWidth={1.8} />
                        </a>
                    </div>
                </div>

                {/* Tienda */}
                <nav className="lg:col-span-3" aria-label="Categorías de la tienda">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-pyrite-400">
                        Tienda
                    </h3>
                    <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 lg:grid-cols-1">
                        {storeLinks.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href} className="text-sm text-calcite-100/65 transition-colors duration-200 hover:text-pyrite-300">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Empresa */}
                <nav className="lg:col-span-2" aria-label="Enlaces de la empresa">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-pyrite-400">
                        Empresa
                    </h3>
                    <ul className="mt-5 space-y-2.5">
                        <li>
                            <Link href="/about" className="text-sm text-calcite-100/65 transition-colors duration-200 hover:text-pyrite-300">
                                Sobre nosotros
                            </Link>
                        </li>
                        <li>
                            <Link href="/contacto" className="text-sm text-calcite-100/65 transition-colors duration-200 hover:text-pyrite-300">
                                Contacto
                            </Link>
                        </li>
                        <li>
                            <Link href="/terminos" className="text-sm text-calcite-100/65 transition-colors duration-200 hover:text-pyrite-300">
                                Términos y condiciones
                            </Link>
                        </li>
                    </ul>
                </nav>

                {/* Contacto */}
                <div className="lg:col-span-3">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-pyrite-400">
                        Contacto
                    </h3>
                    <address className="mt-5 space-y-2 text-sm not-italic leading-relaxed text-calcite-100/65">
                        <p>
                            Monjitas 873, Local 577
                            <br />
                            Galería Plaza de Armas
                            <br />
                            Santiago, Chile
                        </p>
                        <p className="tabular pt-2">
                            <a href="tel:+56938677974" className="transition-colors duration-200 hover:text-pyrite-300">
                                +56 9 3867 7974
                            </a>
                        </p>
                    </address>
                </div>
            </div>

            {/* Barra inferior */}
            <div className="border-t border-calcite-100/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
                    <p className="text-center text-[13px] text-calcite-100/50 sm:text-left">
                        Todos los derechos reservados a{" "}
                        <strong className="font-semibold text-calcite-100/80">
                            Artesanías Pachy
                        </strong>{" "}
                        &copy; {new Date().getFullYear()}
                    </p>
                    <div className="flex items-center gap-5">
                        <a
                            href="https://www.mercadopago.cl"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Pagos con MercadoPago"
                            className="opacity-90 transition-opacity duration-200 hover:opacity-100"
                        >
                            <img
                                src="https://res.cloudinary.com/dpbpyzl96/image/upload/v1727738308/apweb/uaon8rdv9yujayialvro.png"
                                alt="Mercado Pago"
                                className="h-7 w-auto"
                                loading="lazy"
                            />
                        </a>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-calcite-100/60">
                            Hecho en Chile
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
