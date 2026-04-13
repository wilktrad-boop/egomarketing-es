document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("site-nav--open");
      menuToggle.setAttribute("aria-expanded", isOpen);
    });
  }

  // Mobile dropdown toggle
  const dropdownItems = document.querySelectorAll(".site-nav__item");
  dropdownItems.forEach(function (item) {
    const link = item.querySelector(".site-nav__link");
    const dropdown = item.querySelector(".site-nav__dropdown");

    if (dropdown && link && window.innerWidth <= 768) {
      link.addEventListener("click", function (e) {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle("site-nav__item--open");
        }
      });
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // FAQ accordion
  document.querySelectorAll(".faq-question").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = this.closest(".faq-item");
      const isOpen = item.classList.contains("faq-item--open");
      // Close all others
      document.querySelectorAll(".faq-item--open").forEach(function (el) {
        el.classList.remove("faq-item--open");
      });
      if (!isOpen) {
        item.classList.add("faq-item--open");
      }
    });
  });

  // Mobile dropdown: also close nav when clicking a non-dropdown link
  document.querySelectorAll(".site-nav__link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 768 && !this.closest(".site-nav__item").querySelector(".site-nav__dropdown")) {
        siteNav.classList.remove("site-nav--open");
        if (menuToggle) menuToggle.setAttribute("aria-expanded", false);
      }
    });
  });

  // Close nav on resize to desktop
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      document.querySelectorAll(".site-nav__item--open").forEach(function (el) {
        el.classList.remove("site-nav__item--open");
      });
    }
  });
});
