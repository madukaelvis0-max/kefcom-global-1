// import { gsap, basicAnimations } from './index.js';

// // Use your pre-built animations
// basicAnimations.fadeIn('#main-title');

// // Or create custom ones
// gsap.to('.btn-primary', {
//   scale: 1.05,
//   duration: 0.3,
//   yoyo: true,
//   repeat: -1
// });


// animations.js - Ultra simple
gsap.registerPlugin(ScrollTrigger);

gsap.fromTo('h1, h2, h3, h4, h5, h6, p', {
    y: 40,
    opacity: 0
}, {
    y: 0,
    opacity: 1,
    duration: 0.6,
    ease: "power2.out",
    scrollTrigger: {
        trigger: "h1, h2, h3, h4, h5, h6, p",
        start: "top 85%",
        toggleActions: "play none none none"
    }
});