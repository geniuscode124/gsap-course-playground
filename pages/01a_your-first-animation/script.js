gsap.to(".card", {
  opacity: 1,
  duration: 5,
  scale: 1,
  onComplete: () => {
    gsap.to(".card", {
      // 1
      duration: 0.5,
      y: -20,
      yoyo: true,
      repeat: -1,

      // 2
      /*
      duration: 1,
      scale: 0.5,
      repeat: -1,
      yoyo: true
      */
    })

    gsap.to(".card", {
      duration: 1,
      boxShadow: "0 20px 80px rgba(29, 209, 161, 0.6)",
      repeat: -1,
      yoyo: true,
    })
  }
})