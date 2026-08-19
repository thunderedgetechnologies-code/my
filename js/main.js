(function () {
  const header = document.getElementById("main-header");
  const logo = document.getElementById("site-logo");
  const logoWhite = "assets/images/logo-white.png";
  const logoDark = "assets/images/logo-dark.png";
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuToggle = document.getElementById("menu-toggle");
  const menuIcon = document.getElementById("menu-icon");
  const servicesMenu = document.getElementById("services-menu");
  const servicesDropdown = document.getElementById("services-dropdown");
  const waLabel = document.getElementById("wa-label");

  function setScrolled(scrolled) {
    if (!header || !logo) return;
    if (scrolled) {
      header.className =
        "w-full z-40 transition-all duration-500 fixed top-0 bg-white shadow-lg";
      logo.src = logoDark;
      navLinks.forEach(function (el) {
        el.classList.remove("text-white");
        el.classList.add("text-slate-700");
      });
      if (menuIcon) {
        menuIcon.classList.remove("text-white");
        menuIcon.classList.add("text-slate-700");
      }
    } else {
      header.className =
        "w-full z-40 transition-all duration-500 absolute top-[40px] bg-transparent";
      logo.src = logoWhite;
      navLinks.forEach(function (el) {
        el.classList.remove("text-slate-700");
        el.classList.add("text-white");
      });
      if (menuIcon) {
        menuIcon.classList.remove("text-slate-700");
        menuIcon.classList.add("text-white");
      }
    }
  }

  window.addEventListener("scroll", function () {
    setScrolled(window.scrollY > 80);
  });
  setScrolled(window.scrollY > 80);

  if (menuToggle && mobileMenu && menuIcon) {
    menuToggle.addEventListener("click", function () {
      const open = !mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden", open);
      menuIcon.className = open
        ? "ri-menu-line text-2xl"
        : "ri-close-line text-2xl";
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileMenu.classList.add("hidden");
        menuIcon.className = "ri-menu-line text-2xl";
      });
    });
  }

  if (servicesMenu && servicesDropdown) {
    servicesMenu.addEventListener("mouseenter", function () {
      servicesDropdown.classList.remove("hidden");
    });
    servicesMenu.addEventListener("mouseleave", function () {
      servicesDropdown.classList.add("hidden");
    });
  }

  var slides = document.querySelectorAll("[data-hero-slide]");
  var contents = document.querySelectorAll("[data-hero-content]");
  var dots = document.querySelectorAll("[data-hero-dot]");
  var current = 0;
  var timer;

  function showSlide(index) {
    if (!slides.length) return;
    current = (index + slides.length) % slides.length;
    slides.forEach(function (el, i) {
      el.classList.toggle("opacity-100", i === current);
      el.classList.toggle("opacity-0", i !== current);
    });
    contents.forEach(function (el, i) {
      var active = i === current;
      el.classList.toggle("opacity-100", active);
      el.classList.toggle("translate-y-0", active);
      el.classList.toggle("opacity-0", !active);
      el.classList.toggle("translate-y-4", !active);
      el.classList.toggle("absolute", !active);
      el.classList.toggle("pointer-events-none", !active);
      el.classList.toggle("hidden", !active);
    });
    dots.forEach(function (el, i) {
      if (i === current) {
        el.className =
          "transition-all duration-300 rounded-full cursor-pointer w-8 h-2 bg-brand";
      } else {
        el.className =
          "transition-all duration-300 rounded-full cursor-pointer w-2 h-2 bg-white/40";
      }
    });
  }

  function startHero() {
    clearInterval(timer);
    timer = setInterval(function () {
      showSlide(current + 1);
    }, 5000);
  }

  document.querySelectorAll("[data-hero-prev]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showSlide(current - 1);
      startHero();
    });
  });
  document.querySelectorAll("[data-hero-next]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showSlide(current + 1);
      startHero();
    });
  });
  dots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
      showSlide(i);
      startHero();
    });
  });
  showSlide(0);
  startHero();

  function animateCount(el, target, duration) {
    var start = 0;
    var step = Math.ceil(target / 60);
    var id = setInterval(function () {
      start += step;
      if (start >= target) {
        el.textContent = target.toLocaleString();
        clearInterval(id);
      } else {
        el.textContent = start.toLocaleString();
      }
    }, duration / 60);
  }

  function observeCounts(selector, threshold) {
    var section = document.querySelector(selector);
    if (!section) return;
    var started = false;
    var observer = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting && !started) {
          started = true;
          section.querySelectorAll("[data-count]").forEach(function (el) {
            animateCount(el, parseInt(el.getAttribute("data-count"), 10), 1000);
          });
        }
      },
      { threshold: threshold }
    );
    observer.observe(section);
  }

  observeCounts("#about", 0.3);
  observeCounts("#stats", 0.4);

  document.querySelectorAll("[data-accordion]").forEach(function (item) {
    var btn = item.querySelector("[data-accordion-btn]");
    btn.addEventListener("click", function () {
      var isOpen = item.getAttribute("data-open") === "true";
      document.querySelectorAll("[data-accordion]").forEach(function (other) {
        other.setAttribute("data-open", "false");
        other.querySelector("[data-accordion-body]").classList.add("hidden");
        var iconWrap = other.querySelector("[data-accordion-icon]");
        var toggle = other.querySelector("[data-accordion-toggle]");
        iconWrap.className =
          "w-9 h-9 flex items-center justify-center rounded-lg transition-colors bg-brand/10";
        iconWrap.querySelector("i").className =
          iconWrap.querySelector("i").className.replace("text-white", "text-brand");
        if (!iconWrap.querySelector("i").className.includes("text-brand")) {
          iconWrap.querySelector("i").classList.add("text-brand");
        }
        toggle.className = "ri-add-line text-slate-400 text-base";
      });
      if (!isOpen) {
        item.setAttribute("data-open", "true");
        item.querySelector("[data-accordion-body]").classList.remove("hidden");
        var iconWrap = item.querySelector("[data-accordion-icon]");
        var toggle = item.querySelector("[data-accordion-toggle]");
        iconWrap.className =
          "w-9 h-9 flex items-center justify-center rounded-lg transition-colors bg-brand";
        var ic = iconWrap.querySelector("i");
        ic.classList.remove("text-brand");
        ic.classList.add("text-white");
        toggle.className = "ri-subtract-line text-slate-400 text-base";
      }
    });
  });

  var contactForm = document.getElementById("contact-form");
  var contactSuccess = document.getElementById("contact-success");
  var contactError = document.getElementById("contact-error");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = "Sending...";
      contactError.classList.add("hidden");
      setTimeout(function () {
        contactForm.classList.add("hidden");
        contactSuccess.classList.remove("hidden");
        btn.disabled = false;
        btn.textContent = "Send Message";
      }, 600);
    });
    var again = document.getElementById("send-another");
    if (again) {
      again.addEventListener("click", function () {
        contactForm.reset();
        contactForm.classList.remove("hidden");
        contactSuccess.classList.add("hidden");
      });
    }
  }

  var newsForm = document.getElementById("newsletter-form");
  var newsSuccess = document.getElementById("newsletter-success");
  if (newsForm) {
    newsForm.addEventListener("submit", function (e) {
      e.preventDefault();
      newsForm.classList.add("hidden");
      newsSuccess.classList.remove("hidden");
    });
  }

  var waBtn = document.getElementById("wa-float");
  if (waBtn && waLabel) {
    waBtn.addEventListener("mouseenter", function () {
      waLabel.className =
        "bg-white text-slate-700 text-xs font-semibold px-3 py-2 rounded-lg shadow-md whitespace-nowrap transition-all duration-300 opacity-100 translate-x-0";
    });
    waBtn.addEventListener("mouseleave", function () {
      waLabel.className =
        "bg-white text-slate-700 text-xs font-semibold px-3 py-2 rounded-lg shadow-md whitespace-nowrap transition-all duration-300 opacity-0 translate-x-2 pointer-events-none";
    });
  }
})();
