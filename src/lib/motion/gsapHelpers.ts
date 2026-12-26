import gsap from "gsap";

export function staggerCardsIn(elements: gsap.TweenTarget, delay = 0) {
  return gsap.fromTo(
    elements,
    { opacity: 0, y: 16 },
    {
      opacity: 1,
      y: 0,
      duration: 0.45,
      stagger: 0.045,
      delay,
      ease: "power3.out",
      clearProps: "transform,opacity",
    }
  );
}
