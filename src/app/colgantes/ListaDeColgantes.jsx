'use client';
import React, { useEffect, useState, useContext } from 'react';
import { getColgantes } from './colgantesApi'; // Función para obtener todos los colgantes
import Link from 'next/link';
import { CartContext } from '@/contexts/CartContext'; // Importamos el contexto del carrito
import { ArrowRight, ShoppingCart } from 'lucide-react';

export default function ListaDeColgantes() {
    const [colgantes, setColgantes] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addItem } = useContext(CartContext); // Usamos la función addItem desde el contexto

    const parsePrice = (value) => {
        const numberValue = Number(value);
        return Number.isFinite(numberValue) ? numberValue : null;
    };

    useEffect(() => {
        const fetchColgantes = async () => {
            try {
                const data = await getColgantes();
                setColgantes(data);
            } catch (error) {
                console.error('Error fetching colgantes:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchColgantes();
    }, []);

    useEffect(() => {
        // Deshabilitar clic derecho en imágenes
        const disableRightClickOnImages = (e) => {
            if (e.target.tagName === 'IMG') {
                e.preventDefault();
            }
        };

        document.addEventListener('contextmenu', disableRightClickOnImages);

        return () => {
            document.removeEventListener('contextmenu', disableRightClickOnImages);
        };
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-12 w-12 animate-spin rounded-full border-2 border-ink/15 border-t-pyrite-500" aria-hidden="true"></div>
                    <p className="text-sm uppercase tracking-[0.2em] text-ink/50">Cargando piezas…</p>
                </div>
            </div>
        );
    }

    // Función para añadir un colgante al carrito
    const handleAddToCart = (colgante) => {
        addItem(colgante); // Añadimos el producto al carrito usando la función addItem del contexto
    };

    return (
        <section className="bg-white">
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
                {colgantes.length === 0 ? (
                    <div className="flex flex-col items-center py-16 text-center lg:py-24">
                        <h2 className="font-serif text-3xl leading-[1.1] text-ink sm:text-4xl">
                            No hay piezas <em className="italic text-pyrite-600">disponibles</em>
                        </h2>
                        <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink/65">
                            Revisa las demás categorías o el catálogo completo.
                        </p>
                        <Link
                            href="/catalogo"
                            className="group mt-8 inline-flex items-center gap-3 bg-pyrite-400 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift"
                        >
                            Ver el catálogo
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.4} aria-hidden="true" />
                        </Link>
                    </div>
                ) : (
                    <>
                        <p className="tabular mt-2 text-[13px] font-semibold uppercase tracking-[0.2em] text-ink/55">
                            {colgantes.length} {colgantes.length === 1 ? 'pieza' : 'piezas'}
                        </p>
                        <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                            {colgantes.map((colgante) => {
                                const precioMayor = parsePrice(colgante.precio_por_mayor);
                                const precioDetalle = parsePrice(colgante.precio) ?? 0;
                                const precioMayorTexto = `$${Math.round(precioMayor ?? precioDetalle)}`;

                                return (
                                    <div
                                        key={colgante._id}
                                        className="group flex h-full flex-col border border-ink/10 bg-white transition-shadow duration-300 hover:shadow-card"
                                    >
                                        <Link
                                            href={`/colgantes/${colgante._id}`}
                                            className="block overflow-hidden bg-calcite-100"
                                            aria-label={`Ver ${colgante.name}`}
                                        >
                                            <div className="aspect-square">
                                                <img
                                                    src={colgante.img}
                                                    alt={colgante.name}
                                                    className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                                />
                                            </div>
                                        </Link>

                                        <div className="flex flex-grow flex-col p-4">
                                            <h2 className="font-serif text-xl leading-snug text-ink">
                                                <Link href={`/colgantes/${colgante._id}`} className="transition-colors duration-200 hover:text-lapis-800">
                                                    {colgante.name}
                                                </Link>
                                            </h2>

                                            <div className="mt-3 space-y-2 text-sm">
                                                <div className="flex items-baseline justify-between border-b border-ink/10 pb-2">
                                                    <span className="text-[13px] uppercase tracking-[0.14em] text-ink/55">Detalle</span>
                                                    <span className="tabular font-semibold text-ink">${Math.round(colgante.precio)}</span>
                                                </div>
                                                <div className="flex items-baseline justify-between border-b border-ink/10 pb-2">
                                                    <span className="text-[13px] uppercase tracking-[0.14em] text-ink/55">Mayor</span>
                                                    <span className="tabular font-semibold text-ink">{precioMayorTexto}</span>
                                                </div>
                                                <div className="flex items-baseline justify-between">
                                                    <span className="text-[13px] uppercase tracking-[0.14em] text-ink/55">Stock</span>
                                                    <span className="tabular font-medium text-ink/80">{colgante.stock}</span>
                                                </div>
                                            </div>

                                            <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                                                No incluye cadena
                                            </p>

                                            <div className="mt-3 flex-grow"></div>
                                            <button
                                                onClick={() => handleAddToCart(colgante)}
                                                className="group/btn inline-flex w-full items-center justify-center gap-2.5 border border-ink bg-ink py-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-calcite-100 transition-colors duration-200 hover:bg-lapis-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-500 focus-visible:ring-offset-2"
                                            >
                                                <ShoppingCart className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5" strokeWidth={2} aria-hidden="true" />
                                                Añadir al Carrito
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
