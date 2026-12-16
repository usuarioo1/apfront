'use client';
import React, { useEffect, useState, useContext } from 'react';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import { CartContext } from '@/contexts/CartContext';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { getAccesorios } from '../../accesorios/accesoriosApi';
import { getAros } from '../../aros/arosApi';
import { getCadenas } from '../../cadenas/cadenasApi';
import { getColgantes } from '../../colgantes/colgantesApi';
import { getCollares } from '../../collares/collaresApi';
import { getConjuntos } from '../../conjuntos/conjuntosApi';
import { getFiguras } from '../../figuras/figurasApi';
import { getPulseras } from '../../pulseras/pulserasApi';

const fetchAllProductos = async () => {
    const results = await Promise.allSettled([
        getAccesorios(),
        getAros(),
        getCadenas(),
        getColgantes(),
        getCollares(),
        getConjuntos(),
        getFiguras(),
        getPulseras(),
    ]);

    return results.flatMap((result) =>
        result.status === 'fulfilled' && Array.isArray(result.value) ? result.value : []
    );
};

export default function CatalogoProductoIdPage() {
    const params = useParams();
    const { productoId } = params;
    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addItem } = useContext(CartContext);

    useEffect(() => {
        let active = true;
        const fetchProducto = async () => {
            setLoading(true);
            setProducto(null);
            try {
                const productos = await fetchAllProductos();
                if (!active) return;
                const found = productos.find(
                    (p) => p._id === productoId || p.id === productoId
                );
                setProducto(found || null);
            } catch (error) {
                console.error('Error al obtener el producto:', error);
                if (active) setProducto(null);
            } finally {
                if (active) setLoading(false);
            }
        };
        fetchProducto();
        return () => {
            active = false;
        };
    }, [productoId]);

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center bg-white" role="status" aria-live="polite">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-12 w-12 animate-spin rounded-full border-2 border-ink/15 border-t-pyrite-500" aria-hidden="true"></div>
                    <p className="text-sm uppercase tracking-[0.2em] text-ink/65">Cargando pieza…</p>
                </div>
            </div>
        );
    }

    if (!producto) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center bg-white px-4">
                <div className="flex flex-col items-center py-16 text-center">
                    <h1 className="font-serif text-3xl leading-[1.1] text-ink sm:text-4xl">
                        Pieza <em className="italic text-pyrite-600">no encontrada</em>
                    </h1>
                    <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink/65">
                        Puede que esta pieza ya no esté disponible.
                    </p>
                    <Link
                        href="/catalogo"
                        className="group mt-8 inline-flex items-center gap-3 bg-pyrite-400 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                    >
                        Volver al catálogo
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.4} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        );
    }

    const parsePrice = (value) => {
        if (value === null || value === undefined || (typeof value === 'string' && value.trim() === '')) return null;
        const numberValue = Number(value);
        return Number.isFinite(numberValue) ? numberValue : null;
    };

    const precioDetalle = parsePrice(producto.precio) ?? 0;
    const precioMayor = parsePrice(producto.precio_por_mayor);
    const precioMayorFinal = precioMayor ?? precioDetalle;
    const precioMayorTexto = `$${Math.round(precioMayorFinal)}`;

    return (
        <div className="bg-white">
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
                {/* Vuelta al catálogo */}
                <Link
                    href="/catalogo"
                    className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/65 transition-colors duration-200 hover:text-pyrite-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                >
                    <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    Volver al catálogo
                </Link>

                <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14">
                    {/* Imagen con zoom */}
                    <div className="lg:col-span-5">
                        <div className="border border-ink/10 bg-calcite-100 p-6 sm:p-10">
                            <Zoom>
                                <img
                                    className="w-full cursor-zoom-in object-contain"
                                    src={producto.img}
                                    alt={producto.name}
                                    onContextMenu={(e) => e.preventDefault()}
                                />
                            </Zoom>
                        </div>
                        <p className="mt-3 text-center text-[13px] font-semibold uppercase tracking-[0.22em] text-ink/65">
                            Haz clic en la imagen para ampliar
                        </p>
                    </div>

                    {/* Ficha */}
                    <div className="flex flex-col lg:col-span-7">
                        <h1 className="font-serif text-3xl leading-[1.1] text-ink sm:text-4xl lg:text-5xl">
                            {producto.name}
                        </h1>
                        <p className="tabular mt-3 text-sm text-ink/65">
                            Código: {producto.codigo || 'No disponible'}
                        </p>

                        <div className="mt-8 max-w-md space-y-3 text-sm">
                            <div className="flex items-baseline justify-between border-b border-ink/10 pb-3">
                                <span className="text-[13px] uppercase tracking-[0.14em] text-ink/65">Detalle</span>
                                <span className="tabular text-lg font-semibold text-ink">${Math.round(precioDetalle)}</span>
                            </div>
                            <div className="flex items-baseline justify-between border-b border-ink/10 pb-3">
                                <span className="text-[13px] uppercase tracking-[0.14em] text-ink/65">Mayor</span>
                                <span className="tabular text-lg font-semibold text-ink">{precioMayorTexto}</span>
                            </div>
                            <div className="flex items-baseline justify-between border-b border-ink/10 pb-3">
                                <span className="text-[13px] uppercase tracking-[0.14em] text-ink/65">Stock</span>
                                <span className="tabular text-lg font-medium text-ink/80">{producto.stock}</span>
                            </div>
                        </div>

                        <div className="mt-8">
                            <button
                                type="button"
                                onClick={() => addItem(producto)}
                                className="inline-flex w-full items-center justify-center gap-3 bg-pyrite-400 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 sm:w-auto"
                            >
                                Agregar al carrito
                            </button>
                        </div>

                        {producto.descripcion && (
                            <div className="mt-10 max-w-[62ch] border-t border-ink/10 pt-6">
                                <p className="text-base leading-relaxed text-ink/75">{producto.descripcion}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
