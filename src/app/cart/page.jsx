'use client';
import { useContext, useState } from 'react';
import { CartContext } from '@/contexts/CartContext';
import Link from 'next/link';
import FranjaInformativa from '@/components/WholeSale';
import { useRouter } from 'next/navigation';
import { ArrowRight, BadgeCheck, Minus, Plus } from 'lucide-react';

const Carrito = () => {
    const { cartItems, addItem, removeItem, isHydrated } = useContext(CartContext);
    const [isNavigating, setIsNavigating] = useState(false);
    const router = useRouter();

    const handleContinuarCompra = () => {
        if (isNavigating || cartItems.length === 0) {
            return;
        }

        setIsNavigating(true);
        router.push('/form');
    };

    const getStock = (item) => {
        const stock = Number(item.stock);
        return Number.isFinite(stock) && stock >= 0 ? stock : null;
    };

    const getPrecioBase = (item) => {
        const precio = Number(item.precio);
        return Number.isFinite(precio) ? precio : 0;
    };

    const getPrecioMayor = (item) => {
        const precioMayor = Number(item.precio_por_mayor);
        if (Number.isFinite(precioMayor) && precioMayor > 0) {
            return precioMayor;
        }

        return getPrecioBase(item);
    };

    // Calcular el total del carrito
    const calcularSubtotal = () => cartItems.reduce((acc, item) => acc + getPrecioBase(item) * item.quantity, 0);

    // Obtener los datos del carrito con descuento si aplica
    const obtenerCarritoConDescuento = () => {
        const subtotal = calcularSubtotal();
        const aplicarDescuento = subtotal > 100000;

        // Si aplica descuento, calcular los precios individuales con descuento
        const itemsConDescuento = cartItems.map((item) => ({
            ...item,
            precioDescuento: aplicarDescuento ? getPrecioMayor(item) : getPrecioBase(item),
        }));

        // Calcular el nuevo total con los precios descontados
        const totalConDescuento = itemsConDescuento.reduce(
            (acc, item) => acc + item.precioDescuento * item.quantity,
            0
        );

        return { items: itemsConDescuento, total: Math.round(totalConDescuento), esMayor: aplicarDescuento };
    };

    const { items: cartItemsConDescuento, total, esMayor } = obtenerCarritoConDescuento();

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
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
                    <h1 className="font-serif text-4xl leading-[1.05] text-calcite-50 sm:text-5xl">
                        Tu <em className="italic text-pyrite-300">carrito</em>
                    </h1>
                    <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-calcite-100/75">
                        Revisa tus piezas y ajusta las cantidades antes de
                        continuar con la compra.
                    </p>
                </div>
            </section>

            <FranjaInformativa />

            {esMayor && (
                <div className="border-b border-pyrite-400/25 bg-lapis-900" role="status">
                    <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
                        <BadgeCheck className="h-4 w-4 shrink-0 text-pyrite-400" strokeWidth={2.2} aria-hidden="true" />
                        <p className="text-center text-sm leading-snug text-calcite-100/85">
                            <span className="font-semibold text-pyrite-300">
                                Estás comprando a precios por mayor
                            </span>{' '}
                            — cada pieza de tu carrito se cobra a su valor
                            mayorista.
                        </p>
                    </div>
                </div>
            )}

            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                    {!isHydrated ? (
                        <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-live="polite">
                            <div className="flex flex-col items-center gap-4">
                                <div className="h-10 w-10 animate-spin rounded-full border-2 border-ink/15 border-t-pyrite-500" aria-hidden="true"></div>
                                <p className="text-sm uppercase tracking-[0.2em] text-ink/65">Cargando carrito…</p>
                            </div>
                        </div>
                    ) : cartItems.length === 0 ? (
                        <div className="flex flex-col items-center py-16 text-center lg:py-24">
                            <h2 className="font-serif text-3xl leading-[1.1] text-ink sm:text-4xl">
                                Tu carrito está <em className="italic text-pyrite-600">vacío</em>
                            </h2>
                            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink/65">
                                Explora el catálogo y añade tu primera pieza de
                                lapislázuli chileno.
                            </p>
                            <Link
                                href="/catalogo"
                                className="group mt-8 inline-flex items-center gap-3 bg-pyrite-400 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift"
                            >
                                Explorar el catálogo
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.4} aria-hidden="true" />
                            </Link>
                        </div>
                    ) : (
                        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                            {/* Líneas del carrito */}
                            <ul className="lg:col-span-7">
                                {cartItemsConDescuento.map((item) => {
                                    const stock = getStock(item);
                                    const maximoAlcanzado = stock !== null && item.quantity >= stock;

                                    return (
                                        <li
                                            key={item._id}
                                            className="flex flex-col gap-5 border-t border-ink/10 py-6 first:border-t-0 first:pt-0 sm:flex-row sm:items-center"
                                        >
                                            {/* Imagen */}
                                            <div className="h-24 w-24 shrink-0 overflow-hidden border border-ink/10 bg-calcite-100">
                                                <img
                                                    src={item.img}
                                                    alt={item.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>

                                            {/* Producto */}
                                            <div className="min-w-0 flex-1">
                                                <h2 className="font-serif text-xl leading-snug text-ink">
                                                    {item.name}
                                                </h2>
                                                <p className="tabular mt-1 text-sm text-ink/65">
                                                    ${Math.round(item.precioDescuento)}
                                                    {esMayor && (
                                                        <span className="text-ink/50"> · precio por mayor</span>
                                                    )}
                                                    {stock !== null && (
                                                        <span className={`ml-2 ${maximoAlcanzado ? 'text-pyrite-700' : 'text-ink/50'}`}>
                                                            · {maximoAlcanzado ? `Stock máximo alcanzado (${stock})` : `Stock disponible: ${stock}`}
                                                        </span>
                                                    )}
                                                </p>
                                            </div>

                                            {/* Stepper de cantidad */}
                                            <div className="flex items-center gap-3 sm:shrink-0">
                                                <div className="flex items-center border border-ink/20">
                                                    <button
                                                        className="flex h-10 w-10 items-center justify-center text-ink transition-colors duration-200 hover:bg-calcite-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-500"
                                                        onClick={() => removeItem(item._id)}
                                                        aria-label={`Quitar una unidad de ${item.name}`}
                                                    >
                                                        <Minus className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                                                    </button>
                                                    <span className="tabular min-w-8 text-center text-sm font-semibold text-ink">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        className={`flex h-10 w-10 items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-500 ${
                                                            maximoAlcanzado
                                                                ? 'cursor-not-allowed text-ink/25'
                                                                : 'text-ink hover:bg-calcite-100'
                                                        }`}
                                                        onClick={() => addItem(item)}
                                                        disabled={maximoAlcanzado}
                                                        aria-label={`Añadir una unidad de ${item.name}`}
                                                    >
                                                        <Plus className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Total de línea */}
                                            <p className="tabular min-w-24 text-right text-base font-semibold text-ink sm:shrink-0">
                                                ${Math.round(item.precioDescuento * item.quantity)}
                                            </p>
                                        </li>
                                    );
                                })}
                            </ul>

                            {/* Resumen */}
                            <aside className="lg:col-span-5">
                                <div className="h-fit border border-ink/10 bg-calcite-100 p-7 lg:sticky lg:top-28">
                                    <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-ink/60">
                                        Total
                                    </h2>
                                    <p className="tabular mt-3 font-serif text-5xl leading-none text-ink">
                                        ${total}
                                    </p>
                                    {esMayor && (
                                        <p className="mt-3 text-sm leading-relaxed text-ink/70">
                                            Precio por mayor aplicado en cada
                                            pieza.
                                        </p>
                                    )}
                                    <p className="mt-2 text-sm leading-relaxed text-ink/70">
                                        {total > 100000
                                            ? 'Envío gratis incluido por compra superior a $100.000.'
                                            : 'El envío se calcula según tu región (gratis en totales sobre $100.000).'}
                                    </p>
                                    <div className="mt-6 border-t border-ink/10 pt-6">
                                        <button
                                            type="button"
                                            onClick={handleContinuarCompra}
                                            disabled={isNavigating || cartItems.length === 0}
                                            className={`group inline-flex w-full items-center justify-center gap-3 py-4 text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 ${
                                                isNavigating || cartItems.length === 0
                                                    ? 'cursor-not-allowed bg-ink/10 text-ink/40'
                                                    : 'bg-pyrite-400 text-lapis-950 shadow-gold hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift'
                                            }`}
                                        >
                                            {isNavigating ? (
                                                <>
                                                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-lapis-950 border-t-transparent" aria-hidden="true"></span>
                                                    Cargando...
                                                </>
                                            ) : (
                                                <>
                                                    Continuar con la Compra
                                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.4} aria-hidden="true" />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Carrito;
