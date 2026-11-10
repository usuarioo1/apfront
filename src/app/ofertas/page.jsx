import { Tag } from "lucide-react";
import FranjaInformativa from "@/components/WholeSale";
import ListaDeAnillos from "./ListaDeAnillos";

export const metadata = {
  title: "Ofertas - Anillos de Lapislázuli en Promoción",
  description: "Aprovecha nuestras ofertas especiales en anillos de lapislázuli chileno. Joyas artesanales de calidad a precios increíbles. ¡No te pierdas estas oportunidades!",
  keywords: ["ofertas lapislázuli", "anillos en oferta", "promociones joyería", "descuentos lapislázuli", "anillos baratos"],
  openGraph: {
    title: "Ofertas Especiales | Artesanías Pachy",
    description: "Ofertas exclusivas en anillos de lapislázuli. Aprovecha ahora."
  },
  alternates: {
    canonical: "https://www.artesaniaspachy.cl/ofertas"
  }
};

const page = () => {



  const imageUrl = 'https://res.cloudinary.com/dpbpyzl96/image/upload/v1729386317/apweb/b4anjv95ulg2sqkmc9cj.jpg';

  return (
    <div>
      <div className="relative w-full h-64 md:h-72 flex items-center justify-center overflow-hidden bg-blue-950">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${imageUrl})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-900/90 to-blue-950/70"></div>
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 25% 30%, rgba(251,191,36,0.35), transparent 45%), radial-gradient(circle at 80% 70%, rgba(251,191,36,0.25), transparent 40%)' }}
        ></div>
        <div className="relative flex flex-col items-center gap-3 px-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-widest text-blue-950 shadow-lg">
            <Tag size={14} strokeWidth={2.5} />
            Promoción
          </span>
          <h1 className="text-5xl sm:text-7xl font-bold text-white tracking-tight drop-shadow-lg">
            Ofertas
          </h1>
          <div className="h-1 w-24 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
          <p className="text-sm sm:text-base text-blue-100">
            Anillos de lapislázuli con precios exclusivos
          </p>
        </div>
      </div>
      <FranjaInformativa />
      <ListaDeAnillos />
    </div>
  )
}

export default page
