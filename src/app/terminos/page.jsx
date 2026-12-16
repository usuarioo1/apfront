import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: "Términos y Condiciones - Artesanías Pachy",
  description: "Conoce los términos y condiciones de uso del sitio web de Artesanías Pachy. Información sobre compras, envíos y políticas de la tienda.",
  robots: {
    index: true,
    follow: true
  },
  alternates: {
    canonical: "https://www.artesaniaspachy.cl/terminos"
  }
};

const secciones = [
  { id: "identificacion", numero: "1", titulo: "Identificación de la Empresa" },
  { id: "objeto", numero: "2", titulo: "Objeto de los Términos y Condiciones" },
  { id: "uso", numero: "3", titulo: "Uso del Sitio Web" },
  { id: "propiedad-intelectual", numero: "4", titulo: "Propiedad Intelectual" },
  { id: "productos", numero: "5", titulo: "Productos Ofrecidos" },
  { id: "precios", numero: "6", titulo: "Precios y Disponibilidad" },
  { id: "pagos", numero: "7", titulo: "Formas de Pago" },
  { id: "envios", numero: "8", titulo: "Envíos" },
  { id: "devoluciones", numero: "9", titulo: "Devoluciones y Garantía" },
  { id: "marca", numero: "10", titulo: "Propiedad Intelectual" },
  { id: "datos", numero: "11", titulo: "Recolección de Datos Personales" },
  { id: "ley", numero: "12", titulo: "Ley Aplicable y Jurisdicción" },
  { id: "contacto", numero: "13", titulo: "Contacto" },
];

const Page = () => {
  return (
    <>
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
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <h1 className="font-serif text-4xl leading-[1.05] text-calcite-50 sm:text-5xl">
            Términos y <em className="italic text-pyrite-300">Condiciones</em>
          </h1>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-calcite-100/75">
            Cómo funcionan las compras, los envíos y las garantías en
            artesaniaspachy.cl.
          </p>
        </div>
      </section>

      {/* Documento */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
          {/* Índice */}
          <nav className="hidden lg:col-span-3 lg:block" aria-label="Índice de secciones">
            <div className="sticky top-28">
              <p className="text-[13px] font-bold uppercase tracking-[0.3em] text-ink/65">
                Índice
              </p>
              <ol className="mt-4 space-y-1.5 border-l border-ink/10">
                {secciones.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="group flex items-baseline gap-2.5 py-1 pl-4 text-sm leading-snug text-ink/65 transition-colors duration-200 hover:text-pyrite-600"
                    >
                      <span className="tabular shrink-0 text-xs font-semibold text-pyrite-600">
                        {s.numero}
                      </span>
                      {s.titulo}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          {/* Articulado */}
          <div className="lg:col-span-9">
            <article className="max-w-[65ch]">
              <section id="identificacion" className="scroll-mt-28 pb-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">1.</span>
                  Identificación de la Empresa
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  Artesanías Pachy es una empresa chilena dedicada a la creación y venta de joyería artesanal de alta calidad, especializada en piezas de plata y lapislázuli. Para cualquier consulta o contacto, puedes comunicarte a través del formulario disponible en nuestro sitio web: <Link href="/contacto" className="text-pyrite-600 underline underline-offset-2 transition-colors duration-200 hover:text-lapis-800">Contacto</Link>.
                </p>
              </section>

              <section id="objeto" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">2.</span>
                  Objeto de los Términos y Condiciones
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  Los presentes Términos y Condiciones regulan el acceso y uso del sitio web artesaniaspachy.cl, así como las relaciones comerciales derivadas de la compra de productos a través de este. Al utilizar nuestro sitio web y/o realizar una compra, aceptas estos términos en su totalidad.
                </p>
              </section>

              <section id="uso" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">3.</span>
                  Uso del Sitio Web
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  El sitio web de Artesanías Pachy está disponible para cualquier persona que desee explorar o adquirir nuestros productos. No es necesario registrarse ni tener una cuenta para navegar por la página, sin embargo, para realizar una compra, se solicitarán los datos del cliente necesarios para el despacho del pedido.
                </p>
              </section>

              <section id="propiedad-intelectual" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">4.</span>
                  Propiedad Intelectual
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  Todos los derechos sobre el contenido de la página web, incluidas las imágenes, textos, diseños y productos mostrados, pertenecen a Artesanías Pachy. Las imágenes de nuestros productos son de uso exclusivo para la exhibición en nuestro sitio web y no podrán ser utilizadas con otros fines sin nuestro consentimiento previo y por escrito.
                </p>
              </section>

              <section id="productos" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">5.</span>
                  Productos Ofrecidos
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  En Artesanías Pachy ofrecemos piezas artesanales de alta calidad, con un enfoque en el uso de lapislázuli y plata. Cada pieza es elaborada con dedicación, garantizando un producto único y especial para nuestros clientes.
                </p>
              </section>

              <section id="precios" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">6.</span>
                  Precios y Disponibilidad
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  Los precios y la disponibilidad de los productos ofrecidos en el sitio web se manejan en tiempo real. Sin embargo, los valores de los artículos pueden estar sujetos a cambios sin previo aviso. En caso de una modificación de precio posterior a la compra, se respetará el valor pagado en el momento de la transacción.
                </p>
              </section>

              <section id="pagos" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">7.</span>
                  Formas de Pago
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  Aceptamos las siguientes formas de pago:
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-ink/75 marker:text-pyrite-600">
                  <li>Transferencias bancarias</li>
                  <li>Tarjetas de crédito y débito</li>
                  <li>Cuenta de Mercado Pago</li>
                </ul>
              </section>

              <section id="envios" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">8.</span>
                  Envíos
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  El costo del envío será asumido por el comprador y se gestionará como <strong className="font-semibold text-ink">envío por pagar</strong> a través de las empresas de transporte Chilexpress o Starken. Una vez realizada la compra, el comprador recibirá un correo electrónico con la información de seguimiento del envío. Artesanías Pachy no se hace responsable por retrasos o problemas ocasionados por las empresas de transporte.
                </p>
              </section>

              <section id="devoluciones" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">9.</span>
                  Devoluciones y Garantía
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  Todos nuestros productos cuentan con una garantía de <strong className="font-semibold text-ink">3 meses</strong> en caso de defectos de fabricación, como el desprendimiento de una piedra o una desoldadura. Para realizar una devolución, el cliente deberá enviar el producto a la dirección proporcionada por correo electrónico, junto con la boleta de compra o una fotografía de la misma.
                </p>
              </section>

              <section id="marca" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">10.</span>
                  Propiedad Intelectual
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  Artesanías Pachy es una marca registrada. Todas las imágenes, logotipos y descripciones de productos mostrados en el sitio web son propiedad exclusiva de Artesanías Pachy y no pueden ser reproducidos, copiados o utilizados sin nuestro consentimiento expreso.
                </p>
              </section>

              <section id="datos" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">11.</span>
                  Recolección de Datos Personales
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  La información personal recolectada en el sitio, como nombre, dirección, RUT y correo electrónico, será utilizada exclusivamente para la gestión de envíos y para contactar al comprador en caso de contratiempos relacionados con la compra. Garantizamos que los datos proporcionados serán tratados de manera confidencial y no serán compartidos con terceros sin el consentimiento previo del cliente.
                </p>
              </section>

              <section id="ley" className="scroll-mt-28 border-t border-ink/10 pb-10 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">12.</span>
                  Ley Aplicable y Jurisdicción
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  Estos Términos y Condiciones se rigen por las leyes de la República de Chile. Cualquier conflicto o controversia que surja en relación con el uso del sitio web o la compra de productos se resolverá bajo la jurisdicción de los tribunales competentes de Chile.
                </p>
              </section>

              <section id="contacto" className="scroll-mt-28 border-t border-ink/10 pb-2 pt-10">
                <h2 className="flex items-baseline gap-3 font-serif text-2xl leading-[1.15] text-ink sm:text-3xl">
                  <span className="tabular shrink-0 text-sm font-semibold text-pyrite-600">13.</span>
                  Contacto
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/75">
                  Si necesitas ponerte en contacto con nosotros para cualquier consulta, duda o reclamo, puedes hacerlo a través del formulario disponible en nuestro sitio web <a href="https://www.artesaniaspachy.cl" className="text-pyrite-600 underline underline-offset-2 transition-colors duration-200 hover:text-lapis-800">artesaniaspachy.cl</a>.
                </p>
              </section>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

export default Page;
