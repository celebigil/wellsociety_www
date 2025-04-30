'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';

export const services = [
  { id: 'hyperbaric', name: 'HYPERBARIC' },
  { id: 'iv', name: 'IV THERAPY' },
  { id: 'cryo', name: 'CRYOTHERAPY' },
  { id: 'vo2max', name: 'VO2 MAX' },
  { id: 'diagnostics', name: 'DIAGNOSTICS' },
  { id: 'peptide', name: 'PEPTIDE THERAPY' },
  { id: 'redlight', name: 'RED LIGHT THERAPY' },
];

interface ServicesRailProps {
  // Eliminar fullpageApi prop
}

const ServicesRail = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const servicesListRef = useRef<HTMLDivElement>(null);
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  // Eliminar isAnimating ref
  // Eliminar scrollTimeout ref

  const scrollStep = 8;
  const numServices = services.length;
  const totalScrollDistanceVh = (numServices - 1) * scrollStep;

  useEffect(() => {
    // Asegurarse que los elementos existen
    if (!sectionRef.current || !servicesListRef.current || !bgRef.current) return;

    // Animación inicial y configuración
    gsap.set(bgRef.current, { opacity: 0 });
    gsap.set(servicesListRef.current, { y: '25vh' }); // Posición inicial

    // Animación de entrada del fondo cuando la sección entra en la vista
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top center',
      end: 'bottom top', // Se mantiene activo mientras la sección está visible
      onEnter: () => gsap.to(bgRef.current, { opacity: 1, duration: 0.6 }),
      onLeaveBack: () => gsap.to(bgRef.current, { opacity: 0, duration: 0.3 }),
    });

    // Animación de scroll para la lista de servicios
    const servicesTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top', // Pin empieza cuando la sección llega a la parte superior
        end: `+=${numServices * 100}`, // Duración del pin (ajustar si es necesario)
        pin: true, // Pin la sección
        scrub: 1, // Vincula el progreso al scroll
        onUpdate: self => {
          // Calcular el índice basado en el progreso
          const progress = self.progress; // 0 a 1
          const index = Math.round(progress * (numServices - 1));
          setCurrentServiceIndex(index);
        },
      },
    });

    // Definir la animación de la línea de tiempo: mover la lista hacia arriba
    servicesTimeline.to(servicesListRef.current, {
      // Mover desde 25vh hasta 25vh - totalScrollDistanceVh
      y: `${25 - totalScrollDistanceVh}vh`,
      ease: 'none', // El scrub ya suaviza el movimiento
    });

    // Función de limpieza para matar los ScrollTriggers
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [numServices, totalScrollDistanceVh]); // Incluir variables calculadas en dependencias

  // Eliminar resetScrollPosition

  // Eliminar animateEntry

  // Eliminar animateExit

  // Eliminar useImperativeHandle

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-dvh flex items-center justify-center overflow-hidden"
    >
      <div ref={bgRef} className="absolute inset-0 bg-blue" />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          ref={servicesListRef}
          className="absolute flex flex-col gap-8 items-center justify-center"
          style={{
            // Eliminar transform style
            width: 'calc(25vw + 8rem)',
          }}
        >
          {services.map((service, index) => (
            <span
              key={service.id}
              className="font-din text-[24px] transition-opacity duration-300 uppercase tracking-wider text-white"
              style={{
                opacity: 1 - Math.abs(index - currentServiceIndex) * 0.4,
                transform: `scale(${1 - Math.abs(index - currentServiceIndex) * 0.1})`,
              }}
            >
              {service.name}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 text-center pointer-events-none">
        <p className="font-din text-[16px] text-white/70">
          {String(currentServiceIndex + 1).padStart(2, '0')}/{String(numServices).padStart(2, '0')}
        </p>
      </div>
    </section>
  );
};

// Eliminar display name si no se usa forwardRef

export default ServicesRail;
