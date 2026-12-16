'use client';
import React, { useContext, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CartContext } from '@/contexts/CartContext';
import { apiSaveOrder } from '@/utils/api';
import FranjaInformativa from '@/components/WholeSale';
import { ArrowLeft, ArrowRight, BadgeCheck } from 'lucide-react';

const REGIONES = [
    "Arica y Parinacota",
    "Tarapacá",
    "Antofagasta",
    "Atacama",
    "Coquimbo",
    "Valparaíso",
    "Metropolitana de Santiago",
    "Libertador General Bernardo O'Higgins",
    "Maule",
    "Ñuble",
    "Biobío",
    "La Araucanía",
    "Los Ríos",
    "Los Lagos",
    "Aysén del General Carlos Ibáñez del Campo",
    "Magallanes y de la Antártica Chilena",
];

const COSTOS_ENVIO = {
    "Arica y Parinacota": 10500,
    "Tarapacá": 10000,
    "Antofagasta": 9500,
    "Atacama": 8500,
    "Coquimbo": 7500,
    "Valparaíso": 7000,
    "Metropolitana de Santiago": 5000,
    "Libertador General Bernardo O'Higgins": 6500,
    "Maule": 7000,
    "Ñuble": 8000,
    "Biobío": 8500,
    "La Araucanía": 9000,
    "Los Ríos": 9500,
    "Los Lagos": 10000,
    "Aysén del General Carlos Ibáñez del Campo": 12500,
    "Magallanes y de la Antártica Chilena": 16000,
};

export default function Component() {
    const { cartItems, isHydrated } = useContext(CartContext);
    const router = useRouter();

    const [conFactura, setConFactura] = useState(false);
    const [facturaData, setFacturaData] = useState({
        razonSocial: '',
        rutEmpresa: '',
        direccionEmpresa: '',
        comunaEmpresa: '',
        giroEmpresa: '',
        regionEmpresa: '',
    });

    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        telefono: '',
        rut: '',
        region: '',
        comuna: '',
        direccion: '',
        referencia: '',
    });

    const [isLoading, setIsLoading] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const handleFacturaChange = (e) => {
        const { name, value } = e.target;
        setFacturaData((prev) => ({ ...prev, [name]: value }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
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

    const getSubtotal = () =>
        cartItems.reduce((acc, item) => acc + getPrecioBase(item) * item.quantity, 0);

    const isMayorCompra = () => getSubtotal() > 100000;

    const calcularTotal = () => {
        const aplicarMayor = isMayorCompra();
        return cartItems.reduce((acc, item) => {
            const precioUnitario = aplicarMayor ? getPrecioMayor(item) : getPrecioBase(item);
            return acc + precioUnitario * item.quantity;
        }, 0);
    };

    const esMayor = isMayorCompra();
    const totalProductos = Math.round(calcularTotal());
    const esEnvioGratis = totalProductos > 100000;
    const costoEnvioActual = esEnvioGratis ? 0 : (COSTOS_ENVIO[formData.region] || 0);
    const totalConEnvio = totalProductos + costoEnvioActual;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isLoading || cartItems.length === 0) return;

        setIsLoading(true);
        setSubmitError('');

        const total = Math.round(calcularTotal());
        const aplicarMayor = isMayorCompra();
        const envioGratis = total > 100000;
        const costoEnvio = envioGratis ? 0 : (COSTOS_ENVIO[formData.region] || 0);

        const cartItemsConId = cartItems.map((item) => ({
            _id: item._id,
            codigo: item.codigo,
            img: item.img,
            name: item.name,
            quantity: item.quantity,
            precio: aplicarMayor ? getPrecioMayor(item) : getPrecioBase(item),
        }));

        const dataToSend = {
            ...formData,
            cartItems: cartItemsConId,
            total,
            costoEnvio,
            conFactura: conFactura ? [facturaData] : [],
        };

        try {
            const response = await fetch(apiSaveOrder, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dataToSend),
            });

            const result = await response.json();

            if (response.ok && result.order?._id) {
                localStorage.setItem('orderId', result.order._id);
                localStorage.setItem('costoEnvio', dataToSend.costoEnvio);
                router.push('/checkout');
            } else {
                setSubmitError(
                    result?.message || 'No pudimos registrar tu pedido. Verifica tus datos e intenta nuevamente.'
                );
            }
        } catch (error) {
            console.error('Error al enviar datos:', error);
            setSubmitError('Ocurrió un problema de conexión al registrar tu pedido. Intenta nuevamente.');
        } finally {
            setIsLoading(false);
        }
    };

    const inputClass =
        'w-full border border-ink/20 bg-white px-4 py-3 text-base text-ink placeholder:text-ink/55 transition-colors duration-200 focus:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2';

    const labelClass =
        'mb-2 block text-[13px] font-semibold uppercase tracking-[0.18em] text-ink/70';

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
                        Datos de <em className="italic text-pyrite-300">envío</em>
                    </h1>
                    <p className="mt-4 max-w-[62ch] text-pretty text-base leading-relaxed text-calcite-100/75">
                        Completa tus datos de despacho y facturación para continuar al pago seguro.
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
                                Agrega al menos una pieza de lapislázuli antes de completar tus datos de envío.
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
                                href="/cart"
                                className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/65 transition-colors duration-200 hover:text-pyrite-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                            >
                                <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                                Volver al carrito
                            </Link>

                            <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-12">
                                {/* Formulario */}
                                <div className="lg:col-span-7">
                                    <h2 className="font-serif text-3xl leading-[1.1] text-ink">
                                        Formulario de <em className="italic text-pyrite-600">Envío</em>
                                    </h2>
                                    <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink/65">
                                        El costo de envío se calcula automáticamente según tu región.
                                    </p>

                                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                                        <div className="grid gap-6 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="nombre" className={labelClass}>
                                                    Nombre
                                                </label>
                                                <input
                                                    type="text"
                                                    id="nombre"
                                                    name="nombre"
                                                    autoComplete="name"
                                                    value={formData.nombre}
                                                    onChange={handleChange}
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="rut" className={labelClass}>
                                                    RUT
                                                </label>
                                                <input
                                                    type="text"
                                                    id="rut"
                                                    name="rut"
                                                    value={formData.rut}
                                                    onChange={handleChange}
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid gap-6 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="email" className={labelClass}>
                                                    Correo Electrónico
                                                </label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    autoComplete="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    className={inputClass}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="telefono" className={labelClass}>
                                                    Teléfono
                                                </label>
                                                <input
                                                    type="tel"
                                                    id="telefono"
                                                    name="telefono"
                                                    autoComplete="tel"
                                                    value={formData.telefono}
                                                    onChange={handleChange}
                                                    className={inputClass}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid gap-6 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="region" className={labelClass}>
                                                    Región
                                                </label>
                                                <select
                                                    id="region"
                                                    name="region"
                                                    value={formData.region}
                                                    onChange={handleChange}
                                                    required
                                                    className={inputClass}
                                                >
                                                    <option value="">Seleccione una región</option>
                                                    {REGIONES.map((region) => (
                                                        <option key={region} value={region}>
                                                            {region}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div>
                                                <label htmlFor="comuna" className={labelClass}>
                                                    Comuna
                                                </label>
                                                <input
                                                    type="text"
                                                    id="comuna"
                                                    name="comuna"
                                                    value={formData.comuna}
                                                    onChange={handleChange}
                                                    className={inputClass}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="direccion" className={labelClass}>
                                                Dirección
                                            </label>
                                            <input
                                                type="text"
                                                id="direccion"
                                                name="direccion"
                                                autoComplete="street-address"
                                                value={formData.direccion}
                                                onChange={handleChange}
                                                className={inputClass}
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="referencia" className={labelClass}>
                                                Referencia
                                            </label>
                                            <textarea
                                                id="referencia"
                                                name="referencia"
                                                value={formData.referencia}
                                                onChange={handleChange}
                                                rows={3}
                                                className={`${inputClass} resize-y`}
                                            />
                                        </div>

                                        {/* Factura opcional */}
                                        <div className="border border-ink/10 bg-calcite-100 p-5">
                                            <label
                                                htmlFor="conFactura"
                                                className="inline-flex cursor-pointer items-center gap-3 text-sm font-semibold text-ink"
                                            >
                                                <input
                                                    id="conFactura"
                                                    type="checkbox"
                                                    checked={conFactura}
                                                    onChange={() => setConFactura((prev) => !prev)}
                                                    className="h-4 w-4 accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                                                />
                                                <span>¿Necesitas factura?</span>
                                            </label>

                                            {conFactura && (
                                                <div className="mt-5 border-t border-ink/10 pt-5">
                                                    <h3 className="font-serif text-2xl leading-snug text-ink">
                                                        Datos para Factura
                                                    </h3>
                                                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                                                        <div>
                                                            <label htmlFor="razonSocial" className={labelClass}>
                                                                Razón Social
                                                            </label>
                                                            <input
                                                                id="razonSocial"
                                                                type="text"
                                                                name="razonSocial"
                                                                value={facturaData.razonSocial}
                                                                onChange={handleFacturaChange}
                                                                className={inputClass}
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label htmlFor="rutEmpresa" className={labelClass}>
                                                                RUT Empresa
                                                            </label>
                                                            <input
                                                                id="rutEmpresa"
                                                                type="text"
                                                                name="rutEmpresa"
                                                                value={facturaData.rutEmpresa}
                                                                onChange={handleFacturaChange}
                                                                className={inputClass}
                                                                required
                                                            />
                                                        </div>
                                                        <div className="sm:col-span-2">
                                                            <label htmlFor="direccionEmpresa" className={labelClass}>
                                                                Dirección Empresa
                                                            </label>
                                                            <input
                                                                id="direccionEmpresa"
                                                                type="text"
                                                                name="direccionEmpresa"
                                                                value={facturaData.direccionEmpresa}
                                                                onChange={handleFacturaChange}
                                                                className={inputClass}
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label htmlFor="comunaEmpresa" className={labelClass}>
                                                                Comuna Empresa
                                                            </label>
                                                            <input
                                                                id="comunaEmpresa"
                                                                type="text"
                                                                name="comunaEmpresa"
                                                                value={facturaData.comunaEmpresa}
                                                                onChange={handleFacturaChange}
                                                                className={inputClass}
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label htmlFor="regionEmpresa" className={labelClass}>
                                                                Región Empresa
                                                            </label>
                                                            <input
                                                                id="regionEmpresa"
                                                                type="text"
                                                                name="regionEmpresa"
                                                                value={facturaData.regionEmpresa}
                                                                onChange={handleFacturaChange}
                                                                className={inputClass}
                                                                required
                                                            />
                                                        </div>
                                                        <div className="sm:col-span-2">
                                                            <label htmlFor="giroEmpresa" className={labelClass}>
                                                                Giro Empresa
                                                            </label>
                                                            <input
                                                                id="giroEmpresa"
                                                                type="text"
                                                                name="giroEmpresa"
                                                                value={facturaData.giroEmpresa}
                                                                onChange={handleFacturaChange}
                                                                className={inputClass}
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {submitError && (
                                            <div
                                                role="alert"
                                                className="border border-red-800/25 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-950"
                                            >
                                                {submitError}
                                            </div>
                                        )}

                                        <div>
                                            <button
                                                type="submit"
                                                disabled={isLoading || cartItems.length === 0}
                                                className={`group inline-flex w-full items-center justify-center gap-3 py-4 text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 ${
                                                    isLoading || cartItems.length === 0
                                                        ? 'cursor-not-allowed bg-ink/10 text-ink/50'
                                                        : 'bg-pyrite-400 text-lapis-950 shadow-gold hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift'
                                                }`}
                                            >
                                                {isLoading ? (
                                                    <>
                                                        <span
                                                            className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-lapis-950 border-t-transparent"
                                                            aria-hidden="true"
                                                        ></span>
                                                        Procesando...
                                                    </>
                                                ) : (
                                                    <>
                                                        Ir a pagar
                                                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.4} aria-hidden="true" />
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </div>

                                {/* Resumen de la compra */}
                                <aside className="lg:col-span-5">
                                    <div className="h-fit border border-ink/10 bg-calcite-100 p-6 sm:p-7 lg:sticky lg:top-28">
                                        <h2 className="font-serif text-2xl leading-snug text-ink">
                                            Resumen de la Compra
                                        </h2>

                                        <ul className="mt-5 divide-y divide-ink/10">
                                            {cartItems.map((item) => {
                                                const precioFinal = esMayor ? getPrecioMayor(item) : getPrecioBase(item);
                                                return (
                                                    <li key={item._id} className="flex items-center gap-4 py-4 first:pt-0">
                                                        <div className="h-16 w-16 shrink-0 overflow-hidden border border-ink/10 bg-white">
                                                            <img
                                                                src={item.img}
                                                                alt={item.name}
                                                                className="h-full w-full object-contain"
                                                            />
                                                        </div>
                                                        <div className="min-w-0 flex-1">
                                                            <p className="font-serif text-lg leading-snug text-ink">
                                                                {item.name}
                                                            </p>
                                                            <p className="tabular mt-1 text-sm text-ink/70">
                                                                ${Math.round(precioFinal)} c/u × {item.quantity}
                                                            </p>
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
                                                    ${totalProductos}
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
                                                ) : !formData.region ? (
                                                    <span className="text-ink/70">
                                                        Selecciona tu región
                                                    </span>
                                                ) : (
                                                    <span className="tabular font-semibold text-ink">
                                                        ${costoEnvioActual}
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
                                                    ${totalConEnvio}
                                                </span>
                                            </div>
                                            {esMayor && esEnvioGratis ? (
                                                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                                                    Compra por mayor — envío gratis incluido.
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
}
