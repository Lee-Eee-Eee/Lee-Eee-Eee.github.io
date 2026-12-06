(function () {
  const DEFAULT_CREDIT = "李涛 · 清华大学工程物理系";
  const creditEl = document.getElementById("hero-caption");

  document.querySelectorAll(".cutout").forEach((el) => {
    const caption = el.getAttribute("data-caption");
    if (!caption || !creditEl) return;
    el.addEventListener("mouseenter", () => {
      creditEl.textContent = caption;
    });
    el.addEventListener("focus", () => {
      creditEl.textContent = caption;
    });
    el.addEventListener("mouseleave", () => {
      creditEl.textContent = DEFAULT_CREDIT;
    });
    el.addEventListener("blur", () => {
      creditEl.textContent = DEFAULT_CREDIT;
    });
  });

  // Scroll & viewport reveals: keep everything near/above viewport immediately visible
  const reveals = Array.from(document.querySelectorAll("[data-reveal]"));
  function revealVisible() {
    const cutoff = window.innerHeight + 220;
    for (let i = 0; i < reveals.length; i++) {
      const el = reveals[i];
      if (el.classList.contains("is-in")) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= cutoff) {
        el.classList.add("is-in");
      }
    }
  }

  if ("IntersectionObserver" in window && reveals.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "200px 0px 200px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
    window.addEventListener("scroll", revealVisible, { passive: true });
    revealVisible();
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }
})();
