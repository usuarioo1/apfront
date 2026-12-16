'use client'
import React, { useState, useContext } from 'react';
import Link from 'next/link';
import { CartContext } from '@/contexts/CartContext';
import { ChevronDown, Menu, ShoppingCart, X } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isProductsOpen, setIsProductsOpen] = useState(false);
    const { cartItems } = useContext(CartContext);
    const cantidadTotal = cartItems.reduce((total, item) => total + item.quantity, 0);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const productCategories = [
        // { href: "/ofertas", name: "Ofertas" },
        { href: "/colgantes", name: "Colgantes" },
        { href: "/pulseras", name: "Pulseras" },
        { href: "/conjuntos", name: "Conjuntos" },
        { href: "/collares", name: "Collares" },
        { href: "/aros", name: "Aros" },
        { href: "/figuras", name: "Figuras" },
        { href: "/cadenas", name: "Cadenas" },
        { href: "/accesorios", name: "Accesorios" },
        { href: "/catalogo", name: "Todos los productos" }
    ];

    return (
        <nav className="sticky top-0 z-50 border-b border-pyrite-400/20 bg-lapis-950/95 backdrop-blur-md supports-[backdrop-filter]:bg-lapis-950/85" aria-label="Navegación principal">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between sm:h-20">

                    {/* Marca */}
                    <Link href='/' className="group flex shrink-0 items-center gap-3">
                        <svg className="h-6 w-6 text-pyrite-400 transition-transform duration-500 group-hover:rotate-[18deg] sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                            <path d="M7 3h10l4 6-9 12L3 9l4-6z" />
                            <path d="M3 9h18M12 3l-3 6 3 12 3-12-3-6z" />
                        </svg>
                        <span className="flex flex-col leading-none">
                            <span className="font-serif text-xl text-calcite-50 sm:text-2xl">
                                Artesanías <em className="text-pyrite-300">Pachy</em>
                            </span>
                            <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.32em] text-calcite-100/50 sm:block">
                                Lapislázuli de Chile
                            </span>
                        </span>
                    </Link>

                    {/* Menú Desktop */}
                    <div className="hidden items-center gap-8 lg:flex xl:gap-10">
                        <Link href="/" className="nav-link">
                            Inicio
                        </Link>

                        <Link href='/about' className="nav-link">
                            Quiénes Somos
                        </Link>

                        {/* Dropdown Productos */}
                        <div
                            className="relative"
                            onMouseEnter={() => setIsProductsOpen(true)}
                            onMouseLeave={() => setIsProductsOpen(false)}
                        >
                            <button
                                className="nav-link flex items-center gap-1.5"
                                aria-expanded={isProductsOpen}
                                aria-haspopup="true"
                                onClick={() => setIsProductsOpen(!isProductsOpen)}
                            >
                                Productos
                                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${isProductsOpen ? 'rotate-180' : ''}`} strokeWidth={2} />
                            </button>

                            <div
                                className={`absolute left-0 top-full w-60 origin-top border border-pyrite-400/20 bg-lapis-900 py-2 shadow-lift transition-all duration-300 ${
                                    isProductsOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
                                }`}
                            >
                                {productCategories.map((category) => (
                                    <Link
                                        key={category.href}
                                        href={category.href}
                                        className="block px-5 py-2.5 text-sm text-calcite-100/75 transition-colors duration-200 hover:bg-pyrite-400/10 hover:text-pyrite-300"
                                        onClick={() => setIsProductsOpen(false)}
                                    >
                                        {category.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <Link href="/contacto" className="nav-link">
                            Contacto
                        </Link>
                    </div>

                    {/* Carrito y Menú Mobile */}
                    <div className="flex items-center gap-1 sm:gap-3">
                        {/* Carrito */}
                        <div className="group relative flex items-center">
                            <Link href="/cart" aria-label={`Carrito, ${cantidadTotal} productos`} className="rounded-sm p-2 text-calcite-100 transition-colors duration-200 hover:bg-pyrite-400/10 hover:text-pyrite-300">
                                <div className="relative">
                                    <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.8} />
                                    {cantidadTotal > 0 && (
                                        <span className="tabular absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-pyrite-400 px-1 text-[10px] font-bold text-lapis-950 sm:h-5 sm:min-w-5 sm:text-[11px]">
                                            {cantidadTotal > 99 ? '99+' : cantidadTotal}
                                        </span>
                                    )}
                                </div>
                            </Link>

                            {/* Carrito Dropdown - Desktop hover */}
                            <div className="invisible absolute right-0 top-full mt-3 w-72 translate-y-2 border border-pyrite-400/20 bg-lapis-900 p-5 opacity-0 shadow-lift transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                                <p className="text-center font-serif text-xl text-calcite-50">
                                    {cantidadTotal} {cantidadTotal === 1 ? 'pieza' : 'piezas'}
                                </p>
                                <p className="mt-1 text-center text-xs uppercase tracking-[0.2em] text-calcite-100/50">en tu carrito</p>
                                <Link href='/cart' className="mt-4 block bg-pyrite-400 py-2.5 text-center text-sm font-semibold uppercase tracking-[0.12em] text-lapis-950 transition-colors duration-200 hover:bg-pyrite-300">
                                    Ver carrito
                                </Link>
                            </div>
                        </div>

                        {/* Botón Menú Mobile */}
                        <button
                            onClick={toggleMenu}
                            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
                            aria-expanded={isOpen}
                            className="rounded-sm p-2 text-calcite-100 transition-colors duration-200 hover:bg-pyrite-400/10 hover:text-pyrite-300 lg:hidden"
                        >
                            {isOpen ? <X className="h-6 w-6" strokeWidth={1.8} /> : <Menu className="h-6 w-6" strokeWidth={1.8} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Menú Mobile */}
            <div className={`overflow-hidden border-pyrite-400/20 bg-lapis-950 transition-all duration-300 lg:hidden ${isOpen ? 'max-h-[80vh] overflow-y-auto border-t opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="space-y-1 px-4 py-5 sm:px-6">
                    <Link
                        href="/"
                        className="block rounded-sm px-3 py-3 text-sm uppercase tracking-[0.16em] text-calcite-100/85 transition-colors hover:bg-pyrite-400/10 hover:text-pyrite-300"
                        onClick={() => setIsOpen(false)}
                    >
                        Inicio
                    </Link>

                    <Link
                        href="/about"
                        className="block rounded-sm px-3 py-3 text-sm uppercase tracking-[0.16em] text-calcite-100/85 transition-colors hover:bg-pyrite-400/10 hover:text-pyrite-300"
                        onClick={() => setIsOpen(false)}
                    >
                        Quiénes Somos
                    </Link>

                    {/* Productos Mobile */}
                    <div className="py-2">
                        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-pyrite-400">Productos</p>
                        <div className="grid grid-cols-2 gap-1">
                            {productCategories.map((category) => (
                                <Link
                                    key={category.href}
                                    href={category.href}
                                    className="block rounded-sm px-3 py-2.5 text-sm text-calcite-100/70 transition-colors hover:bg-pyrite-400/10 hover:text-pyrite-300"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {category.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <Link
                        href="/contacto"
                        className="block rounded-sm px-3 py-3 text-sm uppercase tracking-[0.16em] text-calcite-100/85 transition-colors hover:bg-pyrite-400/10 hover:text-pyrite-300"
                        onClick={() => setIsOpen(false)}
                    >
                        Contacto
                    </Link>

                    {/* Carrito Mobile */}
                    <div className="mt-3 border-t border-calcite-100/10 pt-3">
                        <Link
                            href='/cart'
                            className="flex items-center justify-between rounded-sm px-3 py-3 text-sm uppercase tracking-[0.16em] text-calcite-100/85 transition-colors hover:bg-pyrite-400/10 hover:text-pyrite-300"
                            onClick={() => setIsOpen(false)}
                        >
                            <span className="flex items-center gap-2">
                                <ShoppingCart className="h-4 w-4" strokeWidth={1.8} />
                                Ver carrito
                            </span>
                            {cantidadTotal > 0 && (
                                <span className="tabular flex h-6 min-w-6 items-center justify-center rounded-full bg-pyrite-400 px-1.5 text-[11px] font-bold text-lapis-950">
                                    {cantidadTotal > 99 ? '99+' : cantidadTotal}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
