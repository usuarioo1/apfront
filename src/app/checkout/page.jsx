'use client';
import React, { useContext, useState, useEffect } from 'react';
import Link from 'next/link';
import { CartContext } from '@/contexts/CartContext';
import Pago from '@/components/Pago';
import FranjaInformativa from '@/components/WholeSale';
import {
    ArrowLeft,
    ArrowRight,
    BadgeCheck,
    Check,
    ChevronDown,
    Copy,
    Landmark,
    ShieldCheck,
} from 'lucide-react';

const CUENTA_BANCARIA = '2197239-8';

const CheckoutPage = () => {
    const { cartItems, isHydrated } = useContext(CartContext);
    const [costoEnvio, setCostoEnvio] = useState(0);
    const [mostrarTransferencia, setMostrarTransferencia] = useState(false);
    const [cuentaCopiada, setCuentaCopiada] = useState(false);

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

    const getSubtotal = () =>
        cartItems.reduce((acc, item) => acc + getPrecioBase(item) * item.quantity, 0);

    const isMayorCompra = () => getSubtotal() > 100000;

    const calcularSubtotalConMayor = () => {
        const aplicarMayor = isMayorCompra();
        return cartItems.reduce((acc, item) => {
            const precioUnitario = aplicarMayor ? getPrecioMayor(item) : getPrecioBase(item);
            return acc + precioUnitario * item.quantity;
        }, 0);
    };

    useEffect(() => {
        const costo = localStorage.getItem('costoEnvio');
        if (costo) {
            const parsed = parseInt(costo, 10);
            if (Number.isFinite(parsed) && parsed >= 0) {
                setCostoEnvio(parsed);
            }
        }
    }, []);

    // Disparar evento InitiateCheckout cuando se carga la página de checkout
    useEffect(() => {
        if (cartItems.length > 0 && typeof window !== 'undefined' && window.fbq) {
            const subtotal = cartItems.reduce((acc, item) => {
                const precio = Number(item.precio);
                const precioBase = Number.isFinite(precio) ? precio : 0;
                return acc + precioBase * item.quantity;
            }, 0);

            const aplicarMayor = subtotal > 100000;
            const subtotalConMayor = cartItems.reduce((acc, item) => {
                const precio = Number(item.precio);
                const precioBase = Number.isFinite(precio) ? precio : 0;
                const precioMayor = Number(item.precio_por_mayor);
                const precioUnitario =
                    aplicarMayor && Number.isFinite(precioMayor) && precioMayor > 0
                        ? precioMayor
                        : precioBase;

                return acc + precioUnitario * item.quantity;
            }, 0);

            const subtotalFinal = Math.round(subtotalConMayor);
            const envio = subtotalFinal > 100000 ? 0 : costoEnvio;
            const total = (subtotalFinal + envio).toFixed(0);
            const contents = cartItems.map((item) => {
                const precio = Number(item.precio);
                const precioBase = Number.isFinite(precio) ? precio : 0;
                const precioMayor = Number(item.precio_por_mayor);
                const itemPrice =
                    aplicarMayor && Number.isFinite(precioMayor) && precioMayor > 0
                        ? precioMayor
                        : precioBase;

                return {
                    id: item._id,
                    quantity: item.quantity,
                    item_price: itemPrice,
                };
            });

            window.fbq('track', 'InitiateCheckout', {
                value: parseFloat(total),
                currency: 'CLP',
                contents: contents,
                num_items: cartItems.reduce((acc, item) => acc + item.quantity, 0),
            });
        }
    }, [cartItems, costoEnvio]);

    const calcularTotal = () => {
        const subtotalFinal = Math.round(calcularSubtotalConMayor());
        const envio = subtotalFinal > 100000 ? 0 : costoEnvio;
        return (subtotalFinal + envio).toFixed(0);
    };

    const handlePaymentAttempt = (paymentMethod) => {
        if (typeof window !== 'undefined' && window.fbq) {
            const total = calcularTotal();
            const aplicarMayor = isMayorCompra();
            const contents = cartItems.map((item) => ({
                id: item._id,
                quantity: item.quantity,
                item_price: aplicarMayor ? getPrecioMayor(item) : getPrecioBase(item),
            }));

            window.fbq('track', 'AddPaymentInfo', {
                value: parseFloat(total),
                currency: 'CLP',
                contents: contents,
                payment_method: paymentMethod,
            });
        }
    };

    const handleToggleTransferencia = () => {
        const next = !mostrarTransferencia;
        setMostrarTransferencia(next);
        if (next) {
            handlePaymentAttempt('bank_transfer');
        }
    };

    const handleCopiarCuenta = async () => {
        try {
            await navigator.clipboard.writeText(CUENTA_BANCARIA);
            setCuentaCopiada(true);
            setTimeout(() => setCuentaCopiada(false), 2000);
        } catch (err) {
            console.error('No se pudo copiar el número de cuenta:', err);
        }
    };

    const esMayor = isMayorCompra();
    const subtotalConMayorRedondeado = Math.round(calcularSubtotalConMayor());
    const esEnvioGratis = subtotalConMayorRedondeado > 100000;
    const totalCalculado = calcularTotal();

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
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                    <h1 className="font-serif text-4xl leading-[1.05] text-calcite-50 sm:text-5xl">
                        Completar <em className="italic text-pyrite-300">pago</em>
                    </h1>
                    <p className="mt-4 max-w-[62ch] text-pretty text-base leading-relaxed text-calcite-100/75">
                        Elige tu medio de pago para confirmar tu pedido en Artesanías Pachy.
                    </p>
                </div>
            </section>

            <FranjaInformativa />

            {cartItems.length > 0 && esMayor && (
                <div className="border-b border-pyrite-400/25 bg-lapis-900" role="status">
                    <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
                        <BadgeCheck className="h-4 w-4 shrink-0 text-pyrite-400" strokeWidth={2.2} aria-hidden="true" />
                        <p className="text-center text-sm leading-snug text-calcite-100/85">
                            <span className="font-semibold text-pyrite-300">
                                Compra por mayor activa
                            </span>{' '}
                            {esEnvioGratis
                                ? '— precios mayoristas y envío gratis aplicados en este pedido.'
                                : '— precios mayoristas aplicados (envío gratis en totales sobre $100.000).'}
                        </p>
                    </div>
                </div>
            )}

            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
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
                                Agrega al menos una pieza de lapislázuli antes de proceder al pago.
                            </p>
                            <Link
                                href="/catalogo"
                                className="group mt-8 inline-flex items-center gap-3 bg-pyrite-400 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                            >
                                Explorar el catálogo
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.4} aria-hidden="true" />
                            </Link>
                        </div>
                    ) : (
                        <>
                            <Link
                                href="/form"
                                className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/65 transition-colors duration-200 hover:text-pyrite-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                            >
                                <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                                Volver a datos de envío
                            </Link>

                            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
                                {/* Medios de pago */}
                                <div className="space-y-6 lg:col-span-7">
                                    {/* Mercado Pago */}
                                    <div className="border border-ink/10 bg-white p-6 sm:p-8">
                                        <div className="flex items-start gap-3">
                                            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-pyrite-600" strokeWidth={2} aria-hidden="true" />
                                            <div>
                                                <h2 className="font-serif text-3xl leading-[1.1] text-ink">
                                                    Completar <em className="italic text-pyrite-600">pago online</em>
                                                </h2>
                                                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink/65">
                                                    Paga de forma segura a través de Mercado Pago con tarjeta de débito, crédito o tu cuenta.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-6">
                                            <Pago
                                                total={totalCalculado}
                                                onInitiate={() => handlePaymentAttempt('mercadopago')}
                                            />
                                        </div>
                                    </div>

                                    {/* Transferencia bancaria */}
                                    <div className="border border-ink/10 bg-white p-6 sm:p-8">
                                        <div className="flex items-start gap-3">
                                            <Landmark className="mt-1 h-5 w-5 shrink-0 text-pyrite-600" strokeWidth={2} aria-hidden="true" />
                                            <div>
                                                <h2 className="font-serif text-2xl leading-snug text-ink">
                                                    Pago con transferencia
                                                </h2>
                                                <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-ink/65">
                                                    Transfiere directamente a nuestra cuenta corriente Banco Santander y envíanos tu comprobante por correo.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-6">
                                            <button
                                                type="button"
                                                aria-expanded={mostrarTransferencia}
                                                aria-controls="datos-transferencia"
                                                onClick={handleToggleTransferencia}
                                                className={`inline-flex w-full items-center justify-center gap-2.5 border px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 sm:w-auto ${
                                                    mostrarTransferencia
                                                        ? 'border-ink/25 bg-white text-ink hover:border-ink'
                                                        : 'border-ink bg-ink text-calcite-100 hover:bg-lapis-800'
                                                }`}
                                            >
                                                {mostrarTransferencia ? 'Ocultar datos de transferencia' : 'Pago con transferencia'}
                                                <ChevronDown
                                                    className={`h-4 w-4 transition-transform duration-200 ${mostrarTransferencia ? 'rotate-180' : ''}`}
                                                    strokeWidth={2}
                                                    aria-hidden="true"
                                                />
                                            </button>
                                        </div>

                                        {mostrarTransferencia && (
                                            <div
                                                id="datos-transferencia"
                                                className="mt-6 border border-ink/10 bg-calcite-100 p-5 sm:p-6"
                                            >
                                                <p className="text-sm leading-relaxed text-ink/80">
                                                    Envía una foto del comprobante de pago al correo{' '}
                                                    <a
                                                        href="mailto:artesaniaspachyml@gmail.com?subject=Pago%20v%C3%ADa%20transferencia"
                                                        className="font-semibold text-pyrite-700 underline underline-offset-4 transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 focus-visible:ring-offset-calcite-100"
                                                    >
                                                        artesaniaspachyml@gmail.com
                                                    </a>{' '}
                                                    con el asunto <strong className="font-semibold text-ink">&ldquo;Pago vía transferencia&rdquo;</strong>.
                                                </p>

                                                <dl className="mt-5 divide-y divide-ink/10 text-sm">
                                                    <div className="flex flex-col justify-between gap-1 py-3 first:pt-0 sm:flex-row sm:items-baseline">
                                                        <dt className="text-[13px] uppercase tracking-[0.14em] text-ink/70">
                                                            Nombre
                                                        </dt>
                                                        <dd className="font-semibold text-ink">
                                                            Héctor González Jofré
                                                        </dd>
                                                    </div>
                                                    <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline">
                                                        <dt className="text-[13px] uppercase tracking-[0.14em] text-ink/70">
                                                            Cuenta corriente
                                                        </dt>
                                                        <dd className="font-semibold text-ink">
                                                            Banco Santander
                                                        </dd>
                                                    </div>
                                                    <div className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center">
                                                        <dt className="text-[13px] uppercase tracking-[0.14em] text-ink/70">
                                                            Número de cuenta
                                                        </dt>
                                                        <dd className="flex items-center gap-3">
                                                            <span className="tabular font-semibold text-ink">
                                                                {CUENTA_BANCARIA}
                                                            </span>
                                                            <button
                                                                type="button"
                                                                onClick={handleCopiarCuenta}
                                                                className="inline-flex items-center gap-1.5 border border-ink/20 bg-white px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 focus-visible:ring-offset-calcite-100"
                                                            >
                                                                {cuentaCopiada ? (
                                                                    <>
                                                                        <Check className="h-3.5 w-3.5 text-pyrite-700" strokeWidth={2.4} aria-hidden="true" />
                                                                        Copiado
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <Copy className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                                                                        Copiar
                                                                    </>
                                                                )}
                                                            </button>
                                                        </dd>
                                                    </div>
                                                    <div className="flex flex-col justify-between gap-1 py-3 last:pb-0 sm:flex-row sm:items-baseline">
                                                        <dt className="text-[13px] uppercase tracking-[0.14em] text-ink/70">
                                                            Monto de la compra
                                                        </dt>
                                                        <dd className="tabular font-semibold text-ink">
                                                            ${totalCalculado}
                                                        </dd>
                                                    </div>
                                                </dl>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Resumen de la compra */}
                                <aside className="lg:col-span-5">
                                    <div className="h-fit border border-ink/10 bg-calcite-100 p-6 sm:p-7 lg:sticky lg:top-28">
                                        <h2 className="font-serif text-2xl leading-snug text-ink">
                                            Resumen de Compra
                                        </h2>

                                        <ul className="mt-5 divide-y divide-ink/10">
                                            {cartItems.map((item) => {
                                                const precioFinal = esMayor ? getPrecioMayor(item) : getPrecioBase(item);
                                                return (
                                                    <li key={item._id} className="flex items-center gap-4 py-4 first:pt-0">
                                                        {item.img && (
                                                            <div className="h-16 w-16 shrink-0 overflow-hidden border border-ink/10 bg-white">
                                                                <img
                                                                    src={item.img}
                                                                    alt={item.name}
                                                                    className="h-full w-full object-contain"
                                                                />
                                                            </div>
                                                        )}
                                                        <div className="min-w-0 flex-1">
                                                            <p className="font-serif text-lg leading-snug text-ink">
                                                                {item.name}
                                                            </p>
                                                            <p className="tabular mt-1 text-sm text-ink/70">
                                                                ${Math.round(precioFinal)} c/u × {item.quantity}
                                                            </p>
                                                            {esMayor && (
                                                                <span className="mt-0.5 block text-xs font-semibold uppercase tracking-[0.12em] text-pyrite-700">
                                                                    Precio por mayor
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="tabular shrink-0 text-right text-sm font-semibold text-ink">
                                                            ${Math.round(precioFinal * item.quantity)}
                                                        </p>
                                                    </li>
                                                );
                                            })}
                                        </ul>

                                        <div className="mt-4 space-y-3 border-t border-ink/10 pt-5 text-sm">
                                            <div className="flex items-baseline justify-between">
                                                <span className="text-[13px] uppercase tracking-[0.14em] text-ink/70">
                                                    Subtotal piezas
                                                </span>
                                                <span className="tabular font-semibold text-ink">
                                                    ${subtotalConMayorRedondeado}
                                                </span>
                                            </div>
                                            <div className="flex items-baseline justify-between">
                                                <span className="text-[13px] uppercase tracking-[0.14em] text-ink/70">
                                                    Costo de Envío
                                                </span>
                                                {esEnvioGratis ? (
                                                    <span className="font-semibold text-pyrite-700">
                                                        Envío gratis
                                                    </span>
                                                ) : (
                                                    <span className="tabular font-semibold text-ink">
                                                        ${costoEnvio}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mt-5 border-t border-ink/10 pt-5">
                                            <div className="flex items-baseline justify-between gap-4">
                                                <span className="text-[13px] font-semibold uppercase tracking-[0.2em] text-ink/70">
                                                    Total
                                                </span>
                                                <span className="tabular font-serif text-4xl leading-none text-ink">
                                                    ${totalCalculado}
                                                </span>
                                            </div>
                                            {esMayor && esEnvioGratis ? (
                                                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                                                    Descuento por mayor y envío gratis aplicados.
                                                </p>
                                            ) : esMayor ? (
                                                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                                                    Precios por mayor aplicados. Envío gratis en totales sobre $100.000.
                                                </p>
                                            ) : esEnvioGratis ? (
                                                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                                                    Envío gratis incluido por compra superior a $100.000.
                                                </p>
                                            ) : null}
                                        </div>
                                    </div>
                                </aside>
                            </div>
                        </>
                    )}
                </div>
            </section>
        </div>
    );
};

export default CheckoutPage;
