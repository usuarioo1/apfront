'use client';
import { createContext, useCallback, useEffect, useReducer, useState } from 'react';

export const CartContext = createContext();

const CART_STORAGE_KEY = 'ap_cart_items';

const initialState = {
    cartItems: [],
};

const getStockLimit = (item) => {
    const stock = Number(item?.stock);
    return Number.isFinite(stock) && stock >= 0 ? stock : null;
};

const sanitizeCartItems = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw
        .filter((item) => item && typeof item === 'object' && item._id)
        .map((item) => {
            const parsedQty = Number(item.quantity);
            const qty = Number.isFinite(parsedQty) && parsedQty >= 1 ? Math.floor(parsedQty) : 1;
            const stockLimit = getStockLimit(item);
            if (stockLimit !== null && stockLimit <= 0) {
                return null;
            }
            const clampedQty = stockLimit !== null ? Math.min(qty, stockLimit) : qty;
            return { ...item, quantity: clampedQty };
        })
        .filter(Boolean);
};

function reducer(state, action) {
    switch (action.type) {
        case 'HYDRATE_CART':
            return { cartItems: action.items };

        case 'CLEAR_CART':
            return { cartItems: [] };

        case 'ADD_ITEM': {
            const existingItemIndex = state.cartItems.findIndex(
                (item) => item._id === action.item._id
            );

            const stockLimit = getStockLimit(action.item);
            if (stockLimit !== null && stockLimit <= 0) {
                return state;
            }

            if (existingItemIndex !== -1) {
                const updatedCartItems = [...state.cartItems];
                const existingItem = updatedCartItems[existingItemIndex];
                const existingStockLimit = getStockLimit(existingItem);

                if (existingStockLimit !== null && existingItem.quantity >= existingStockLimit) {
                    return state;
                }

                updatedCartItems[existingItemIndex] = {
                    ...existingItem,
                    quantity: existingItem.quantity + 1,
                };
                return { ...state, cartItems: updatedCartItems };
            } else {
                return {
                    ...state,
                    cartItems: [...state.cartItems, { ...action.item, quantity: 1 }],
                };
            }
        }

        case 'REMOVE_ITEM': {
            const existingItem = state.cartItems.find((item) => item._id === action.id);
            if (!existingItem) return state;

            if (existingItem.quantity > 1) {
                const updatedCartItems = state.cartItems.map((item) =>
                    item._id === action.id ? { ...item, quantity: item.quantity - 1 } : item
                );
                return { ...state, cartItems: updatedCartItems };
            } else {
                const newCartItems = state.cartItems.filter((item) => item._id !== action.id);
                return { ...state, cartItems: newCartItems };
            }
        }

        default:
            return state;
    }
}

export function CartContextProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [isHydrated, setIsHydrated] = useState(false);

    // Hidratar carrito desde localStorage al montar en el cliente
    useEffect(() => {
        try {
            const stored = localStorage.getItem(CART_STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                const validItems = sanitizeCartItems(parsed);
                if (validItems.length > 0) {
                    dispatch({ type: 'HYDRATE_CART', items: validItems });
                }
            }
        } catch (error) {
            console.error('Error leyendo el carrito desde localStorage:', error);
        } finally {
            setIsHydrated(true);
        }
    }, []);

    // Persistir cambios del carrito en localStorage solo después de hidratar
    useEffect(() => {
        if (!isHydrated) return;
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cartItems));
        } catch (error) {
            console.error('Error guardando el carrito en localStorage:', error);
        }
    }, [state.cartItems, isHydrated]);

    // Sincronizar carrito entre pestañas abiertas
    useEffect(() => {
        const handleStorage = (event) => {
            if (event.key !== CART_STORAGE_KEY) return;
            try {
                const parsed = event.newValue ? JSON.parse(event.newValue) : [];
                dispatch({ type: 'HYDRATE_CART', items: sanitizeCartItems(parsed) });
            } catch (error) {
                console.error('Error sincronizando el carrito entre pestañas:', error);
            }
        };

        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const addItem = (item) => {
        const stockLimit = getStockLimit(item);
        if (stockLimit !== null && stockLimit <= 0) {
            return false;
        }

        const existingItem = state.cartItems.find((cartItem) => cartItem._id === item._id);
        if (existingItem) {
            const existingStockLimit = getStockLimit(existingItem);
            if (existingStockLimit !== null && existingItem.quantity >= existingStockLimit) {
                return false;
            }
        }

        dispatch({ type: 'ADD_ITEM', item });

        if (typeof window !== 'undefined' && window.fbq) {
            window.fbq('track', 'AddToCart', {
                value: item.precio,
                currency: 'CLP',
                content_ids: [item._id],
                content_name: item.name,
                content_type: 'product',
                contents: [
                    {
                        id: item._id,
                        quantity: 1,
                        item_price: item.precio,
                    },
                ],
            });
        }

        return true;
    };

    const removeItem = (id) => {
        dispatch({ type: 'REMOVE_ITEM', id });
    };

    const clearCart = useCallback(() => {
        dispatch({ type: 'CLEAR_CART' });
        try {
            localStorage.removeItem(CART_STORAGE_KEY);
        } catch (error) {
            console.error('Error limpiando el carrito en localStorage:', error);
        }
    }, []);

    return (
        <CartContext.Provider
            value={{
                cartItems: state.cartItems,
                addItem,
                removeItem,
                clearCart,
                isHydrated,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
