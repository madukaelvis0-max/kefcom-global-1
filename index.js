import gsap from 'gsap';

// Optional: Import plugins as needed
// import ScrollTrigger from 'gsap/ScrollTrigger';
// import TextPlugin from 'gsap/TextPlugin';

// Register plugins (uncomment if using)
// gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Export GSAP for use in other files
export { gsap };

// Basic animation examples you might want in a starter
export const basicAnimations = {
  fadeIn: (element) => {
    gsap.fromTo(element, 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );
  },
  
  slideIn: (element) => {
    gsap.fromTo(element,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)" }
    );
  }
};