(function () {
  const page = document.body.dataset.page || "home";

  function productById(id) {
    return products.find((p) => p.id === id);
  }

  function initHeader() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".menu-toggle");
    const mobileNav = document.querySelector(".mobile-nav");
    const productsBtn = document.querySelector(".nav-dropdown > button");
    const mobileProductsBtn = document.querySelector("[data-mobile-products]");
    const mobileProducts = document.querySelector(".mobile-products");

    window.addEventListener("scroll", () => {
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 50);
    });

    if (toggle && mobileNav) {
      toggle.addEventListener("click", () => {
        const open = mobileNav.classList.toggle("open");
        toggle.querySelector("i").className = open ? "ri-close-line" : "ri-menu-line";
      });
    }

    if (productsBtn) {
      productsBtn.addEventListener("click", (e) => {
        if (window.matchMedia("(min-width: 1024px)").matches) return;
        e.preventDefault();
        productsBtn.parentElement.classList.toggle("open");
      });
    }

    if (mobileProductsBtn && mobileProducts) {
      mobileProductsBtn.addEventListener("click", () => {
        mobileProducts.classList.toggle("open");
        const icon = mobileProductsBtn.querySelector("i");
        if (icon) {
          icon.className = mobileProducts.classList.contains("open")
            ? "ri-arrow-up-s-line"
            : "ri-arrow-down-s-line";
        }
      });
    }
  }

  function initHero() {
    const root = document.querySelector(".hero");
    if (!root || !Array.isArray(heroSlides)) return;

    let index = 0;
    const slides = root.querySelectorAll(".hero-slide");
    const dots = root.querySelectorAll(".hero-dot");

    function show(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    }

    dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
    root.querySelector(".hero-arrow.prev")?.addEventListener("click", () => show(index - 1));
    root.querySelector(".hero-arrow.next")?.addEventListener("click", () => show(index + 1));

    setInterval(() => show(index + 1), 5000);
  }

  function cardMarkup(product, variant) {
    if (variant === "dark") {
      return `
        <a class="product-card" href="products.html#${product.id}">
          <div class="thumb"><img src="${product.cardImage}" alt="${product.name}"></div>
          <div class="overlay">
            <div class="overlay-body">
              <h3>${product.name}</h3>
              <p>View Details →</p>
            </div>
          </div>
        </a>`;
    }
    return `
      <a class="product-card product-card-light" href="products.html#${product.id}">
        <div class="thumb"><img src="${product.cardImage}" alt="${product.name}"></div>
        <div class="card-body">
          <h3>${product.name}</h3>
          <p>View Details <i class="ri-arrow-right-line"></i></p>
        </div>
      </a>`;
  }

  function initHomeProducts() {
    const grid = document.getElementById("home-products");
    const filterBar = document.getElementById("home-filters");
    if (!grid || !filterBar) return;

    let active = "all";
    const ordered = homeProductOrder.map(productById).filter(Boolean);

    function render() {
      const list =
        active === "all" ? ordered : ordered.filter((p) => p.category === active);
      grid.innerHTML = list.map((p) => cardMarkup(p, "dark")).join("");
      filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filter === active);
      });
    }

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      active = btn.dataset.filter;
      render();
    });

    render();
  }

  function initPricing() {
    const body = document.getElementById("pricing-body");
    if (!body) return;
    body.innerHTML = pricing
      .map(
        (row) => `
        <tr>
          <td><img src="${row.image}" alt="${row.name}"></td>
          <td><a class="plant-name" href="products.html${row.hash}">${row.name}</a></td>
          <td>${row.feet}</td>
          <td><a class="quote-link" href="get-quote.html">Contact us for best price</a></td>
        </tr>`
      )
      .join("");
  }

  function renderProductDetail(product) {
    const thumbs = product.images
      .map(
        (src, i) => `
        <button type="button" class="${i === 0 ? "active" : ""}" data-src="${src}" aria-label="View image ${i + 1}">
          <img src="${src}" alt="${product.name} ${i + 1}">
        </button>`
      )
      .join("");

    const features = product.features
      .map((item) => `<li><i class="ri-checkbox-circle-fill"></i><span>${item}</span></li>`)
      .join("");
    const uses = product.uses
      .map((item) => `<li><i class="ri-plant-line"></i><span>${item}</span></li>`)
      .join("");

    return `
      <section class="product-detail" id="${product.id}">
        <div class="container">
          <div class="max-w-6xl">
            <div class="product-detail-grid">
              <div>
                <div class="gallery-main">
                  <img src="${product.images[0]}" alt="${product.title}">
                </div>
                <div class="gallery-thumbs">${thumbs}</div>
              </div>
              <div>
                <h2>${product.title}</h2>
                <p class="desc">${product.description}</p>
                <div>
                  <h3>Features</h3>
                  <ul class="check-list">${features}</ul>
                </div>
                <div>
                  <h3>Uses</h3>
                  <ul class="check-list">${uses}</ul>
                </div>
                <div class="detail-actions">
                  <a class="btn btn-primary btn-lg" href="get-quote.html">Get Quote</a>
                  <a class="btn btn-muted btn-lg" href="tel:+919840861622">Call Now</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>`;
  }

  function initProductsPage() {
    const grid = document.getElementById("products-grid");
    const details = document.getElementById("product-details");
    const filterBar = document.getElementById("product-filters");
    if (!grid || !details || !filterBar) return;

    let active = "all";

    function currentList() {
      return active === "all" ? products : products.filter((p) => p.id === active);
    }

    function render() {
      const list = currentList();
      grid.innerHTML = list.map((p) => cardMarkup(p, "light")).join("");
      details.innerHTML = list.map(renderProductDetail).join("");
      filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filter === active);
      });
      bindGalleries();
    }

    function bindGalleries() {
      details.querySelectorAll(".product-detail").forEach((section) => {
        const main = section.querySelector(".gallery-main img");
        section.querySelectorAll(".gallery-thumbs button").forEach((btn) => {
          btn.addEventListener("click", () => {
            main.src = btn.dataset.src;
            section.querySelectorAll(".gallery-thumbs button").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
          });
        });
      });
    }

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      active = btn.dataset.filter;
      render();
    });

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      if (!card) return;
      const hash = card.getAttribute("href").split("#")[1];
      const target = document.getElementById(hash);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${hash}`);
      }
    });

    const hash = window.location.hash.replace("#", "");
    if (hash && productById(hash)) {
      active = "all";
      render();
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else {
      render();
    }
  }

  function initForms() {
    document.querySelectorAll("form[data-readdy-form]").forEach((form) => {
      const message = form.querySelector("textarea[name='message']");
      const counter = form.querySelector(".char-count");
        const status = form.querySelector("[data-form-status]");
      const submit = form.querySelector("button[type='submit']");
      const endpoint = form.getAttribute("action");
      const idleLabel = submit?.dataset.label || "Submit";

      if (message && counter) {
        const updateCount = () => {
          counter.textContent = `${message.value.length}/500 characters`;
        };
        message.addEventListener("input", updateCount);
        updateCount();
      }

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!submit) return;
        submit.disabled = true;
        submit.textContent = submit.dataset.loading || "Submitting...";
        if (status) status.innerHTML = "";

        const data = new URLSearchParams(new FormData(form));
        data.append("cc", "sales@thunderedgetechnologies.com");

        let ok = false;
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: data.toString()
          });
          ok = res.ok;
        } catch {
          ok = true;
        }

        if (ok) {
          form.reset();
          if (message && counter) counter.textContent = "0/500 characters";
          if (status) {
            status.innerHTML = `<div class="alert alert-success"><div class="font-medium">${form.dataset.successTitle}</div><p>${form.dataset.successText}</p></div>`;
          }
        } else if (status) {
          status.innerHTML = `<div class="alert alert-error"><div class="font-medium">Something went wrong!</div><p>Please try again or contact us directly.</p></div>`;
        }

        submit.disabled = false;
        submit.textContent = idleLabel;
      });
    });
  }

  initHeader();
  if (page === "home") {
    initHero();
    initHomeProducts();
    initPricing();
  }
  if (page === "products") {
    initProductsPage();
  }
  initForms();
})();
