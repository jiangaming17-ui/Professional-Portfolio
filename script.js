document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  // 1. Light / Dark Mode Toggle with LocalStorage Persistence
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeLabel) {
      themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
    }
  }

  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // 2. Mobile Navigation Toggle
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Render Segmented Capability Meters (25 ticks per bar)
  document.querySelectorAll(".meter-item").forEach((item) => {
    const level = Number(item.dataset.level) || 0;
    const track = item.querySelector(".meter-track");
    if (!track) return;

    const totalTicks = 25;
    const activeTicks = Math.round((level / 100) * totalTicks);

    for (let i = 0; i < totalTicks; i++) {
      const tick = document.createElement("span");
      tick.className = i < activeTicks ? "meter-tick filled" : "meter-tick";
      track.appendChild(tick);
    }
  });

  // 4. Snappy Scroll Reveal
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // 5. Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav a");

  window.addEventListener(
    "scroll",
    () => {
      const scrollPos = window.scrollY + 140;
      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { passive: true }
  );

  // 6. Static-Site Friendly Contact Form (Opens pre-filled mailto draft)
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill out all fields before sending.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      formStatus.textContent = "Opening your email client with your drafted message...";
      window.location.href = `mailto:jiancastillon17@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // 7. Auto-update Footer Year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});