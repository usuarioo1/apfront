'use client';
import React, { useEffect, useState, useContext, useCallback, useMemo, useRef } from 'react';
import { CartContext } from '@/contexts/CartContext';
import FranjaInformativa from '@/components/WholeSale';
import { getAccesorios } from '../accesorios/accesoriosApi';
import { getAros } from '../aros/arosApi';
import { getCadenas } from '../cadenas/cadenasApi';
import { getColgantes } from '../colgantes/colgantesApi';
import { getCollares } from '../collares/collaresApi';
import { getConjuntos } from '../conjuntos/conjuntosApi';
import { getFiguras } from '../figuras/figurasApi';
import { getPulseras } from '../pulseras/pulserasApi';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Search, ShoppingCart, X } from 'lucide-react';

const ITEMS_POR_PAGINA = 24;

const getPaginasVisibles = (actual, total) => {
    if (total <= 7) {
        return Array.from({ length: total }, (_, i) => i + 1);
    }
    const pages = [1];
    const start = Math.max(2, actual - 1);
    const end = Math.min(total - 1, actual + 1);
    if (start > 2) pages.push('ellipsis-start');
    for (let i = start; i <= end; i += 1) {
        pages.push(i);
    }
    if (end < total - 1) pages.push('ellipsis-end');
    pages.push(total);
    return pages;
};

const CATEGORIAS = [
    { id: 'colgantes', label: 'Colgantes', fetch: getColgantes },
    { id: 'pulseras', label: 'Pulseras', fetch: getPulseras },
    { id: 'conjuntos', label: 'Conjuntos', fetch: getConjuntos },
    { id: 'collares', label: 'Collares', fetch: getCollares },
    { id: 'aros', label: 'Aros', fetch: getAros },
    { id: 'figuras', label: 'Figuras', fetch: getFiguras },
    { id: 'cadenas', label: 'Cadenas', fetch: getCadenas },
    { id: 'accesorios', label: 'Accesorios', fetch: getAccesorios },
];

const normalizeText = (value) =>
    String(value ?? '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

const CatalogoMasivo = () => {
    const [entradas, setEntradas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [categoriaActiva, setCategoriaActiva] = useState('todas');
    const [busqueda, setBusqueda] = useState('');
    const [paginaActual, setPaginaActual] = useState(1);
    const catalogoRef = useRef(null);
    const { addItem } = useContext(CartContext);

    const parsePrice = (value) => {
        if (value === null || value === undefined || (typeof value === 'string' && value.trim() === '')) return null;
        const numberValue = Number(value);
        return Number.isFinite(numberValue) ? numberValue : null;
    };

    const fetchAll = useCallback(async () => {
        setLoading(true);
        setError(false);
        try {
            const results = await Promise.allSettled(CATEGORIAS.map((cat) => cat.fetch()));
            let okCount = 0;
            const combinados = [];

            results.forEach((result, idx) => {
                if (result.status === 'fulfilled') {
                    okCount += 1;
                    const items = Array.isArray(result.value) ? result.value : [];
                    const cat = CATEGORIAS[idx];
                    items.forEach((producto) => {
                        combinados.push({
                            producto,
                            categoriaId: cat.id,
                            categoriaLabel: cat.label,
                        });
                    });
                } else {
                    console.error(`Error cargando ${CATEGORIAS[idx].id}:`, result.reason);
                }
            });

            if (okCount === 0) {
                setError(true);
                setEntradas([]);
            } else {
                setEntradas(combinados);
            }
        } catch (err) {
            console.error('Error cargando productos:', err);
            setError(true);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAll();
    }, [fetchAll]);

    useEffect(() => {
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

    const conteoPorCategoria = useMemo(() => {
        const counts = {};
        entradas.forEach(({ categoriaId }) => {
            counts[categoriaId] = (counts[categoriaId] || 0) + 1;
        });
        return counts;
    }, [entradas]);

    const filtrados = useMemo(() => {
        const q = normalizeText(busqueda.trim());
        return entradas.filter(({ producto, categoriaId, categoriaLabel }) => {
            if (categoriaActiva !== 'todas' && categoriaId !== categoriaActiva) {
                return false;
            }
            if (!q) return true;
            const nombre = normalizeText(producto.name);
            const codigo = normalizeText(producto.codigo);
            const categoria = normalizeText(categoriaLabel);
            return nombre.includes(q) || codigo.includes(q) || categoria.includes(q);
        });
    }, [entradas, categoriaActiva, busqueda]);

    useEffect(() => {
        setPaginaActual(1);
    }, [categoriaActiva, busqueda]);

    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / ITEMS_POR_PAGINA));
    const paginaSegura = Math.min(paginaActual, totalPaginas);
    const indiceInicio = (paginaSegura - 1) * ITEMS_POR_PAGINA;
    const indiceFin = Math.min(indiceInicio + ITEMS_POR_PAGINA, filtrados.length);

    const paginados = useMemo(
        () => filtrados.slice(indiceInicio, indiceInicio + ITEMS_POR_PAGINA),
        [filtrados, indiceInicio]
    );

    const paginasVisibles = useMemo(
        () => getPaginasVisibles(paginaSegura, totalPaginas),
        [paginaSegura, totalPaginas]
    );

    const irAPagina = (nuevaPagina, { scroll = true } = {}) => {
        const destino = Math.max(1, Math.min(nuevaPagina, totalPaginas));
        if (destino === paginaSegura) return;
        setPaginaActual(destino);
        if (scroll) {
            catalogoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const renderControlesPaginacion = (scrollAlCambiar) => (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
            <button
                type="button"
                onClick={() => irAPagina(paginaSegura - 1, { scroll: scrollAlCambiar })}
                disabled={paginaSegura === 1}
                aria-label="Página anterior"
                className="inline-flex h-10 min-w-[40px] items-center justify-center gap-1.5 border border-ink/15 bg-white px-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:border-ink disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 sm:px-3.5"
            >
                <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">Anterior</span>
            </button>

            {paginasVisibles.map((item) =>
                typeof item === 'string' ? (
                    <span
                        key={item}
                        aria-hidden="true"
                        className="inline-flex h-10 w-7 items-center justify-center text-sm text-ink/65"
                    >
                        …
                    </span>
                ) : (
                    <button
                        key={item}
                        type="button"
                        onClick={() => irAPagina(item, { scroll: scrollAlCambiar })}
                        aria-current={item === paginaSegura ? 'page' : undefined}
                        aria-label={`Página ${item}`}
                        className={`tabular inline-flex h-10 min-w-[40px] items-center justify-center border px-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 ${
                            item === paginaSegura
                                ? 'border-ink bg-ink text-calcite-100'
                                : 'border-ink/15 bg-white text-ink/80 hover:border-ink/40 hover:text-ink'
                        }`}
                    >
                        {item}
                    </button>
                )
            )}

            <button
                type="button"
                onClick={() => irAPagina(paginaSegura + 1, { scroll: scrollAlCambiar })}
                disabled={paginaSegura === totalPaginas}
                aria-label="Página siguiente"
                className="inline-flex h-10 min-w-[40px] items-center justify-center gap-1.5 border border-ink/15 bg-white px-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:border-ink disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 sm:px-3.5"
            >
                <span className="sr-only sm:not-sr-only">Siguiente</span>
                <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
        </div>
    );

    const hayFiltrosActivos = categoriaActiva !== 'todas' || busqueda.trim() !== '';

    const limpiarFiltros = () => {
        setCategoriaActiva('todas');
        setBusqueda('');
        setPaginaActual(1);
    };

    return (
        <div>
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
                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
                    <h1 className="font-serif text-4xl leading-[1.05] text-calcite-50 sm:text-5xl">
                        Catálogo <em className="italic text-pyrite-300">completo</em>
                    </h1>
                    <p className="mt-3 max-w-[62ch] text-pretty text-base leading-relaxed text-calcite-100/75">
                        Todas nuestras joyas y piezas artesanales de lapislázuli chileno en un solo lugar,
                        con despacho a todo Chile.
                    </p>
                </div>
            </section>

            <FranjaInformativa />

            {loading ? (
                <div className="flex min-h-[60vh] items-center justify-center bg-white" role="status" aria-live="polite">
                    <div className="flex flex-col items-center gap-4">
                        <div className="h-12 w-12 animate-spin rounded-full border-2 border-ink/15 border-t-pyrite-500" aria-hidden="true"></div>
                        <p className="text-sm uppercase tracking-[0.2em] text-ink/65">Cargando catálogo…</p>
                    </div>
                </div>
            ) : error ? (
                <section className="bg-white">
                    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
                        <div className="flex flex-col items-center py-16 text-center lg:py-24">
                            <h2 className="font-serif text-3xl leading-[1.1] text-ink sm:text-4xl">
                                No pudimos cargar el <em className="italic text-pyrite-600">catálogo</em>
                            </h2>
                            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink/65">
                                Ocurrió un problema al consultar los productos. Intenta nuevamente en unos segundos.
                            </p>
                            <button
                                type="button"
                                onClick={fetchAll}
                                className="mt-8 inline-flex items-center gap-3 bg-pyrite-400 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                            >
                                Reintentar
                            </button>
                        </div>
                    </div>
                </section>
            ) : entradas.length === 0 ? (
                <section className="bg-white">
                    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
                        <div className="flex flex-col items-center py-16 text-center lg:py-24">
                            <h2 className="font-serif text-3xl leading-[1.1] text-ink sm:text-4xl">
                                No hay piezas <em className="italic text-pyrite-600">disponibles</em>
                            </h2>
                            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink/65">
                                En este momento no encontramos productos cargados en el catálogo.
                            </p>
                            <button
                                type="button"
                                onClick={fetchAll}
                                className="mt-8 inline-flex items-center gap-3 bg-pyrite-400 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                            >
                                Reintentar
                            </button>
                        </div>
                    </div>
                </section>
            ) : (
                <section ref={catalogoRef} className="scroll-mt-24 bg-white">
                    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
                        {/* Controles de filtrado y búsqueda */}
                        <div className="flex flex-col gap-5 border-b border-ink/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
                            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
                                <button
                                    type="button"
                                    aria-pressed={categoriaActiva === 'todas'}
                                    onClick={() => setCategoriaActiva('todas')}
                                    className={`inline-flex items-center gap-2 border px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 ${
                                        categoriaActiva === 'todas'
                                            ? 'border-ink bg-ink text-calcite-100'
                                            : 'border-ink/15 bg-white text-ink/80 hover:border-ink/40 hover:text-ink'
                                    }`}
                                >
                                    Todas
                                    <span className={`tabular text-xs ${categoriaActiva === 'todas' ? 'text-calcite-100/75' : 'text-ink/65'}`}>
                                        {entradas.length}
                                    </span>
                                </button>
                                {CATEGORIAS.map((cat) => {
                                    const count = conteoPorCategoria[cat.id] || 0;
                                    if (count === 0) return null;
                                    const active = categoriaActiva === cat.id;
                                    return (
                                        <button
                                            key={cat.id}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => setCategoriaActiva(cat.id)}
                                            className={`inline-flex items-center gap-2 border px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 ${
                                                active
                                                    ? 'border-ink bg-ink text-calcite-100'
                                                    : 'border-ink/15 bg-white text-ink/80 hover:border-ink/40 hover:text-ink'
                                            }`}
                                        >
                                            {cat.label}
                                            <span className={`tabular text-xs ${active ? 'text-calcite-100/75' : 'text-ink/65'}`}>
                                                {count}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="relative w-full lg:w-80">
                                <label htmlFor="catalogo-buscar" className="sr-only">
                                    Buscar por nombre o código
                                </label>
                                <Search
                                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/65"
                                    strokeWidth={2}
                                    aria-hidden="true"
                                />
                                <input
                                    id="catalogo-buscar"
                                    type="search"
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                    placeholder="Buscar por nombre o código…"
                                    className="w-full border border-ink/20 bg-white py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-ink/65 transition-colors duration-200 focus:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
                                />
                                {busqueda && (
                                    <button
                                        type="button"
                                        onClick={() => setBusqueda('')}
                                        aria-label="Limpiar búsqueda"
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink/65 transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600"
                                    >
                                        <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                                <p className="tabular text-[13px] font-semibold uppercase tracking-[0.2em] text-ink/65" aria-live="polite">
                                    {filtrados.length === 0
                                        ? `0 de ${entradas.length} ${entradas.length === 1 ? 'pieza' : 'piezas'}`
                                        : totalPaginas > 1
                                            ? `Mostrando ${indiceInicio + 1}–${indiceFin} de ${filtrados.length} ${filtrados.length === 1 ? 'pieza' : 'piezas'}`
                                            : hayFiltrosActivos
                                                ? `${filtrados.length} de ${entradas.length} ${entradas.length === 1 ? 'pieza' : 'piezas'}`
                                                : `${entradas.length} ${entradas.length === 1 ? 'pieza' : 'piezas'}`}
                                </p>
                                {hayFiltrosActivos && (
                                    <button
                                        type="button"
                                        onClick={limpiarFiltros}
                                        className="text-[13px] font-semibold uppercase tracking-[0.16em] text-pyrite-600 transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                                    >
                                        Limpiar filtros
                                    </button>
                                )}
                            </div>
                            {totalPaginas > 1 && (
                                <nav aria-label="Paginación superior del catálogo">
                                    {renderControlesPaginacion(false)}
                                </nav>
                            )}
                        </div>

                        {filtrados.length === 0 ? (
                            <div className="flex flex-col items-center py-16 text-center lg:py-24">
                                <h2 className="font-serif text-3xl leading-[1.1] text-ink sm:text-4xl">
                                    Sin <em className="italic text-pyrite-600">coincidencias</em>
                                </h2>
                                <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink/65">
                                    No encontramos piezas que coincidan con tu búsqueda o categoría seleccionada.
                                </p>
                                <button
                                    type="button"
                                    onClick={limpiarFiltros}
                                    className="mt-8 inline-flex items-center gap-3 bg-pyrite-400 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                                >
                                    Ver todas las piezas
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                                    {paginados.map(({ producto, categoriaId }) => {
                                    const productId = producto._id || producto.id;
                                    const precioDetalle = parsePrice(producto.precio) ?? 0;
                                    const precioMayor = parsePrice(producto.precio_por_mayor);
                                    const precioMayorTexto = `$${Math.round(precioMayor ?? precioDetalle)}`;

                                    return (
                                        <div
                                            key={`${categoriaId}-${productId}`}
                                            className="group flex h-full flex-col border border-ink/10 bg-white transition-shadow duration-300 hover:shadow-card"
                                        >
                                            <Link
                                                href={`/catalogo/${productId}`}
                                                className="block overflow-hidden bg-calcite-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                                                aria-label={`Ver ${producto.name}`}
                                            >
                                                <div className="aspect-square">
                                                    <img
                                                        src={producto.img}
                                                        alt={producto.name}
                                                        className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                                    />
                                                </div>
                                            </Link>

                                            <div className="flex flex-grow flex-col p-4">
                                                <h2 className="font-serif text-xl leading-snug text-ink">
                                                    <Link
                                                        href={`/catalogo/${productId}`}
                                                        className="transition-colors duration-200 hover:text-lapis-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                                                    >
                                                        {producto.name}
                                                    </Link>
                                                </h2>

                                                {producto.codigo && (
                                                    <p className="tabular mt-1.5 text-xs uppercase tracking-[0.14em] text-ink/65">
                                                        Código: {producto.codigo}
                                                    </p>
                                                )}

                                                <div className="mt-3 space-y-2 text-sm">
                                                    <div className="flex items-baseline justify-between border-b border-ink/10 pb-2">
                                                        <span className="text-[13px] uppercase tracking-[0.14em] text-ink/65">Detalle</span>
                                                        <span className="tabular font-semibold text-ink">${Math.round(precioDetalle)}</span>
                                                    </div>
                                                    <div className="flex items-baseline justify-between border-b border-ink/10 pb-2">
                                                        <span className="text-[13px] uppercase tracking-[0.14em] text-ink/65">Mayor</span>
                                                        <span className="tabular font-semibold text-ink">{precioMayorTexto}</span>
                                                    </div>
                                                    <div className="flex items-baseline justify-between">
                                                        <span className="text-[13px] uppercase tracking-[0.14em] text-ink/65">Stock</span>
                                                        <span className="tabular font-medium text-ink/80">{producto.stock}</span>
                                                    </div>
                                                </div>

                                                <div className="mt-4 flex-grow"></div>
                                                <button
                                                    type="button"
                                                    onClick={() => addItem(producto)}
                                                    className="group/btn inline-flex w-full items-center justify-center gap-2.5 border border-ink bg-ink py-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-calcite-100 transition-colors duration-200 hover:bg-lapis-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                                                >
                                                    <ShoppingCart className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5" strokeWidth={2} aria-hidden="true" />
                                                    Agregar al carrito
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                                </div>

                                {totalPaginas > 1 && (
                                    <nav
                                        aria-label="Paginación inferior del catálogo"
                                        className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-8 sm:flex-row"
                                    >
                                        <p className="tabular text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/65">
                                            Página {paginaSegura} de {totalPaginas}
                                        </p>
                                        {renderControlesPaginacion(true)}
                                    </nav>
                                )}
                            </>
                        )}
                    </div>
                </section>
            )}
        </div>
    );
};

export default function Page() {
    return <CatalogoMasivo />;
}
