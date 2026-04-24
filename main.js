/* =========================================================
   main.js - Interactive behaviors
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize i18n first
  if (window.TermI18n) {
    window.TermI18n.init();
  }

  // ----- Mobile menu toggle -----
  const menuToggle = document.querySelector(".menu-toggle");
  const navMobile = document.querySelector(".nav-mobile");

  if (menuToggle && navMobile) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.classList.toggle("open");
      navMobile.classList.toggle("open", isOpen);
      document.body.classList.toggle("no-scroll", isOpen);
      menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close mobile menu on link click
    navMobile.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        menuToggle.classList.remove("open");
        navMobile.classList.remove("open");
        document.body.classList.remove("no-scroll");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ----- Header background on scroll -----
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 40) {
        header.style.boxShadow = "0 1px 12px rgba(15, 37, 64, 0.08)";
      } else {
        header.style.boxShadow = "none";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ----- Page top button -----
  const pageTop = document.querySelector(".page-top");
  if (pageTop) {
    const toggleTop = () => {
      pageTop.classList.toggle("visible", window.scrollY > 400);
    };
    window.addEventListener("scroll", toggleTop, { passive: true });
    toggleTop();

    pageTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ----- Scroll reveal -----
  const revealTargets = document.querySelectorAll(".reveal");
  if (revealTargets.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach(el => observer.observe(el));
  } else {
    // Fallback: reveal all if no IntersectionObserver
    revealTargets.forEach(el => el.classList.add("visible"));
  }

  // ----- Contact form (client-side only demo) -----
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Build mailto link with form data (static site has no backend)
      const name = contactForm.querySelector("[name=name]").value;
      const company = contactForm.querySelector("[name=company]").value;
      const email = contactForm.querySelector("[name=email]").value;
      const subject = contactForm.querySelector("[name=subject]").value;
      const message = contactForm.querySelector("[name=message]").value;

      const lang = window.TermI18n?.getLang() || "ja";
      const subjectPrefix = lang === "ja" ? "【お問い合わせ】" : "[Inquiry] ";
      const bodyText = lang === "ja"
        ? `お名前: ${name}\n会社名: ${company}\nメール: ${email}\n\n${message}`
        : `Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\n${message}`;

      const mailto = `mailto:info@term.co.jp?subject=${encodeURIComponent(subjectPrefix + subject)}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailto;
    });
  }
});
