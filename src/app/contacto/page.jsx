'use client'
import { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { apiContactos } from '@/utils/api';
import Link from 'next/link';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';

const WHATSAPP_NUMBER = "+56938677974";
const WHATSAPP_MESSAGE = "Hola, me gustaría obtener más información.";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    // Agregar meta tags dinámicamente para componentes client
    useEffect(() => {
        document.title = 'Contacto - Artesanías Pachy | Joyería de Lapislázuli';

        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', 'Contáctanos para consultas sobre nuestras joyas de lapislázuli chileno. Estamos aquí para ayudarte con tus preguntas sobre productos, envíos y más.');
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(apiContactos, {
                name: formData.name,
                mail: formData.email, // Asegúrate de que coincida con el esquema del backend
                phone: formData.phone,
                message: formData.message
            });

            // Si el mensaje se envió correctamente, muestra una alerta de éxito
            Swal.fire({
                icon: 'success',
                title: 'Mensaje enviado',
                text: 'Tu mensaje ha sido enviado correctamente. Nos pondremos en contacto contigo pronto.'
            });

            // Reiniciar el formulario
            setFormData({ name: '', email: '', phone: '', message: '' });
        } catch (error) {
            // Si hay un error, muestra una alerta de error
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Hubo un problema al enviar tu mensaje. Por favor, inténtalo de nuevo más tarde. Recuerda rellenar todos los campos.'
            });

            console.error('Error al enviar el mensaje:', error);
        }
    };

    const inputClass =
        "w-full border border-ink/20 bg-white px-4 py-3 text-base text-ink placeholder:text-ink/35 transition-colors duration-200 focus:border-pyrite-600 focus:outline-none focus:ring-2 focus:ring-pyrite-400/40";

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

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
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <h1 className="font-serif text-5xl leading-[1.05] text-calcite-50 sm:text-6xl">
                        Contacto{" "}
                        <em className="italic text-pyrite-300">directo</em>
                    </h1>
                    <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-calcite-100/75">
                        Cuéntanos qué buscas: te respondemos a la brevedad y
                        coordinamos todo directamente desde el taller.
                    </p>
                </div>
            </section>

            {/* Cuerpo: canales + formulario */}
            <section className="bg-white">
                <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
                    {/* Canales directos */}
                    <div className="lg:col-span-5">
                        <h2 className="font-serif text-3xl leading-[1.1] text-ink">
                            Canales <em className="italic text-pyrite-600">directos</em>
                        </h2>

                        <div className="mt-8 space-y-2">
                            <div className="flex items-start gap-4 py-4">
                                <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-pyrite-600" strokeWidth={1.8} aria-hidden="true" />
                                <div>
                                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">WhatsApp</h3>
                                    <p className="mt-1 max-w-[42ch] text-sm leading-relaxed text-ink/65">
                                        La vía más rápida para consultas de
                                        stock, pedidos por mayor y coordinar
                                        tu despacho.
                                    </p>
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-pyrite-600 transition-colors duration-200 hover:text-lapis-800"
                                    >
                                        <span className="tabular">+56 9 3867 7974</span>
                                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.2} aria-hidden="true" />
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 border-t border-ink/10 py-4">
                                <Phone className="mt-1 h-5 w-5 shrink-0 text-pyrite-600" strokeWidth={1.8} aria-hidden="true" />
                                <div>
                                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">Teléfono</h3>
                                    <a
                                        href="tel:+56938677974"
                                        className="tabular mt-1 inline-block text-sm leading-relaxed text-ink/70 transition-colors duration-200 hover:text-pyrite-600"
                                    >
                                        +56 9 3867 7974
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 border-t border-ink/10 py-4">
                                <MapPin className="mt-1 h-5 w-5 shrink-0 text-pyrite-600" strokeWidth={1.8} aria-hidden="true" />
                                <div>
                                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">Tienda</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-ink/70">
                                        Monjitas 873, Local 577
                                        <br />
                                        Galería Plaza de Armas, Santiago
                                    </p>
                                    <Link
                                        href="/about"
                                        className="group mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-pyrite-600 transition-colors duration-200 hover:text-lapis-800"
                                    >
                                        Conoce el taller
                                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.2} aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Formulario */}
                    <div className="lg:col-span-7">
                        <div className="border-t border-ink/10 pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                            <h2 className="font-serif text-3xl leading-[1.1] text-ink">
                                Escríbenos un <em className="italic text-pyrite-600">mensaje</em>
                            </h2>
                            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-ink/65">
                                Completa el formulario y lo recibimos directo
                                en el taller.
                            </p>

                            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <label htmlFor="name" className="mb-2 block text-[13px] font-semibold uppercase tracking-[0.18em] text-ink/70">
                                        Nombre
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={inputClass}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="mb-2 block text-[13px] font-semibold uppercase tracking-[0.18em] text-ink/70">
                                        Correo electrónico
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={inputClass}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="mb-2 block text-[13px] font-semibold uppercase tracking-[0.18em] text-ink/70">
                                        Número de teléfono
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className={inputClass}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="message" className="mb-2 block text-[13px] font-semibold uppercase tracking-[0.18em] text-ink/70">
                                        Mensaje
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`${inputClass} resize-y`}
                                        required
                                    ></textarea>
                                </div>
                                <div>
                                    <button
                                        type="submit"
                                        className="w-full bg-pyrite-400 py-4 text-sm font-bold uppercase tracking-[0.12em] text-lapis-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-pyrite-300 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pyrite-600 focus-visible:ring-offset-2"
                                    >
                                        Enviar mensaje
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
