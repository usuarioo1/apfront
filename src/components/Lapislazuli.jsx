import React from "react";

const Lapislazuli = () => {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        {/* Fotografía de la piedra */}
        <div className="relative lg:col-span-5">
          <div
            className="absolute -left-3 -top-3 h-full w-full border border-pyrite-400/50"
            aria-hidden="true"
          />
          <img
            src="https://res.cloudinary.com/dpbpyzl96/image/upload/v1729386317/apweb/b4anjv95ulg2sqkmc9cj.jpg"
            alt="Bloques de lapislázuli chileno en bruto apilados"
            loading="lazy"
            className="relative aspect-[4/5] h-full w-full object-cover"
          />
          <p className="tabular absolute bottom-4 left-4 bg-lapis-950/80 px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-calcite-100 backdrop-blur-sm">
            Piedra en bruto · Lapislázuli chileno
          </p>
        </div>

        {/* Texto editorial */}
        <div className="lg:col-span-7">
          <h2 className="font-serif text-4xl leading-[1.08] text-ink sm:text-5xl">
            El Lapislázuli
          </h2>
          <div className="mt-6 h-px w-24 bg-pyrite-400" aria-hidden="true" />
          <p className="mt-6 max-w-[65ch] text-xl leading-relaxed text-ink/90">
            El lapislázuli, con su profundo azul adornado por destellos
            dorados, ha sido venerado a lo largo de los siglos por su belleza
            y misticismo. Esta gema excepcional está compuesta principalmente
            de lazurita, con inclusiones de pirita que le otorgan su brillo
            característico, y calcita que añade un toque de blancura.
          </p>
          <div className="mt-6 grid gap-6 text-[15px] leading-relaxed text-ink/65 sm:grid-cols-2 lg:mt-8">
            <p>
              Desde las civilizaciones antiguas, el lapislázuli ha sido
              utilizado en joyería, arte y decoración, representando poder y
              sabiduría. Además de su valor estético, se le atribuyen
              propiedades curativas y espirituales, siendo considerado un
              amuleto protector que favorece la claridad mental y la
              expresión de la verdad interior.
            </p>
            <p>
              En el mundo moderno, el lapislázuli sigue siendo un símbolo de
              elegancia y sofisticación, perfecto para aquellos que buscan
              una joya única que cuente una historia ancestral de realeza y
              espiritualidad.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Lapislazuli;
