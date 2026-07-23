(() => {
  const sections = document.querySelectorAll(".section");
  if (sections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }

  const backTop = document.getElementById("backTop");
  if (backTop) {
    const onScroll = () => {
      backTop.classList.toggle("show", window.scrollY > 320);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    backTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.querySelectorAll("[data-buzz]").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      el.style.transform = "translateY(-3px) rotate(-2deg)";
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
})();
