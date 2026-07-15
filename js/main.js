// ================================================================
// 3CÊM - JavaScript thuần dùng chung cho toàn bộ website
// ================================================================

var ThreeCemBeauty = {
    cartCount: 0,
    temporaryCartItems: [],
    toastTimer: null,

    formatCurrency: function (value) {
        return Number(value).toLocaleString("vi-VN") + "đ";
    },

    setCartCount: function (value) {
        this.cartCount = Math.max(0, Number(value) || 0);
        document.querySelectorAll("#cartCount, #mobileCartCount").forEach(function (element) {
            element.textContent = String(ThreeCemBeauty.cartCount);
        });
    },

    addTemporaryCartItem: function (product) {
        if (!product || !product.id) {
            this.setCartCount(this.cartCount + 1);
            return;
        }

        var priceAdjustment = Math.max(0, Number(product.priceAdjustment) || 0);
        var existingItem = this.temporaryCartItems.find(function (item) {
            return !item.isCombo && Number(item.id) === Number(product.id) && Number(item.priceAdjustment || 0) === priceAdjustment;
        });

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.temporaryCartItems.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image || "",
                quantity: 1,
                priceAdjustment: priceAdjustment
            });
        }

        var totalQuantity = this.temporaryCartItems.reduce(function (total, item) {
            return total + item.quantity;
        }, 0);
        this.setCartCount(totalQuantity);
        if (window.ThreeCemCommon && window.ThreeCemCommon.syncCartState) {
            window.ThreeCemCommon.syncCartState(this.temporaryCartItems);
        }
    },

    showToast: function (message) {
        var toast = document.getElementById("toastMessage") || document.querySelector(".toast-message");

        if (!toast) {
            toast = document.createElement("div");
            toast.className = "toast-message pointer-events-none fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 translate-y-4 rounded-full bg-neutral-800 px-5 py-3 text-center text-xs font-medium text-white opacity-0 shadow-md transition duration-300";
            toast.setAttribute("role", "status");
            toast.setAttribute("aria-live", "polite");
            document.body.appendChild(toast);
        }

        window.clearTimeout(this.toastTimer);
        toast.textContent = message;
        toast.classList.remove("opacity-0", "translate-y-4", "translate-y-3");
        toast.classList.add("opacity-100", "translate-y-0");

        this.toastTimer = window.setTimeout(function () {
            toast.classList.remove("opacity-100", "translate-y-0");
            toast.classList.add("opacity-0", "translate-y-4");
        }, 2400);
    }
};

(function hydrateCartFromUrl() {
    if (!window.ThreeCemCommon || !window.ThreeCemCommon.readCartState || !window.ThreeCemCommon.parseCartItems) {
        return;
    }
    var state = window.ThreeCemCommon.readCartState();
    var catalog = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
    ThreeCemBeauty.temporaryCartItems = window.ThreeCemCommon.parseCartItems(state.items).map(function (entry) {
        var product = catalog.find(function (item) { return Number(item.id) === Number(entry.id); });
        return {
            id: entry.id,
            name: product ? product.name : "",
            price: product ? Number(product.price) + entry.priceAdjustment : 0,
            image: product ? product.image || "" : "",
            quantity: entry.quantity,
            priceAdjustment: entry.priceAdjustment
        };
    });
    var comboParts = String(state.combo || "").split(":");
    var combos = window.StoreData && Array.isArray(window.StoreData.combos) ? window.StoreData.combos : [];
    var combo = combos.find(function (item) { return item.slug === comboParts[0]; });
    if (combo) {
        ThreeCemBeauty.temporaryCartItems.push({
            id: "combo-" + combo.slug,
            comboSlug: combo.slug,
            isCombo: true,
            name: combo.name,
            price: Number(combo.price) || 0,
            image: combo.image || "",
            quantity: Math.max(1, Math.floor(Number(comboParts[1]) || 1))
        });
    }
    ThreeCemBeauty.cartCount = window.ThreeCemCommon.getCartCount(ThreeCemBeauty.temporaryCartItems);
})();

document.addEventListener("DOMContentLoaded", function () {
    initializeResponsiveMenu();
    initializeHeaderSearch();
    initializeHeroSlider();
    initializeFeaturedProductCards();
    initializeProductTabs();
    initializeProductActions();
    initializeReviewSlider();
    initializeNewsletterForm();
    initializeBackToTop();
    initializeFadeInOnScroll();
    initializePromoPopup();
    initializeFlashCountdown();
});

// ==================== MENU DI ĐỘNG ====================
function initializeResponsiveMenu() {
    var menuToggle = document.getElementById("menuToggle");
    var mobileMenu = document.getElementById("mobileMenu");
    var legacyMenu = document.getElementById("navMenu");
    var targetMenu = mobileMenu || legacyMenu;
    var legacyHeaderActions = document.querySelector(".header-actions");

    if (!menuToggle || !targetMenu || menuToggle.dataset.commonHeaderHandler === "true") {
        return;
    }

    menuToggle.addEventListener("click", function () {
        var willOpen = targetMenu.classList.contains("hidden");
        targetMenu.classList.toggle("hidden", !willOpen);
        menuToggle.setAttribute("aria-expanded", String(willOpen));

        if (legacyMenu && legacyHeaderActions) {
            legacyHeaderActions.classList.toggle("hidden", !willOpen);
            legacyHeaderActions.classList.toggle("flex", willOpen);
        }

        var icon = menuToggle.querySelector("i");
        if (icon) {
            icon.classList.toggle("fa-bars", !willOpen);
            icon.classList.toggle("fa-xmark", willOpen);
        }
    });

    targetMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (window.innerWidth < 1024) {
                targetMenu.classList.add("hidden");
                menuToggle.setAttribute("aria-expanded", "false");
                if (legacyHeaderActions) {
                    legacyHeaderActions.classList.add("hidden");
                    legacyHeaderActions.classList.remove("flex");
                }
            }
        });
    });
}

// ==================== TÌM KIẾM Ở HEADER ====================
function initializeHeaderSearch() {
    if (window.ThreeCemCommon && window.ThreeCemCommon.initializeHeaderSearch) {
        return;
    }

    var searchToggles = document.querySelectorAll(".search-toggle-button");
    var searchPanel = document.getElementById("searchPanel");
    var headerSearch = document.getElementById("headerSearch");
    var searchInput = document.getElementById("homeSearchInput");

    if (searchToggles.length && searchPanel) {
        searchToggles.forEach(function (searchToggle) {
            searchToggle.addEventListener("click", function () {
                var willOpen = searchPanel.classList.contains("hidden");
                searchPanel.classList.toggle("hidden", !willOpen);
                searchToggles.forEach(function (toggleButton) {
                    toggleButton.setAttribute("aria-expanded", String(willOpen));
                });

                if (willOpen && searchInput) {
                    window.setTimeout(function () {
                        searchInput.focus();
                    }, 50);
                }
            });
        });
    }

    if (!headerSearch || !searchInput) {
        return;
    }

    headerSearch.addEventListener("submit", function (event) {
        event.preventDefault();
        var keyword = searchInput.value.trim();
        if (!keyword) {
            ThreeCemBeauty.showToast("Vui lòng nhập từ khóa tìm kiếm.");
            searchInput.focus();
            return;
        }
        window.location.href = window.ThreeCemCommon && window.ThreeCemCommon.withCartState
            ? window.ThreeCemCommon.withCartState("products.html?search=" + encodeURIComponent(keyword))
            : "products.html?search=" + encodeURIComponent(keyword);
    });
}

// ==================== SLIDER BANNER ====================
function initializeHeroSlider() {
    var slider = document.getElementById("heroSlider");
    var slides = document.querySelectorAll(".hero-slide");
    var dots = document.querySelectorAll(".hero-dot");
    var previousButton = document.getElementById("heroPrevious");
    var nextButton = document.getElementById("heroNext");
    var currentIndex = 0;
    var automaticTimer;

    if (!slider || slides.length < 2) {
        return;
    }

    function showSlide(index) {
        currentIndex = (index + slides.length) % slides.length;

        slides.forEach(function (slide, slideIndex) {
            var isActive = slideIndex === currentIndex;
            slide.classList.toggle("opacity-100", isActive);
            slide.classList.toggle("opacity-0", !isActive);
            slide.classList.toggle("pointer-events-none", !isActive);
            slide.setAttribute("aria-hidden", String(!isActive));
        });

        dots.forEach(function (dot, dotIndex) {
            var isActive = dotIndex === currentIndex;
            dot.classList.toggle("w-7", isActive);
            dot.classList.toggle("w-2.5", !isActive);
            dot.classList.toggle("bg-lunavia-500", isActive);
            dot.classList.toggle("bg-white/80", !isActive);
            dot.setAttribute("aria-current", isActive ? "true" : "false");
        });
    }

    function restartAutomaticSlider() {
        window.clearInterval(automaticTimer);
        automaticTimer = window.setInterval(function () {
            showSlide(currentIndex + 1);
        }, 5200);
    }

    dots.forEach(function (dot) {
        dot.addEventListener("click", function () {
            showSlide(Number(dot.dataset.slide));
            restartAutomaticSlider();
        });
    });

    if (previousButton) {
        previousButton.addEventListener("click", function () {
            showSlide(currentIndex - 1);
            restartAutomaticSlider();
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", function () {
            showSlide(currentIndex + 1);
            restartAutomaticSlider();
        });
    }

    slider.addEventListener("mouseenter", function () {
        window.clearInterval(automaticTimer);
    });
    slider.addEventListener("mouseleave", restartAutomaticSlider);

    showSlide(0);
    restartAutomaticSlider();
}

// Mỗi tab trang chủ dùng đúng năm sản phẩm từ dữ liệu chung và giữ nguyên bố cục hiện tại.
function initializeFeaturedProductCards() {
    var productGrid = document.getElementById("productGrid");
    var products = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
    var featuredProductIds = {
        "tat-ca": [15, 44, 87, 111, 141],
        "cham-soc-da": [15, 24, 36, 44, 72],
        "cham-soc-toc": [81, 87, 89, 94, 99],
        "cham-soc-co-the": [103, 105, 111, 121, 124],
        "trang-diem": [131, 134, 135, 141, 142]
    };

    if (!productGrid || !products.length) {
        return;
    }

    function escapeMarkup(value) {
        return String(value || "").replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                "\"": "&quot;",
                "'": "&#039;"
            }[character];
        });
    }

    function openProductDetail(card) {
        var productId = Number(card && card.dataset.productId);
        if (productId) {
            var detailUrl = "product-detail.html?id=" + encodeURIComponent(productId);
            window.location.href = window.ThreeCemCommon && window.ThreeCemCommon.withCartState
                ? window.ThreeCemCommon.withCartState(detailUrl)
                : detailUrl;
        }
    }

    function createProductCard(product, selectedCategory) {
        var safeName = escapeMarkup(product.name);
        var safeImage = escapeMarkup(product.image);
        var oldPrice = product.oldPrice > product.price
            ? '<del class="text-[11px] text-neutral-400">' + ThreeCemBeauty.formatCurrency(product.oldPrice) + "</del>"
            : "";
        var discountBadge = product.discount
            ? '<span class="absolute left-3 top-3 z-10 rounded-full bg-lunavia-500 px-2.5 py-1 text-[10px] font-semibold text-white">-' + product.discount + "%</span>"
            : "";

        return [
            '<article class="product-card group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-md" data-category="' + escapeMarkup(selectedCategory) + '" data-product-id="' + product.id + '" data-product-name="' + safeName + '" tabindex="0" role="link" aria-label="Xem chi tiết ' + safeName + '">',
            discountBadge,
            '<a class="relative block aspect-square overflow-hidden bg-white p-3" href="product-detail.html?id=' + product.id + '" data-image-slot="home-product-' + selectedCategory + "-" + product.id + '" aria-label="Xem ' + safeName + '">',
            '<img class="h-full w-full object-contain transition duration-300 group-hover:scale-105" src="' + safeImage + '" alt="' + safeName + '" loading="lazy">',
            "</a>",
            '<div class="flex flex-1 flex-col p-4">',
            '<p class="mb-1 text-[10px] font-medium uppercase tracking-wide text-neutral-400">' + escapeMarkup(product.brand) + "</p>",
            '<h3 class="min-h-10 text-sm font-semibold leading-5">' + safeName + "</h3>",
            '<div class="mt-3 flex flex-wrap items-baseline gap-2"><strong class="text-sm">' + ThreeCemBeauty.formatCurrency(product.price) + "</strong>" + oldPrice + "</div>",
            '<div class="mt-2 flex items-center gap-2"><span class="text-[11px] tracking-wider text-amber-400">★★★★★</span><span class="text-[10px] text-neutral-400">(' + product.reviewCount + ")</span></div>",
            '<div class="mt-auto grid grid-cols-2 gap-2 pt-4">',
            '<button class="add-to-cart-button inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-lunavia-500 px-2 text-[10px] font-semibold text-white transition hover:bg-lunavia-600" type="button" data-product-id="' + product.id + '" data-product-name="' + safeName + '" aria-label="Thêm ' + safeName + ' vào giỏ hàng"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i><span>Thêm giỏ</span></button>',
            '<button class="buy-now-button inline-flex h-9 items-center justify-center rounded-lg border border-lunavia-500 bg-white px-2 text-[10px] font-semibold text-lunavia-600 transition hover:bg-lunavia-50" type="button" data-product-id="' + product.id + '" data-product-name="' + safeName + '">Mua ngay</button>',
            "</div></div></article>"
        ].join("");
    }

    function renderFeaturedProducts(category) {
        var selectedCategory = featuredProductIds[category] ? category : "tat-ca";
        var selectedProducts = featuredProductIds[selectedCategory].map(function (productId) {
            return products.find(function (product) { return product.id === productId; });
        }).filter(Boolean).slice(0, 5);

        productGrid.innerHTML = selectedProducts.map(function (product) {
            return createProductCard(product, selectedCategory);
        }).join("");
    }

    window.renderHomeFeaturedProducts = renderFeaturedProducts;

    productGrid.addEventListener("click", function (event) {
        if (event.target.closest("a, button, input, select, textarea, label")) {
            return;
        }
        openProductDetail(event.target.closest(".product-card[data-product-id]"));
    });

    productGrid.addEventListener("keydown", function (event) {
        if (event.key !== "Enter" && event.key !== " ") {
            return;
        }
        var card = event.target.closest(".product-card[data-product-id]");
        if (card) {
            event.preventDefault();
            openProductDetail(card);
        }
    });

    renderFeaturedProducts("tat-ca");
}

// ==================== LỌC SẢN PHẨM THEO TAB ====================
function initializeProductTabs() {
    var tabButtons = document.querySelectorAll(".product-tab-button");

    if (!tabButtons.length) {
        return;
    }

    tabButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            var selectedCategory = button.dataset.category;

            tabButtons.forEach(function (tabButton) {
                var isSelected = tabButton === button;
                tabButton.classList.toggle("bg-lunavia-300", isSelected);
                tabButton.classList.toggle("text-white", isSelected);
                tabButton.classList.toggle("shadow-sm", isSelected);
                tabButton.setAttribute("aria-selected", String(isSelected));
            });

            if (typeof window.renderHomeFeaturedProducts === "function") {
                window.renderHomeFeaturedProducts(selectedCategory);
            }
        });
    });
}

// ==================== GIỎ HÀNG ====================
function initializeProductActions() {
    document.addEventListener("click", function (event) {
        var cartButton = event.target.closest(".add-to-cart-button, .add-to-cart-btn");
        var buyNowButton = event.target.closest(".buy-now-button");

        if (cartButton && cartButton.id === "detailAddToCart") {
            return;
        }

        if (cartButton || buyNowButton) {
            var actionButton = cartButton || buyNowButton;
            var productCard = actionButton.closest(".product-card");
            var productId = Number(actionButton.dataset.productId || (productCard && productCard.dataset.productId));
            var products = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
            var product = products.find(function (item) { return item.id === productId; });
            var productName = (product && product.name) || actionButton.dataset.productName || actionButton.dataset.name || "sản phẩm";

            if (product) {
                ThreeCemBeauty.addTemporaryCartItem(product);
            } else {
                ThreeCemBeauty.setCartCount(ThreeCemBeauty.cartCount + 1);
            }
            if (buyNowButton) {
                window.location.href = window.ThreeCemCommon && window.ThreeCemCommon.getCartUrl
                    ? window.ThreeCemCommon.getCartUrl(ThreeCemBeauty.temporaryCartItems)
                    : "cart.html";
                return;
            }
            ThreeCemBeauty.showToast("Đã thêm " + productName + " vào giỏ hàng.");
        }
    });
}

// ==================== SLIDER ĐÁNH GIÁ ====================
function initializeReviewSlider() {
    var track = document.getElementById("reviewTrack");
    var dots = document.querySelectorAll(".review-dot");
    var reviewCards = document.querySelectorAll(".review-card");
    var currentReview = 0;
    var reviewTimer;

    if (!track || !dots.length || !reviewCards.length) {
        return;
    }

    function showReview(index) {
        currentReview = (index + reviewCards.length) % reviewCards.length;

        if (window.innerWidth < 768) {
            track.style.transform = "translateX(-" + currentReview * 100 + "%)";
        } else {
            track.style.transform = "translateX(0)";
        }

        dots.forEach(function (dot, dotIndex) {
            var isActive = dotIndex === currentReview;
            dot.classList.toggle("w-7", isActive);
            dot.classList.toggle("w-2.5", !isActive);
            dot.classList.toggle("bg-lunavia-500", isActive);
            dot.classList.toggle("bg-lunavia-200", !isActive);
            dot.setAttribute("aria-current", isActive ? "true" : "false");
        });
    }

    function restartReviewSlider() {
        window.clearInterval(reviewTimer);
        reviewTimer = window.setInterval(function () {
            if (window.innerWidth < 768) {
                showReview(currentReview + 1);
            }
        }, 4800);
    }

    dots.forEach(function (dot) {
        dot.addEventListener("click", function () {
            showReview(Number(dot.dataset.review));
            restartReviewSlider();
        });
    });

    window.addEventListener("resize", function () {
        showReview(currentReview);
    });

    showReview(0);
    restartReviewSlider();
}

// ==================== ĐĂNG KÝ NHẬN TIN ====================
function initializeNewsletterForm() {
    if (window.ThreeCemCommon) {
        return;
    }

    var newsletterForm = document.getElementById("newsletterForm");

    if (!newsletterForm) {
        return;
    }

    newsletterForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var emailInput = newsletterForm.querySelector("input[type='email']");
        var email = emailInput ? emailInput.value.trim() : "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            ThreeCemBeauty.showToast("Vui lòng nhập email hợp lệ.");
            if (emailInput) { emailInput.focus(); }
            return;
        }
        ThreeCemBeauty.showToast("Chúng tôi sẽ gửi mail cho bạn khi có ưu đãi mới. Cảm ơn bạn đã đăng ký Hihi!");
        newsletterForm.reset();
    });
}

// ==================== LIÊN HỆ NHANH ====================
// ==================== NÚT QUAY LÊN ĐẦU TRANG ====================
function initializeBackToTop() {
    var backToTop = document.getElementById("backToTop");

    if (!backToTop) {
        return;
    }

    function updateButtonVisibility() {
        var shouldShow = window.scrollY > 500;
        backToTop.classList.toggle("opacity-100", shouldShow);
        backToTop.classList.toggle("translate-y-0", shouldShow);
        backToTop.classList.toggle("pointer-events-auto", shouldShow);
        backToTop.classList.toggle("opacity-0", !shouldShow);
        backToTop.classList.toggle("translate-y-3", !shouldShow);
        backToTop.classList.toggle("pointer-events-none", !shouldShow);
    }

    window.addEventListener("scroll", updateButtonVisibility, { passive: true });
    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
    updateButtonVisibility();
}

// ==================== HIỆU ỨNG XUẤT HIỆN KHI CUỘN ====================
function initializeFadeInOnScroll() {
    var fadeElements = document.querySelectorAll(".fade-in-section, .fade-in");

    if (!fadeElements.length) {
        return;
    }

    if (!("IntersectionObserver" in window)) {
        return;
    }

    fadeElements.forEach(function (element) {
        element.style.opacity = "0";
        element.style.transform = "translateY(24px)";
        element.style.transition = "opacity 700ms ease, transform 700ms ease";
    });

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    fadeElements.forEach(function (element) {
        observer.observe(element);
    });
}

// ==================== TƯƠNG THÍCH POPUP Ở CÁC TRANG CŨ ====================
function initializePromoPopup() {
    var popup = document.getElementById("promoPopup");
    var closeButton = document.getElementById("promoClose");

    if (!popup || !closeButton) {
        return;
    }

    if (new URLSearchParams(window.location.search).get("popup") === "seen") {
        popup.classList.add("hidden");
        popup.classList.remove("flex");
        popup.setAttribute("aria-hidden", "true");
        return;
    }

    popup.classList.remove("hidden");
    popup.classList.add("flex");
    popup.setAttribute("aria-hidden", "false");

    function closePopup() {
        popup.classList.add("hidden");
        popup.classList.remove("flex");
        popup.setAttribute("aria-hidden", "true");
        var popupUrl = new URL(window.location.href);
        popupUrl.searchParams.set("popup", "seen");
        window.history.replaceState(null, "", popupUrl.pathname.slice(popupUrl.pathname.lastIndexOf("/") + 1) + popupUrl.search + popupUrl.hash);
    }

    closeButton.addEventListener("click", closePopup);
    popup.addEventListener("click", function (event) {
        if (event.target === popup) {
            closePopup();
        }
    });
}

// ==================== TƯƠNG THÍCH ĐỒNG HỒ ĐẾM NGƯỢC ====================
function initializeFlashCountdown() {
    var daysElement = document.getElementById("countDays");
    var hoursElement = document.getElementById("countHours");
    var minutesElement = document.getElementById("countMinutes");
    var secondsElement = document.getElementById("countSeconds");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        return;
    }

    var endTime = new Date();
    endTime.setDate(endTime.getDate() + 2);
    endTime.setHours(23, 59, 59, 999);

    function padNumber(value) {
        return String(value).padStart(2, "0");
    }

    function updateCountdown() {
        var distance = Math.max(endTime.getTime() - Date.now(), 0);
        daysElement.textContent = padNumber(Math.floor(distance / 86400000));
        hoursElement.textContent = padNumber(Math.floor(distance / 3600000) % 24);
        minutesElement.textContent = padNumber(Math.floor(distance / 60000) % 60);
        secondsElement.textContent = padNumber(Math.floor(distance / 1000) % 60);
    }

    updateCountdown();
    window.setInterval(updateCountdown, 1000);
}
