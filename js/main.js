/* ===== Maison Cacao — Interactions ===== */
document.addEventListener("DOMContentLoaded", () => {

  // Navbar shrink on scroll
  const navbar = document.getElementById("navbar");
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 60);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const toggle = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // Highlight active nav link while scrolling
  const sections = ["home", "brownies", "story", "reviews", "faq"]
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const navAnchors = document.querySelectorAll(".nav-links a");
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  // Reveal-on-scroll animations
  const revealTargets = document.querySelectorAll(
    ".feature, .story-text, .story-visual, .product-card, .review-card, .newsletter"
  );
  revealTargets.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity .8s ease, transform .8s ease";
  });
  const reveal = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealTargets.forEach(el => reveal.observe(el));

  // Review slider
  const track = document.getElementById("track");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const cards = track.querySelectorAll(".review-card");
  let index = 0;

  const perView = () => (window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 1 : window.innerWidth <= 1100 ? 2 : 3);
  const maxIndex = () => Math.max(0, cards.length - perView());

  function update() {
    const gap = 24;
    const cardWidth = cards[0].getBoundingClientRect().width + gap;
    track.style.transform = `translateX(-${index * cardWidth}px)`;
  }
  next.addEventListener("click", () => { index = index >= maxIndex() ? 0 : index + 1; update(); });
  prev.addEventListener("click", () => { index = index <= 0 ? maxIndex() : index - 1; update(); });
  window.addEventListener("resize", () => { index = Math.min(index, maxIndex()); update(); });

  // Auto-advance reviews
  let auto = setInterval(() => next.click(), 6000);
  track.parentElement.addEventListener("mouseenter", () => clearInterval(auto));
  track.parentElement.addEventListener("mouseleave", () => {
    clearInterval(auto);
    auto = setInterval(() => next.click(), 6000);
  });

  // Add-to-order buttons (demo feedback)
  document.querySelectorAll(".arrow-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.closest(".product-card").querySelector("h3").textContent;
      showToast(`${name} added to your order 🍫`);
    });
  });

  // Newsletter form (demo)
  document.getElementById("news-form").addEventListener("submit", e => {
    e.preventDefault();
    showToast("Thank you for subscribing! 💗");
    e.target.reset();
  });

  // Watch story button (demo)
  document.getElementById("watch-btn").addEventListener("click", () => {
    showToast("Our story video coming soon 🎬");
  });

  // Simple toast
  function showToast(message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      Object.assign(toast.style, {
        position: "fixed", bottom: "30px", left: "50%",
        transform: "translateX(-50%) translateY(20px)",
        background: "linear-gradient(135deg,#ffd6a0,#f0a766)",
        color: "#3a1a0c", padding: "14px 26px", borderRadius: "999px",
        fontWeight: "600", fontSize: ".92rem", zIndex: "999",
        boxShadow: "0 12px 30px rgba(0,0,0,.4)", opacity: "0",
        transition: "opacity .3s ease, transform .3s ease", pointerEvents: "none"
      });
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    requestAnimationFrame(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateX(-50%) translateY(0)";
    });
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) translateY(20px)";
    }, 2400);
  }
});
