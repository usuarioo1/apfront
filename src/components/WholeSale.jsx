import React from 'react';
import { Boxes, Truck } from 'lucide-react';

const FranjaInformativa = () => {
    return (
        <div className="w-full border-b border-ink/10 bg-calcite-100">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2.5 px-4 py-3 sm:flex-row sm:gap-0 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2.5 sm:px-6">
                    <Boxes className="h-4 w-4 shrink-0 text-pyrite-600" strokeWidth={2} aria-hidden="true" />
                    <p className="text-center text-sm text-ink/80 sm:text-left">
                        <span className="font-semibold text-ink">Precios por mayor</span> en compras superiores a{' '}
                        <span className="tabular font-bold text-pyrite-600">$100.000</span>
                    </p>
                </div>
                <div className="flex items-center gap-2.5 border-t border-ink/10 pt-2.5 sm:border-l sm:border-t-0 sm:pt-0 sm:pl-6">
                    <Truck className="h-4 w-4 shrink-0 text-pyrite-600" strokeWidth={2} aria-hidden="true" />
                    <p className="text-center text-sm text-ink/80 sm:text-left">
                        <span className="font-semibold text-ink">Envío gratis</span> en compras superiores a{' '}
                        <span className="tabular font-bold text-pyrite-600">$100.000</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default FranjaInformativa;
