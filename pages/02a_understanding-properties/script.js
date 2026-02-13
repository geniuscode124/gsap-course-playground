import gsap from "gsap";

gsap.to(".box", {
  opacity: 1,
  rotationY: 360,
  scale: 1.25,
  background: "#ff6f61",
  ease: 'power1.inOut',
  boxShadow: "0 20px 50px rgba#ff6f61",
  borderRadius: '50%',
  yoyo: true,
  duration: 3,
  repeat: -1,
  // delay: 2,
  // repeatDelay: 2,
  // paused: true,
  stagger: true,
})