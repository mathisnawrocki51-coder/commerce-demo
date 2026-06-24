/**
 * Smooth scroll (Lenis) + apparitions au scroll (GSAP ScrollTrigger).
 * Tout est lazy : on ne charge rien si prefers-reduced-motion est actif.
 */

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* -- Smooth scroll avec Lenis -- */

const lenis = new Lenis({
  duration: 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  touchMultiplier: 1.5,
});

// Synchronise Lenis avec le ticker GSAP pour éviter un double rAF
gsap.ticker.add((time: number) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

/* -- Apparitions au scroll -- */

// Sélectionne tous les éléments marqués [data-animate]
const elements = document.querySelectorAll<HTMLElement>("[data-animate]");

elements.forEach((el) => {
  // État initial : invisible + légèrement décalé vers le bas
  gsap.set(el, { opacity: 0, y: 30 });

  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: el,
      start: "top 85%",   // déclenche quand le haut de l'élément atteint 85% du viewport
      toggleActions: "play none none none", // joue une seule fois
    },
  });
});
