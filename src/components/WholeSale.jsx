import React from 'react';
import { Boxes, Truck } from 'lucide-react';

const FranjaInformativa = () => {
    return (
        <div className="w-full bg-gradient-to-r from-amber-50 via-white to-amber-50 border-y border-amber-100 shadow-sm">
            <div className="max-w-5xl mx-auto px-4 py-2.5 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-0 sm:divide-x divide-amber-200">
                <div className="flex items-center gap-2.5 sm:px-6">
                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-amber-100 text-amber-700 shrink-0">
                        <Boxes size={18} strokeWidth={2.2} />
                    </span>
                    <p className="text-sm sm:text-base text-amber-900 text-center sm:text-left">
                        <span className="font-semibold">Precios por mayor</span> en compras superiores
                        a <span className="font-bold text-amber-700">$100.000</span>
                    </p>
                </div>
                <div className="flex items-center gap-2.5 sm:px-6">
                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 shrink-0">
                        <Truck size={18} strokeWidth={2.2} />
                    </span>
                    <p className="text-sm sm:text-base text-emerald-900 text-center sm:text-left">
                        <span className="font-semibold">Envío gratis</span> en compras superiores
                        a <span className="font-bold text-emerald-700">$100.000</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default FranjaInformativa;
