import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const animateHero = (element) => {
  const ctx = gsap.context(() => {
    gsap.from('.hero-text', {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
    });
    gsap.from('.hero-image', {
      scale: 1.1,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out',
    });
  }, element);
  return ctx;
};

export const animateStaggeredCards = (element) => {
  const ctx = gsap.context(() => {
    gsap.from('.product-card', {
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    });
  }, element);
  return ctx;
};

export const animateSection = (element) => {
  const ctx = gsap.context(() => {
    gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  }, element);
  return ctx;
};
