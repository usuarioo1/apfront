'use client';
import { useContext, useEffect } from 'react';
import { CartContext } from '@/contexts/CartContext';

export default function ClearCartOnSuccess() {
    const { clearCart } = useContext(CartContext);

    useEffect(() => {
        clearCart();
        try {
            localStorage.removeItem('orderId');
            localStorage.removeItem('costoEnvio');
        } catch (error) {
            console.error('Error limpiando datos temporales de compra:', error);
        }
    }, [clearCart]);

    return null;
}
