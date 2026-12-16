import FranjaInformativa from "@/components/WholeSale";
import ListaDeCollares from "./ListaDeCollares";

export const metadata = {
  title: "Collares de Lapislázuli - Joyería Artesanal Chilena",
  description: "Descubre nuestra exclusiva colección de collares de lapislázuli. Diseños únicos y artesanales hechos con piedras preciosas de Chile. Venta por mayor y menor.",
  keywords: ["collares lapislázuli", "collares artesanales", "joyería chilena", "collares piedra natural", "comprar collares lapislázuli"],
  openGraph: {
    title: "Collares de Lapislázuli | Artesanías Pachy",
    description: "Collares artesanales de lapislázuli chileno. Diseños únicos y elegantes.",
    images: [{
      url: "https://res.cloudinary.com/dpbpyzl96/image/upload/v1729386317/apweb/b4anjv95ulg2sqkmc9cj.jpg",
      width: 1200,
      height: 630,
      alt: "Collares de Lapislázuli"
    }]
  },
  alternates: {
    canonical: "https://www.artesaniaspachy.cl/collares"
  }
};

const page = () => {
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
                        Collares de <em className="italic text-pyrite-300">lapislázuli</em>
                    </h1>
                    <p className="mt-3 max-w-[62ch] text-pretty text-base leading-relaxed text-calcite-100/75">
                        Piezas artesanales hechas a mano en lapislázuli chileno,
                        con despacho a todo Chile.
                    </p>
                </div>
            </section>

            <FranjaInformativa />
            <ListaDeCollares />
        </div>
    );
};

export default page;
