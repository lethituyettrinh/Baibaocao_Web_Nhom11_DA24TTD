(function () {
    "use strict";

    var flashDeals = [
        { brand: "La Roche-Posay", name: "Kem chống nắng Anthelios UVMune SPF50+", price: 315000, oldPrice: 450000, discount: "-30%", rating: 4.9, reviews: 128, sold: 76 },
        { brand: "CeraVe", name: "Sữa rửa mặt tạo bọt Foaming Cleanser", price: 240000, oldPrice: 320000, discount: "-25%", rating: 4.8, reviews: 96, sold: 64 },
        { brand: "The Ordinary", name: "Niacinamide 10% + Zinc 1%", price: 189000, oldPrice: 315000, discount: "-40%", rating: 4.9, reviews: 74, sold: 82 },
        { brand: "Laneige", name: "Kem dưỡng ẩm Water Bank Blue Hyaluronic", price: 550000, oldPrice: 690000, discount: "-20%", rating: 4.8, reviews: 63, sold: 71 },
        { brand: "Bioderma", name: "Nước tẩy trang Sensibio H2O 500ml", price: 260000, oldPrice: 400000, discount: "-35%", rating: 4.9, reviews: 112, sold: 79 }
    ];

    var hotDeals = [
        { brand: "Eucerin", name: "Kem dưỡng phục hồi UreaRepair Plus", price: 295000, oldPrice: 390000, discount: "-25%", rating: 4.8, reviews: 86 },
        { brand: "COSRX", name: "Tinh chất BHA Blackhead Power Liquid", price: 249000, oldPrice: 355000, discount: "-30%", rating: 4.9, reviews: 74 },
        { brand: "Vichy", name: "Khoáng xịt dưỡng da Mineralizing Water", price: 210000, oldPrice: 260000, discount: "-20%", rating: 4.7, reviews: 68 },
        { brand: "Innisfree", name: "Kem chống nắng Tone Up No Sebum SPF50+", price: 220000, oldPrice: 260000, discount: "-15%", rating: 4.8, reviews: 57 },
        { brand: "The Ordinary", name: "Hyaluronic Acid 2% + B5", price: 219000, oldPrice: 315000, discount: "-30%", rating: 4.9, reviews: 92 },
        { brand: "La Roche-Posay", name: "Sữa rửa mặt Effaclar Purifying Foaming Gel", price: 239000, oldPrice: 320000, discount: "-25%", rating: 4.8, reviews: 81 },
        { brand: "Laneige", name: "Mặt nạ ngủ môi Lip Sleeping Mask Berry", price: 390000, oldPrice: 490000, discount: "-20%", rating: 4.9, reviews: 63 },
        { brand: "Bioderma", name: "Kem dưỡng ẩm Atoderm Crème", price: 255000, oldPrice: 300000, discount: "-15%", rating: 4.7, reviews: 71 }
    ];

    var samePriceDeals = {
        199: [
            { brand: "Innisfree", name: "Sữa rửa mặt Green Tea Foam Cleanser", price: 179000, oldPrice: 225000, discount: "-20%", rating: 4.8, reviews: 68 },
            { brand: "The Ordinary", name: "Squalane Cleanser Mini", price: 189000, oldPrice: 230000, discount: "-30%", rating: 4.7, reviews: 57 },
            { brand: "COSRX", name: "Low pH Good Morning Gel Cleanser", price: 185000, oldPrice: 220000, discount: "-16%", rating: 4.9, reviews: 46 },
            { brand: "Laneige", name: "Lip Glowy Balm Berry Mini", price: 199000, oldPrice: 260000, discount: "-23%", rating: 4.8, reviews: 53 }
        ],
        299: [
            { brand: "Innisfree", name: "Sữa rửa mặt Green Tea Amino Acid", price: 179000, oldPrice: 225000, discount: "-20%", rating: 4.8, reviews: 68 },
            { brand: "The Ordinary", name: "Squalane Cleanser", price: 199000, oldPrice: 330000, discount: "-40%", rating: 4.7, reviews: 57 },
            { brand: "COSRX", name: "Low pH Good Morning Gel Cleanser", price: 185000, oldPrice: 220000, discount: "-16%", rating: 4.9, reviews: 46 },
            { brand: "Laneige", name: "Lip Glowy Balm Berry", price: 199000, oldPrice: 260000, discount: "-23%", rating: 4.8, reviews: 53 }
        ],
        399: [
            { brand: "Bioderma", name: "Sébium Gel Moussant", price: 290000, oldPrice: 360000, discount: "-19%", rating: 4.8, reviews: 74 },
            { brand: "CeraVe", name: "Foaming Facial Cleanser", price: 280000, oldPrice: 349000, discount: "-20%", rating: 4.8, reviews: 96 },
            { brand: "SVR", name: "Sebiaclear Gel Moussant", price: 295000, oldPrice: 369000, discount: "-20%", rating: 4.7, reviews: 63 },
            { brand: "Eucerin", name: "DermoPure Cleansing Gel", price: 370000, oldPrice: 450000, discount: "-18%", rating: 4.8, reviews: 88 }
        ],
        499: [
            { brand: "La Roche-Posay", name: "Toleriane Sensitive Cream", price: 420000, oldPrice: 510000, discount: "-18%", rating: 4.9, reviews: 91 },
            { brand: "Bioderma", name: "Hydrabio Gel-Crème", price: 480000, oldPrice: 550000, discount: "-13%", rating: 4.7, reviews: 72 },
            { brand: "SVR", name: "Sun Secure Fluide SPF50+", price: 445000, oldPrice: 510000, discount: "-13%", rating: 4.7, reviews: 57 },
            { brand: "Eucerin", name: "Oil Control Sun Gel-Cream", price: 490000, oldPrice: 590000, discount: "-17%", rating: 4.9, reviews: 103 }
        ]
    };

    var activePriceTab = "299";
    var toastTimer = null;
    var FLASH_DEAL_DURATION_MS = (2 * 60 * 60 + 15 * 60) * 1000;
    var FLASH_DEAL_QUERY_PARAMETER = "flashDealEnd";

    function isActualPageReload() {
        var navigationEntries = window.performance && window.performance.getEntriesByType
            ? window.performance.getEntriesByType("navigation")
            : [];
        var navigationType = navigationEntries[0] && navigationEntries[0].type;

        if (window.ThreeCemSpaNavigationInProgress) {
            return false;
        }

        return navigationType === "reload"
            || Boolean(window.performance && window.performance.navigation && window.performance.navigation.type === 1);
    }

    function getDealEndTime() {
        var currentUrl = new URL(window.location.href);
        var storedEndTime = isActualPageReload() ? 0 : Number(currentUrl.searchParams.get(FLASH_DEAL_QUERY_PARAMETER));

        if (!Number.isFinite(storedEndTime) || storedEndTime <= Date.now()) {
            storedEndTime = Date.now() + FLASH_DEAL_DURATION_MS;
        }

        currentUrl.searchParams.set(FLASH_DEAL_QUERY_PARAMETER, String(storedEndTime));
        window.history.replaceState(window.history.state, "", currentUrl.href);
        return new Date(storedEndTime);
    }

    var dealEndTime = getDealEndTime();

    function formatPrice(value) {
        return new Intl.NumberFormat("vi-VN").format(value) + "đ";
    }

    function icon(name) {
        var path = '<path d="M6 8h12l1 12H5L6 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path>';
        return '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">' + path + "</svg>";
    }

    function productCard(product, compact) {
        var compactClass = compact ? "min-w-[225px] snap-start lg:min-w-0" : "";
        var productImage = product.image || "assets/images/products/placeholder-product.svg";
        var progress = typeof product.sold === "number"
            ? '<p class="mt-3 text-[9px] text-neutral-400">Đã bán ' + product.sold + "</p>"
            : "";

        return [
            '<article class="sale-product-card group relative overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-card ' + compactClass + '">',
            '  <span class="sale-badge absolute left-3 top-3 z-10 rounded-full bg-lunavia-500 px-2.5 py-1 text-[10px] font-bold text-white">' + product.discount + "</span>",
            '  <!-- PRODUCT IMAGE: thêm ảnh ' + product.name + ' tại đây -->',
            '  <a class="block" href="product-detail.html?id=' + product.id + '" aria-label="Xem chi tiết ' + product.name + '"><div class="m-3 aspect-square overflow-hidden rounded-xl bg-neutral-100" data-image-slot="promotion-product-' + product.id + '"><img class="h-full w-full object-cover transition duration-300 group-hover:scale-105" src="' + productImage + '" alt="' + product.name + '"></div></a>',
            '  <div class="p-3 pt-1 sm:p-4 sm:pt-1">',
            '    <p class="text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-500 sm:text-[10px]">' + product.brand + "</p>",
            '    <h3 class="mt-1 min-h-[42px] text-xs font-semibold leading-5 text-neutral-800 sm:text-sm"><a class="transition hover:text-lunavia-600" href="product-detail.html?id=' + product.id + '">' + product.name + "</a></h3>",
            '    <div class="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1"><span class="text-sm font-bold text-lunavia-600">' + formatPrice(product.price) + '</span><span class="text-[10px] text-neutral-400 line-through sm:text-xs">' + formatPrice(product.oldPrice) + "</span></div>",
            progress,
            '    <div class="mt-3"><p class="text-[10px] text-neutral-500"><span class="text-amber-400">★</span> ' + product.rating.toFixed(1) + ' <span class="text-neutral-400">(' + product.reviews + ')</span></p><div class="mt-3 grid grid-cols-2 gap-2"><button class="product-action inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-lunavia-500 px-2 text-[10px] font-semibold text-white transition hover:bg-lunavia-600" type="button" data-action="cart" data-product="' + product.name + '" aria-label="Thêm ' + product.name + ' vào giỏ hàng">' + icon("bag") + '<span>Thêm giỏ</span></button><button class="product-action inline-flex h-9 items-center justify-center rounded-lg border border-lunavia-500 bg-white px-2 text-[10px] font-semibold text-lunavia-600 transition hover:bg-lunavia-50" type="button" data-action="buy-now" data-product="' + product.name + '">Mua ngay</button></div></div>',
            "  </div>",
            "</article>"
        ].join("");
    }

    function renderProducts() {
        var flashGrid = document.getElementById("flashDealGrid");
        var hotGrid = document.getElementById("hotDealGrid");
        if (flashGrid) {
            flashGrid.innerHTML = flashDeals.map(function (product) {
                return productCard(product, true);
            }).join("");
        }
        if (hotGrid) {
            hotGrid.innerHTML = hotDeals.map(function (product) {
                return productCard(product, false);
            }).join("");
        }
    }

    function renderSamePrice(tab) {
        var grid = document.getElementById("samePriceGrid");
        if (!grid || !samePriceDeals[tab]) {
            return;
        }

        activePriceTab = tab;
        grid.classList.add("opacity-0");
        grid.innerHTML = samePriceDeals[tab].map(function (product) {
            return productCard(product, false);
        }).join("");

        document.querySelectorAll(".price-tab").forEach(function (button) {
            var isActive = button.dataset.priceTab === tab;
            button.setAttribute("aria-selected", String(isActive));
            button.classList.toggle("border-lunavia-500", isActive);
            button.classList.toggle("bg-lunavia-500", isActive);
            button.classList.toggle("text-white", isActive);
            button.classList.toggle("shadow-sm", isActive);
            button.classList.toggle("border-neutral-200", !isActive);
            button.classList.toggle("bg-white", !isActive);
            button.classList.toggle("text-neutral-600", !isActive);
        });

        window.requestAnimationFrame(function () {
            grid.classList.add("transition", "duration-500");
            grid.classList.remove("opacity-0");
        });
    }

    function updateCountdown() {
        var countdownRemaining = Math.max(0, Math.floor((dealEndTime.getTime() - Date.now()) / 1000));
        var hours = Math.floor(countdownRemaining / 3600);
        var minutes = Math.floor((countdownRemaining % 3600) / 60);
        var seconds = countdownRemaining % 60;
        var hourElement = document.getElementById("countdownHours");
        var minuteElement = document.getElementById("countdownMinutes");
        var secondElement = document.getElementById("countdownSeconds");

        if (countdownRemaining <= 0) {
            if (hourElement) { hourElement.textContent = "Đã kết thúc"; }
            if (minuteElement) { minuteElement.textContent = ""; }
            if (secondElement) { secondElement.textContent = ""; }
            return;
        }
        if (hourElement) hourElement.textContent = String(hours).padStart(2, "0");
        if (minuteElement) minuteElement.textContent = String(minutes).padStart(2, "0");
        if (secondElement) secondElement.textContent = String(seconds).padStart(2, "0");
    }

    function showToast(message) {
        var toast = document.getElementById("toastMessage");
        if (!toast) return;
        window.clearTimeout(toastTimer);
        toast.textContent = message;
        toast.classList.remove("pointer-events-none", "opacity-0", "translate-y-4");
        toast.classList.add("opacity-100", "translate-y-0");
        toastTimer = window.setTimeout(function () {
            toast.classList.remove("opacity-100", "translate-y-0");
            toast.classList.add("pointer-events-none", "opacity-0", "translate-y-4");
        }, 2400);
    }

    function setupNavigation() {
        var menuToggle = document.getElementById("menuToggle");
        var mobileMenu = document.getElementById("mobileMenu");
        var searchPanel = document.getElementById("searchPanel");
        var searchButtons = document.querySelectorAll(".search-toggle-button");

        if (menuToggle && mobileMenu) {
            menuToggle.addEventListener("click", function () {
                var isOpen = !mobileMenu.classList.contains("hidden");
                mobileMenu.classList.toggle("hidden", isOpen);
                menuToggle.setAttribute("aria-expanded", String(!isOpen));
            });
        }

        searchButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                if (!searchPanel) return;
                var isOpen = !searchPanel.classList.contains("hidden");
                searchPanel.classList.toggle("hidden", isOpen);
                searchButtons.forEach(function (item) {
                    item.setAttribute("aria-expanded", String(!isOpen));
                });
                if (!isOpen) {
                    var input = document.getElementById("homeSearchInput");
                    if (input) input.focus();
                }
            });
        });

        var searchForm = document.getElementById("headerSearch");
        if (searchForm) {
            searchForm.addEventListener("submit", function (event) {
                event.preventDefault();
                var input = document.getElementById("homeSearchInput");
                var keyword = input ? input.value.trim() : "";
                showToast(keyword ? 'Đang tìm kiếm: "' + keyword + '".' : "Vui lòng nhập từ khóa tìm kiếm.");
            });
        }

    }

    function setupPageInteractions() {
        function updateCartLinks() {
            if (!window.ThreeCemBeauty || !Array.isArray(window.ThreeCemBeauty.temporaryCartItems)) { return; }
            var cartItems = window.ThreeCemBeauty.temporaryCartItems;
            if (window.ThreeCemCommon && window.ThreeCemCommon.syncCartState && window.ThreeCemCommon.getCartUrl) {
                window.ThreeCemCommon.syncCartState(cartItems);
                return window.ThreeCemCommon.getCartUrl(cartItems);
            }
            var serialized = cartItems.filter(function (item) { return !item.isCombo; }).map(function (item) { return item.id + ":" + item.quantity; }).join(",");
            var comboItem = cartItems.find(function (item) { return item.isCombo && item.comboSlug; });
            var params = new URLSearchParams();
            if (serialized) { params.set("items", serialized); }
            if (comboItem) { params.set("combo", comboItem.comboSlug + ":" + comboItem.quantity); }
            var cartHref = params.toString() ? "cart.html?" + params.toString() : "cart.html";
            document.querySelectorAll('a[aria-label="Giỏ hàng"]').forEach(function (link) {
                link.href = serialized ? "cart.html?items=" + encodeURIComponent(serialized) : "cart.html";
            });
            document.querySelectorAll('a[href^="cart.html"]').forEach(function (link) {
                link.href = cartHref;
            });
            return cartHref;
        }

        function addProductsToCart(products) {
            if (!window.ThreeCemBeauty || !window.ThreeCemBeauty.addTemporaryCartItem) { return; }
            products.forEach(function (product) { window.ThreeCemBeauty.addTemporaryCartItem(product); });
            updateCartLinks();
        }

        function escapeComboHtml(value) {
            return String(value || "").replace(/[&<>'"]/g, function (character) {
                return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character];
            });
        }

        function getExclusiveCombo() {
            var combos = window.StoreData && Array.isArray(window.StoreData.combos) ? window.StoreData.combos : [];
            return combos.find(function (combo) { return combo.slug === "doc-quyen"; }) || null;
        }

        function addExclusiveComboToCart() {
            var combo = getExclusiveCombo();
            if (!combo || !window.ThreeCemBeauty) { return "cart.html"; }

            var cartItems = Array.isArray(window.ThreeCemBeauty.temporaryCartItems) ? window.ThreeCemBeauty.temporaryCartItems : [];
            var comboItem = cartItems.find(function (item) { return item.isCombo && item.comboSlug === combo.slug; });
            var maxQuantity = Math.max(1, Number(combo.stock) || 1);

            if (comboItem) {
                comboItem.quantity = Math.min((Number(comboItem.quantity) || 1) + 1, maxQuantity);
            } else {
                cartItems.push({
                    id: "combo-" + combo.slug,
                    comboSlug: combo.slug,
                    isCombo: true,
                    name: combo.name,
                    price: Number(combo.price) || 0,
                    image: combo.image || "",
                    quantity: 1
                });
            }

            window.ThreeCemBeauty.temporaryCartItems = cartItems;
            var totalQuantity = cartItems.reduce(function (total, item) {
                return total + Math.max(1, Number(item.quantity) || 1);
            }, 0);
            if (window.ThreeCemBeauty.setCartCount) {
                window.ThreeCemBeauty.setCartCount(totalQuantity);
            }
            return updateCartLinks();
        }

        function openExclusiveCombo() {
            var combo = getExclusiveCombo();
            var comboSection = document.getElementById("combo");
            if (!combo || !comboSection) { return; }

            var panel = document.getElementById("exclusiveComboPanel");
            if (!panel) {
                panel = document.createElement("div");
                panel.id = "exclusiveComboPanel";
                panel.className = "mt-8 scroll-mt-28";
                comboSection.appendChild(panel);
            }

            var catalog = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
            var productCards = combo.items.map(function (comboItem) {
                var product = catalog.find(function (item) { return Number(item.id) === Number(comboItem.productId); });
                if (!product) { return ""; }
                var image = product.image || "assets/images/products/placeholder-product.svg";
                return [
                    '<article class="overflow-hidden rounded-2xl border border-lunavia-100 bg-white shadow-sm">',
                    '<a class="block aspect-square bg-[#FFF8FA] p-3" href="product-detail.html?id=' + product.id + '"><img class="h-full w-full object-contain" src="' + escapeComboHtml(image) + '" alt="' + escapeComboHtml(product.name) + '"></a>',
                    '<div class="p-4"><p class="text-[10px] font-bold uppercase tracking-wide text-neutral-400">' + escapeComboHtml(product.brand) + '</p><a class="mt-1 block min-h-[44px] text-xs font-semibold leading-5 text-neutral-800 transition hover:text-lunavia-600" href="product-detail.html?id=' + product.id + '">' + escapeComboHtml(product.name) + '</a><p class="mt-3 text-[10px] text-neutral-400">Gi\u00e1 trong combo</p><div class="mt-1 flex flex-wrap items-baseline gap-2"><strong class="text-sm text-lunavia-600">' + formatPrice(comboItem.price) + '</strong><del class="text-[10px] text-neutral-400">' + formatPrice(comboItem.oldPrice) + '</del></div></div>',
                    '</article>'
                ].join("");
            }).join("");

            panel.innerHTML = [
                '<div class="rounded-[2rem] border border-lunavia-100 bg-[#FFF9FB] p-5 shadow-soft sm:p-8">',
                '<div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p class="text-[10px] font-bold uppercase tracking-[0.2em] text-lunavia-500">COMBO \u0110\u1ed8C QUY\u1ec0N</p><h3 class="mt-2 font-display text-3xl text-neutral-900 sm:text-4xl">B\u1ed9 5 s\u1ea3n ph\u1ea9m La Roche-Posay</h3><p class="mt-2 max-w-2xl text-sm leading-6 text-neutral-600">Mua tr\u1ecdn b\u1ed9 ch\u0103m s\u00f3c da v\u1edbi m\u1ee9c gi\u00e1 \u01b0u \u0111\u00e3i c\u1ed1 \u0111\u1ecbnh. C\u00e1c s\u1ea3n ph\u1ea9m trong combo kh\u00f4ng b\u00e1n t\u00e1ch r\u1eddi theo gi\u00e1 n\u00e0y.</p></div><span class="inline-flex w-fit rounded-full bg-lunavia-500 px-4 py-2 text-xs font-bold text-white">Gi\u1ea3m ' + combo.discount + '%</span></div>',
                '<div class="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">' + productCards + '</div>',
                '<div class="mt-7 flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"><div><p class="text-xs text-neutral-500">T\u1ed5ng gi\u00e1 tr\u1ecb 5 s\u1ea3n ph\u1ea9m</p><div class="mt-1 flex flex-wrap items-baseline gap-3"><strong class="text-2xl text-lunavia-600 sm:text-3xl">' + formatPrice(combo.price) + '</strong><del class="text-sm text-neutral-400">' + formatPrice(combo.oldPrice) + '</del></div><p class="mt-1 text-[11px] font-medium text-neutral-500">G\u1ed3m 5 s\u1ea3n ph\u1ea9m, ch\u1ec9 mua theo nguy\u00ean combo.</p></div><button class="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-lunavia-500 px-6 text-sm font-semibold text-white shadow-md transition hover:bg-lunavia-600" id="buyExclusiveCombo" type="button"><svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3h2l2.2 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.5L20 7H6.1"></path><circle cx="10" cy="20" r="1"></circle><circle cx="17" cy="20" r="1"></circle></svg>Mua combo</button></div>',
                '</div>'
            ].join("");

            var buyComboButton = panel.querySelector("#buyExclusiveCombo");
            if (buyComboButton) {
                var actionGroup = document.createElement("div");
                actionGroup.className = "flex flex-wrap items-center gap-3";
                var addComboButton = document.createElement("button");
                addComboButton.id = "addExclusiveCombo";
                addComboButton.type = "button";
                addComboButton.className = "inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-lunavia-500 bg-white px-6 text-sm font-semibold text-lunavia-600 transition hover:bg-lunavia-50";
                addComboButton.innerHTML = '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3h2l2.2 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.5L20 7H6.1"></path><circle cx="10" cy="20" r="1"></circle><circle cx="17" cy="20" r="1"></circle></svg>Thêm giỏ';
                buyComboButton.parentNode.insertBefore(actionGroup, buyComboButton);
                actionGroup.appendChild(addComboButton);
                actionGroup.appendChild(buyComboButton);
            }

            panel.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        document.addEventListener("click", function (event) {
            var productButton = event.target.closest(".product-action");
            var tabButton = event.target.closest(".price-tab");
            var voucherButton = event.target.closest(".voucher-copy");
            var toastButton = event.target.closest(".toast-action");
            var addComboButton = event.target.closest("#addExclusiveCombo");
            var buyComboButton = event.target.closest("#buyExclusiveCombo");

            if (addComboButton) {
                addExclusiveComboToCart();
                showToast("\u0110\u00e3 th\u00eam Combo \u0110\u1ed9c quy\u1ec1n v\u00e0o gi\u1ecf h\u00e0ng.");
                return;
            }

            if (buyComboButton) {
                window.location.href = addExclusiveComboToCart();
                return;
            }

            if (productButton) {
                var catalog = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
                var product = catalog.find(function (item) { return item.name === productButton.dataset.product; });
                if (product) {
                    addProductsToCart([product]);
                    if (productButton.dataset.action === "buy-now") {
                        window.location.href = updateCartLinks();
                        return;
                    }
                }
                showToast("Đã thêm " + productButton.dataset.product + " vào giỏ hàng.");
            }
            if (tabButton && tabButton.dataset.priceTab !== activePriceTab) {
                renderSamePrice(tabButton.dataset.priceTab);
            }
            if (voucherButton) {
                var code = voucherButton.dataset.code || "";
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(code).catch(function () {
                        window.prompt("Sao chép mã giảm giá:", code);
                    });
                } else {
                    window.prompt("Sao chép mã giảm giá:", code);
                }
                var originalText = "Sao chép mã";
                voucherButton.textContent = "Đã sao chép";
                showToast("Đã sao chép mã " + voucherButton.dataset.code + ".");
                window.setTimeout(function () {
                    voucherButton.textContent = originalText;
                }, 1600);
            }
            if (toastButton) {
                var categoryTitle = toastButton.closest("article") ? toastButton.closest("article").querySelector("h3") : null;
                var groupMap = { "Chăm sóc da": "cham-soc-da", "Chăm sóc tóc": "cham-soc-toc", "Chăm sóc cơ thể": "cham-soc-co-the", "Trang điểm": "trang-diem" };
                if (categoryTitle && groupMap[categoryTitle.textContent.trim()]) {
                    var groupValue = groupMap[categoryTitle.textContent.trim()];
                    var groupUrl = groupValue === "trang-diem" ? "products.html?category=trang-diem" : "products.html?group=" + groupValue;
                    window.location.href = window.ThreeCemCommon && window.ThreeCemCommon.withCartState
                        ? window.ThreeCemCommon.withCartState(groupUrl)
                        : groupUrl;
                    return;
                }
                if (toastButton.closest("#combo")) {
                    openExclusiveCombo();
                    return;
                }
                showToast(toastButton.dataset.message);
            }
        });

        Array.from(document.querySelectorAll("section")).forEach(function (section) {
            var heading = section.querySelector("h2");
            if (!heading || heading.textContent.indexOf("Thương hiệu đang ưu đãi") === -1) { return; }
            section.querySelectorAll("strong").forEach(function (brandName) {
                var card = brandName.closest("div");
                if (!card) { return; }
                card.setAttribute("role", "link");
                card.setAttribute("tabindex", "0");
                card.classList.add("cursor-pointer", "transition", "hover:border-lunavia-300");
                function openBrand() {
                    var brandUrl = "products.html?brand=" + encodeURIComponent(brandName.textContent.trim());
                    window.location.href = window.ThreeCemCommon && window.ThreeCemCommon.withCartState
                        ? window.ThreeCemCommon.withCartState(brandUrl)
                        : brandUrl;
                }
                card.addEventListener("click", openBrand);
                card.addEventListener("keydown", function (event) {
                    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openBrand(); }
                });
            });
        });

        var newsletter = document.getElementById("newsletterForm");
        if (newsletter) {
            newsletter.addEventListener("submit", function (event) {
                event.preventDefault();
                newsletter.reset();
                showToast("Đăng ký nhận tin thành công.");
            });
        }

        var backToTop = document.getElementById("backToTop");
        if (backToTop) {
            window.addEventListener("scroll", function () {
                var visible = window.scrollY > 650;
                backToTop.classList.toggle("pointer-events-none", !visible);
                backToTop.classList.toggle("opacity-0", !visible);
                backToTop.classList.toggle("translate-y-3", !visible);
            }, { passive: true });
            backToTop.addEventListener("click", function () {
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        if ("IntersectionObserver" in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.remove("translate-y-4", "opacity-0");
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.06 });
            document.querySelectorAll(".fade-section").forEach(function (section) {
                section.classList.add("translate-y-4", "opacity-0", "transition", "duration-700");
                observer.observe(section);
            });
        }
    }

    // Use the shared catalog so every promotion card links to a real product id.
    (function useSharedCatalog() {
        var catalog = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
        if (!catalog.length) {
            return;
        }
        function display(product) {
            return Object.assign({}, product, { reviews: product.reviewCount || 0, discount: "-" + (product.discount || 0) + "%" });
        }
        var promotionImageIds = [35, 131, 132, 133, 170, 102];
        var promotionProducts = promotionImageIds.map(function (id) {
            return catalog.find(function (product) { return Number(product.id) === id; });
        }).filter(Boolean);
        flashDeals = promotionProducts.slice(0, 5).map(display);
        hotDeals = promotionProducts.concat(catalog.filter(function (product) {
            return product.image && promotionImageIds.indexOf(Number(product.id)) === -1;
        })).slice(0, 8).map(display);
        [199, 299, 399, 499].forEach(function (limit) {
            samePriceDeals[limit] = catalog.filter(function (product) { return Number(product.price) <= limit * 1000; }).slice(0, 4).map(display);
        });
    })();

    renderProducts();
    renderSamePrice(activePriceTab);
    updateCountdown();
    if (window.ThreeCemFlashDealTimer) {
        window.clearInterval(window.ThreeCemFlashDealTimer);
    }
    window.ThreeCemFlashDealTimer = window.setInterval(updateCountdown, 1000);
    setupNavigation();
    setupPageInteractions();
})();
