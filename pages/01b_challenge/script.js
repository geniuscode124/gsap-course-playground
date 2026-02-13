import gsap from "gsap";

const btn = document.querySelector(".btn");

// Hover in
btn.addEventListener("mouseenter", () => {
  gsap.to(btn, {
    scale: 1.04,
    boxShadow: "0 12px 30px rgba(79, 70, 229, 0.4)",
    duration: 0.2,
  })
})

// Hover out
btn.addEventListener("mouseleave", () => {
  gsap.to(btn, {
    scale: 1,
    boxShadow: "0 8px 20px rgba(79, 70, 229, 0.3)",
    duration: 0.2,
  })
})

// Press down
btn.addEventListener("mousedown", () => {
  gsap.to(btn, {
    scale: 0.96,
    boxShadow: "0 6px 10px rgba(79, 70, 229, 0.2)",
    duration: 0.1,
  })
})

// Press down
btn.addEventListener("mouseup", () => {
  gsap.to(btn, {
    scale: 1.08,
    boxShadow: '0 0 30px rgba(99, 102, 241, 0.8)',
    duration: 0.15,
  })
})