// ===========================
// FILTRO DE CATEGORÍAS
// ===========================
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filters button");
  const cards = document.querySelectorAll(".card");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.filter;

      cards.forEach(card => {
        if (category === "all" || card.classList.contains(category)) {
          card.classList.remove("hidden");
          card.classList.add("visible");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // ===========================
  // ANIMACIÓN FADE-IN AL SCROLL
  // ===========================
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => observer.observe(card));
});
