// ===== CONFIGURATION =====
const WA_NUMBER = "6282230611299";
const PRICES_FILE = "./data/prices.json";

// ===== INITIALIZE APP =====
document.addEventListener("DOMContentLoaded", () => {
  initializeWhatsApp();
  initializeFormSelect();
  initializeScrollAnimations();
  initializeSmoothNavigation();
  initializeMobileMenu();
  initializeImageLoading();
  loadPricesFromJSON();
});

// ===== WHATSAPP INTEGRATION =====
function buildWAMessage() {
  const nama = document.getElementById("f-nama")?.value.trim() || "";
  const alamat = document.getElementById("f-alamat")?.value.trim() || "";
  const produk = document.getElementById("f-produk")?.value || "";

  let msg = "Assalamu'alaikum SAE Aqiqah 🌙\n\n";
  msg += "Saya ingin melakukan pemesanan:\n\n";
  if (nama) msg += "👤 *Nama:* " + nama + "\n";
  if (alamat) msg += "📍 *Alamat:* " + alamat + "\n";
  if (produk) msg += "🛒 *Produk:* " + produk + "\n";
  msg += "\nMohon info ketersediaan dan konfirmasi pesanan. Terima kasih! 🙏";
  return encodeURIComponent(msg);
}

function sendWA(e) {
  e.preventDefault();
  const msg = buildWAMessage();
  window.open("https://wa.me/" + WA_NUMBER + "?text=" + msg, "_blank");
}

function submitOrder() {
  const nama = document.getElementById("f-nama")?.value.trim();
  const produk = document.getElementById("f-produk")?.value;

  if (!nama) {
    alert("Mohon isi nama lengkap Anda");
    document.getElementById("f-nama")?.focus();
    return;
  }
  if (!produk) {
    alert("Mohon pilih produk yang ingin dipesan");
    document.getElementById("f-produk")?.focus();
    return;
  }

  const msg = buildWAMessage();
  window.open("https://wa.me/" + WA_NUMBER + "?text=" + msg, "_blank");
}

function initializeWhatsApp() {
  const waFloatBtn = document.getElementById("wa-float-btn");
  if (waFloatBtn) {
    waFloatBtn.href =
      "https://wa.me/" +
      WA_NUMBER +
      "?text=" +
      encodeURIComponent(
        "Assalamu'alaikum SAE Aqiqah, saya ingin tanya info produk 🙏",
      );
  }
}

// ===== FORM INITIALIZATION =====
function initializeFormSelect() {
  // Form select handler can be extended here
  const produkSelect = document.getElementById("f-produk");
  if (produkSelect) {
    produkSelect.addEventListener("change", (e) => {
      console.log("Produk selected:", e.target.value);
    });
  }
}

// ===== LOAD PRICES FROM JSON =====
function loadPricesFromJSON() {
  fetch(PRICES_FILE)
    .then((response) => response.json())
    .then((data) => {
      console.log("Prices loaded:", data);
      // Update select options if needed
      updateSelectOptions(data);
    })
    .catch((error) => console.warn("Could not load prices from JSON:", error));
}

function updateSelectOptions(pricesData) {
  // This function can update select options dynamically from JSON
  // For now, it's a placeholder for future enhancements
  if (pricesData && pricesData.packages && Array.isArray(pricesData.packages)) {
    console.log("Available packages:", pricesData.packages);
  }
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
}

// ===== MOBILE MENU HANDLER =====
function initializeMobileMenu() {
  const hamburger = document.getElementById("hamburger-btn");
  const navLinks = document.querySelector(".nav-links");

  if (!hamburger || !navLinks) return;

  // Toggle menu on hamburger click
  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle("mobile-open");
    hamburger.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Close menu when user clicks outside
  document.addEventListener("click", (e) => {
    if (
      !hamburger.contains(e.target) &&
      !navLinks.contains(e.target) &&
      navLinks.classList.contains("mobile-open")
    ) {
      navLinks.classList.remove("mobile-open");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", false);
    }
  });

  // Close menu when user clicks any navigation link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", false);
    });
  });
}

// ===== SMOOTH NAVIGATION =====
function initializeSmoothNavigation() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href").slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

// ===== IMAGE LOADING MANAGER =====
function initializeImageLoading() {
  const imageConfigs = {
    "product-card-img": {
      fallbackEmoji: "🐐",
      fallbackClass: "product-img-placeholder",
      dataAttribute: "data-product-type",
    },
    "qurban-main-img": {
      fallbackEmoji: "🐑",
      fallbackClass: "qurban-img-placeholder",
    },
    "nav-logo-img": {
      fallbackEmoji: "🐐",
      fallbackClass: "logo-placeholder",
    },
  };

  // Find all images and add error handlers
  document.querySelectorAll("img").forEach((img) => {
    const imgClass = Array.from(img.classList).find((c) =>
      Object.keys(imageConfigs).includes(c),
    );
    if (!imgClass) return;

    const config = imageConfigs[imgClass];
    let retries = 0;
    const maxRetries = 2;

    // Create error handler with retry logic
    function handleImageError() {
      retries++;

      if (retries < maxRetries) {
        // Retry loading after 1 second
        setTimeout(() => {
          img.src = img.dataset.originalSrc || img.src;
        }, 1000);
      } else {
        // Final fallback to emoji/placeholder
        createFallbackElement(img, config);
      }
    }

    // Store original src for retry
    img.dataset.originalSrc = img.src;

    // Add onerror handler
    img.addEventListener("error", handleImageError, { once: false });

    // Add lazy loading
    if ("IntersectionObserver" in window) {
      const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !img.dataset.loaded) {
            img.src = img.dataset.originalSrc;
            img.dataset.loaded = "true";
            lazyObserver.unobserve(img);
          }
        });
      });
      lazyObserver.observe(img);
    }
  });

  // Handle logo image separately
  const logoImg = document.querySelector(".nav-logo img");
  if (logoImg) {
    logoImg.addEventListener("error", () => {
      logoImg.style.display = "none";
    });
  }
}

// Create fallback element when image fails to load
function createFallbackElement(imgElement, config) {
  const fallbackDiv = document.createElement("div");
  fallbackDiv.className = config.fallbackClass;
  fallbackDiv.textContent = config.fallbackEmoji;

  // Copy relevant classes and attributes
  Array.from(imgElement.classList).forEach((cls) => {
    if (!config.fallbackClass.includes(cls)) {
      fallbackDiv.classList.add(cls);
    }
  });

  // Replace image with fallback
  imgElement.parentNode.replaceChild(fallbackDiv, imgElement);

  console.warn(
    `Image failed to load after retries: ${imgElement.src}. Using emoji fallback.`,
  );
}

// ===== UTILITY FUNCTIONS =====
function formatCurrency(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

// Export for use in other scripts if needed
window.SAEAqiqahApp = {
  sendWA,
  submitOrder,
  formatCurrency,
};
