import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Truck, Clock, ShieldCheck, ArrowRight, MessageCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useParallax } from '../../hooks/useScrollReveal';

export const HeroBanner: React.FC = () => {
  const { setCurrentView } = useCart();
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Parallax de las imágenes del banner ligado al scroll
  useParallax(sliderRef, 'img[data-parallax]');

  const banners = [
    {
      image: '/resources/banner_2.jpg',
      title: 'Los Mejores Bouquets de Globos en Santa Cruz',
      subtitle: 'Celebra cumpleaños, aniversarios y fechas especiales con arreglos espectaculares listos para entrega express.',
      cta: 'Ver Bouquets Disponibles',
      badge: 'Entrega hoy en Santa Cruz'
    },
    {
      image: '/resources/banner_1.jpg',
      title: 'Arte, Detalles & Decoración para Momentos Únicos',
      subtitle: 'Automatiza tu regalo en menos de 3 minutos sin esperar cotizaciones manuales.',
      cta: 'Explorar Catálogo',
      badge: 'Calidad Premium Certificada'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [banners.length]);

  return (
    <div className="relative mb-6 sm:mb-8">
      {/* Main Banner Slider: cuadrado y cómodo en móvil, panorámico en escritorio */}
      <div
        ref={sliderRef}
        data-reveal
        className="relative grid rounded-2xl overflow-hidden shadow-lg border border-pink-100 bg-slate-900 min-h-[390px] sm:min-h-[370px] md:min-h-[360px] lg:min-h-[400px]"
      >
        {banners.map((b, idx) => (
          <div
            key={idx}
            className={`col-start-1 row-start-1 relative transition-opacity duration-700 ${
              idx === activeSlide
                ? 'opacity-100 z-10'
                : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Banner Background Image */}
            <img
              data-parallax
              src={b.image}
              alt={b.title}
              className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
            />

            {/* Gradient Overlay for Text Readability */}
            <div className="relative z-10 w-full h-full bg-gradient-to-b from-slate-950/70 via-slate-950/75 to-slate-950/90 md:bg-gradient-to-r md:from-slate-950/85 md:via-slate-950/60 md:to-slate-950/20 flex items-center justify-center md:justify-start px-5 pt-6 pb-12 sm:px-8 sm:pt-8 sm:pb-12 md:p-10 lg:p-14">
              <div className="w-full max-w-xl text-white flex flex-col items-center text-center md:items-start md:text-left space-y-2.5 sm:space-y-3">
                {/* Logo visible dentro del banner en móvil y tablet */}
                <div className="flex items-center gap-2.5 md:hidden mb-0.5">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-white/90 shadow-lg bg-white flex-shrink-0">
                    <img
                      src="/resources/logo_1.jpg"
                      alt="DecoArt Logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 bg-deco-pink text-white text-[11px] sm:text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                  <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{b.badge}</span>
                </span>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight drop-shadow-md">
                  {b.title}
                </h1>

                <p className="text-xs sm:text-sm text-slate-100/95 drop-shadow max-w-md leading-relaxed">
                  {b.subtitle}
                </p>

                <div className="pt-2 sm:pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-2.5 sm:gap-3 w-full sm:w-auto">
                  <a
                    href="#catalogo"
                    className="bg-deco-pink hover:bg-deco-pink-600 text-white font-extrabold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    <span>{b.cta}</span>
                    <ArrowRight className="w-4 h-4 flex-shrink-0" />
                  </a>

                  <button
                    onClick={() => setCurrentView('custom-bouquet')}
                    className="bg-white/95 hover:bg-white text-purple-900 font-extrabold text-xs sm:text-sm px-5 py-2.5 sm:py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 text-purple-600 flex-shrink-0" />
                    <span>Diseño Personalizado</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel indicators */}
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-5 z-20 flex gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              aria-label={`Ver banner ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === activeSlide ? 'w-6 bg-deco-pink' : 'w-2 bg-white/60 hover:bg-white'
              }`}
              title={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Feature Value Props Bar (Amazon/eBay Style) */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
        <div data-reveal className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-pink-50 text-deco-pink flex items-center justify-center flex-shrink-0">
            <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-xs sm:text-sm text-slate-800 leading-tight">Santa Cruz Express</div>
            <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">15 Bs. dentro del 4to anillo</div>
          </div>
        </div>

        <div data-reveal className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-xs sm:text-sm text-slate-800 leading-tight">Listos en 3 Horas</div>
            <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">Bouquets express en stock</div>
          </div>
        </div>

        <div data-reveal className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-xs sm:text-sm text-slate-800 leading-tight">Pago 100% Seguro</div>
            <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">QR Simple interoperable</div>
          </div>
        </div>

        <div data-reveal className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-xs sm:text-sm text-slate-800 leading-tight">Globos de Calidad</div>
            <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">Helio y látex certificado</div>
          </div>
        </div>
      </div>
    </div>
  );
};
