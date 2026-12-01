import { useState, useEffect, useRef } from 'react';
import { carouselItems } from '../data/mockPublicContent';

/**
 * Carrusel automático de estudios socios.
 * Rota cada 4 segundos. Muestra logo/imagen del estudio.
 * Fácilmente editable desde mockPublicContent.js
 */
export default function StudioCarousel({ onStudioClick }) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselItems.length);
    }, 4000);
    return () => clearInterval(timerRef.current);
  }, []);

  const goTo = (index) => {
    setCurrent(index);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselItems.length);
    }, 4000);
  };

  return (
    <section className="relative overflow-hidden rounded-2xl glass-neon p-8">
      {/* Slide */}
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {carouselItems.map((item) => (
          <div
            key={item.id}
            className="min-w-full flex flex-col items-center justify-center text-center cursor-pointer"
            onClick={() => onStudioClick?.(item)}
          >
            <div className="w-20 h-20 rounded-full glass-base border-2 border-purple-500/40 flex items-center justify-center mb-4 overflow-hidden">
              {item.logo ? (
                <img src={item.logo} alt={item.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl">{item.emoji}</span>
              )}
            </div>
            <h3 className="text-lg font-bold text-[#F5F5F7] mb-1">{item.name}</h3>
            <p className="text-sm text-purple-300">{item.tagline}</p>
          </div>
        ))}
      </div>

      {/* Dots */}              <div className="flex justify-center gap-2 mt-6">
        {carouselItems.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? 'bg-purple-400 w-6 glass-glow-cyan' : 'bg-white/10 hover:bg-white/20'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
