'use client';
import { useState } from 'react';
import axios from 'axios';
import { apiCreatePreference } from '@/utils/api';
import { ArrowRight } from 'lucide-react';

const Pago = ({ total, onInitiate }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const createPreference = async () => {
        const orderId = localStorage.getItem('orderId');
        const response = await axios.post(apiCreatePreference, {
            title: 'Productos del carrito',
            quantity: 1,
            price: total,
            orderId,
        });

        return response.data;
    };

    const getCheckoutUrl = (data) => {
        const directUrl = data?.init_point || data?.initPoint;
        if (typeof directUrl === 'string' && directUrl.startsWith('https://')) {
            return directUrl;
        }
        if (data?.id) {
            return `https://www.mercadopago.cl/checkout/v1/redirect?pref_id=${encodeURIComponent(data.id)}`;
        }
        return null;
    };

    const handleBuy = async () => {
        if (isLoading) return;
        onInitiate?.();
        setIsLoading(true);
        setError('');

        try {
            const data = await createPreference();
            const checkoutUrl = getCheckoutUrl(data);

            if (checkoutUrl) {
                window.location.assign(checkoutUrl);
                return;
            }

            setError('No pudimos iniciar el pago con Mercado Pago. Intenta nuevamente.');
            setIsLoading(false);
        } catch (err) {
            console.error('Error al crear preferencia de pago:', err);
            setError('Ocurrió un problema al conectar con Mercado Pago. Intenta nuevamente en unos segundos.');
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <button
                type="button"
                onClick={handleBuy}
                disabled={isLoading}
                className={`group inline-flex w-full items-center justify-center gap-3 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2 sm:w-auto ${
                    isLoading
                        ? 'cursor-not-allowed bg-ink/10 text-ink/75'
                        : 'bg-pyrite-400 text-lapis-950 shadow-gold hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift'
                }`}
            >
                {isLoading ? (
                    <>
                        <span
                            className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent"
                            aria-hidden="true"
                        ></span>
                        Redirigiendo a Mercado Pago…
                    </>
                ) : (
                    <>
                        Pagar
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={2.4} aria-hidden="true" />
                    </>
                )}
            </button>

            {error && (
                <div
                    role="alert"
                    className="border border-red-800/25 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-950"
                >
                    {error}
                </div>
            )}
        </div>
    );
};

export default Pago;
