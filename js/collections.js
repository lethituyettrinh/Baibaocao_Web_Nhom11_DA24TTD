(function () {
    "use strict";

    var skinLabels = {
        normal: "da thường",
        dry: "da khô",
        oily: "da dầu",
        combination: "da hỗn hợp"
    };

    var productsBySkin = {
        normal: [
            { brand: "CeraVe", name: "Hydrating Facial Cleanser", price: 315000, oldPrice: 365000, rating: 4.9, reviews: 118 },
            { brand: "Laneige", name: "Cream Skin Refiner", price: 590000, oldPrice: 690000, rating: 4.8, reviews: 86 },
            { brand: "The Ordinary", name: "Hyaluronic Acid 2% + B5", price: 295000, oldPrice: 340000, rating: 4.9, reviews: 146 },
            { brand: "Bioderma", name: "Hydrabio Gel-Crème", price: 480000, oldPrice: 550000, rating: 4.7, reviews: 72 },
            { brand: "Innisfree", name: "Green Tea Seed Serum", price: 520000, oldPrice: 610000, rating: 4.8, reviews: 109 },
            { brand: "Eucerin", name: "Hyaluron-Filler Moisture Booster", price: 680000, oldPrice: 760000, rating: 4.8, reviews: 63 },
            { brand: "La Roche-Posay", name: "Toleriane Sensitive", price: 420000, oldPrice: 480000, rating: 4.9, reviews: 91 },
            { brand: "SVR", name: "Sun Secure Fluide SPF50+", price: 445000, oldPrice: 510000, rating: 4.7, reviews: 57 }
        ],
        dry: [
            { brand: "CeraVe", name: "Hydrating Cream-to-Foam Cleanser", price: 335000, oldPrice: 390000, rating: 4.9, reviews: 124 },
            { brand: "Bioderma", name: "Atoderm Intensive Baume", price: 475000, oldPrice: 540000, rating: 4.8, reviews: 98 },
            { brand: "La Roche-Posay", name: "Hyalu B5 Serum", price: 795000, oldPrice: 890000, rating: 4.9, reviews: 137 },
            { brand: "The Ordinary", name: "Natural Moisturizing Factors + HA", price: 310000, oldPrice: 355000, rating: 4.7, reviews: 82 },
            { brand: "Laneige", name: "Water Sleeping Mask", price: 560000, oldPrice: 650000, rating: 4.9, reviews: 152 },
            { brand: "Eucerin", name: "Aquaporin Active Cream", price: 595000, oldPrice: 690000, rating: 4.8, reviews: 74 },
            { brand: "Innisfree", name: "Orchid Enriched Cream", price: 610000, oldPrice: 690000, rating: 4.7, reviews: 61 },
            { brand: "SVR", name: "Sun Secure Crème SPF50+", price: 455000, oldPrice: 520000, rating: 4.8, reviews: 69 }
        ],
        oily: [
            { brand: "La Roche-Posay", name: "Effaclar Purifying Foaming Gel", price: 320000, oldPrice: 400000, rating: 4.9, reviews: 128 },
            { brand: "CeraVe", name: "Foaming Facial Cleanser", price: 280000, oldPrice: 349000, rating: 4.8, reviews: 96 },
            { brand: "Bioderma", name: "Sébium Gel Moussant", price: 290000, oldPrice: 360000, rating: 4.8, reviews: 74 },
            { brand: "SVR", name: "Sebiaclear Gel Moussant", price: 295000, oldPrice: 369000, rating: 4.7, reviews: 63 },
            { brand: "The Ordinary", name: "Niacinamide 10% + Zinc 1%", price: 260000, oldPrice: 320000, rating: 4.9, reviews: 109 },
            { brand: "Eucerin", name: "DermoPure Oil Control Fluid", price: 370000, oldPrice: 450000, rating: 4.8, reviews: 88 },
            { brand: "La Roche-Posay", name: "Effaclar Duo (+)", price: 315000, oldPrice: 390000, rating: 4.8, reviews: 77 },
            { brand: "CeraVe", name: "Oil Control Moisturising Gel", price: 310000, oldPrice: 380000, rating: 4.7, reviews: 71 }
        ],
        combination: [
            { brand: "Bioderma", name: "Sébium H2O Micellar Water", price: 360000, oldPrice: 420000, rating: 4.8, reviews: 112 },
            { brand: "CeraVe", name: "Foaming Facial Cleanser", price: 280000, oldPrice: 349000, rating: 4.8, reviews: 96 },
            { brand: "The Ordinary", name: "Marine Hyaluronics", price: 315000, oldPrice: 370000, rating: 4.7, reviews: 64 },
            { brand: "Laneige", name: "Water Bank Blue Hyaluronic Gel", price: 670000, oldPrice: 760000, rating: 4.8, reviews: 79 },
            { brand: "La Roche-Posay", name: "Toleriane Dermallergo Fluid", price: 510000, oldPrice: 580000, rating: 4.9, reviews: 85 },
            { brand: "Innisfree", name: "Green Tea Hyaluronic Cream", price: 545000, oldPrice: 620000, rating: 4.7, reviews: 73 },
            { brand: "Eucerin", name: "Oil Control Sun Gel-Cream SPF50+", price: 505000, oldPrice: 590000, rating: 4.9, reviews: 103 },
            { brand: "SVR", name: "Sebiaclear Hydra", price: 395000, oldPrice: 450000, rating: 4.8, reviews: 59 }
        ]
    };

    var routinesBySkin = {
        normal: ["Sữa rửa mặt dịu nhẹ", "Toner cân bằng", "Serum cấp ẩm", "Kem dưỡng", "Kem chống nắng"],
        dry: ["Sữa rửa mặt dạng kem", "Toner cấp nước", "Serum HA", "Kem dưỡng khóa ẩm", "Kem chống nắng"],
        oily: ["Sữa rửa mặt", "Toner", "Serum", "Kem dưỡng", "Kem chống nắng"],
        combination: ["Sữa rửa mặt dịu nhẹ", "Toner cân bằng", "Serum phục hồi", "Gel dưỡng ẩm", "Kem chống nắng"]
    };

    var bestSellers = [
        { brand: "Laneige", name: "Serum Dưỡng Ẩm Hyaluronic Acid", price: 320000, oldPrice: 400000, rating: 4.9, reviews: 128, discount: "-20%" },
        { brand: "Innisfree", name: "Kem Dưỡng Trắng Da Ban Ngày", price: 450000, oldPrice: 529000, rating: 4.8, reviews: 95, discount: "-15%" },
        { brand: "SK-II", name: "Sữa Rửa Mặt Tạo Bọt Dịu Nhẹ", price: 820000, oldPrice: 1000000, rating: 4.9, reviews: 76, discount: "-18%" },
        { brand: "Bioderma", name: "Toner Cân Bằng Độ Ẩm", price: 290000, oldPrice: 320000, rating: 4.7, reviews: 63, discount: "-10%" }
    ];

    var activeSkin = null;
    var toastTimer = null;

    function formatPrice(value) {
        return new Intl.NumberFormat("vi-VN").format(value) + "đ";
    }

    function icon(name) {
        var paths = {
            bag: '<path d="M6 8h12l1 12H5L6 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path>',
            cleanse: '<path d="M8 8V5h8v3"></path><path d="M7 9h10v10H7z"></path><path d="M10 13h4"></path><circle cx="5" cy="7" r="1"></circle><circle cx="19" cy="10" r="1"></circle>',
            toner: '<path d="M9 3h6v4l2 3v10H7V10l2-3V3Z"></path><path d="M9 7h6M10 13h4"></path>',
            serum: '<path d="M10 3h4v5l2 2v10H8V10l2-2V3Z"></path><path d="M10 8h4M10 14h4"></path><path d="M18 5v3m-1.5-1.5h3"></path>',
            cream: '<path d="M6 10h12l-1 10H7L6 10Z"></path><path d="M8 6h8v4H8z"></path><path d="M9 14h6"></path>',
            sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"></path>'
        };
        return '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">' + paths[name] + "</svg>";
    }

    function productCard(product) {
        var discount = product.discount ? '<span class="absolute left-3 top-3 z-10 rounded-full bg-lunavia-500 px-2.5 py-1 text-[10px] font-bold text-white">' + product.discount + "</span>" : "";
        var productImage = product.image || "assets/images/products/placeholder-product.svg";
        return [
            '<article class="group relative overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-card">',
            discount,
            '  <!-- PRODUCT IMAGE: thêm ảnh ' + product.name + ' tại đây -->',
            '  <a class="block" href="product-detail.html?id=' + product.id + '" aria-label="Xem chi tiết ' + product.name + '"><div class="aspect-square overflow-hidden bg-gradient-to-br from-[#FFFAFC] to-[#F8F4F6]" data-image-slot="collection-product-' + product.id + '"><img class="h-full w-full object-cover transition duration-300 group-hover:scale-105" src="' + productImage + '" alt="' + product.name + '"></div></a>',
            '  <div class="p-3 sm:p-5">',
            '    <p class="text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-500 sm:text-[10px]"><a class="hover:text-lunavia-600" href="products.html?brand=' + encodeURIComponent(product.brand) + '">' + product.brand + "</a></p>",
            '    <h3 class="mt-1 min-h-[42px] text-xs font-semibold leading-5 text-neutral-800 sm:text-sm"><a href="product-detail.html?id=' + product.id + '" class="transition hover:text-lunavia-600">' + product.name + "</a></h3>",
            '    <div class="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1"><span class="text-sm font-bold text-neutral-900">' + formatPrice(product.price) + '</span><span class="text-[10px] text-neutral-400 line-through sm:text-xs">' + formatPrice(product.oldPrice) + "</span></div>",
            '    <div class="mt-3 flex items-center justify-between gap-2">',
            '      <p class="text-[10px] text-neutral-500"><span class="text-amber-400">★</span> ' + product.rating.toFixed(1) + ' <span class="text-neutral-400">(' + product.reviews + ")</span></p>",
            '      <div class="grid grid-cols-2 gap-2"><button class="product-action inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-lunavia-500 px-2 text-[10px] font-semibold text-white transition hover:bg-lunavia-600" type="button" data-action="cart" data-product="' + product.name + '" aria-label="Thêm ' + product.name + ' vào giỏ hàng">' + icon("bag") + '<span>Thêm giỏ</span></button><button class="product-action inline-flex h-9 items-center justify-center rounded-lg border border-lunavia-500 bg-white px-2 text-[10px] font-semibold text-lunavia-600 transition hover:bg-lunavia-50" type="button" data-action="buy-now" data-product="' + product.name + '">Mua ngay</button></div>',
            "    </div>",
            "  </div>",
            "</article>"
        ].join("");
    }

    function renderProducts(skin) {
        var productGrid = document.getElementById("productGrid");
        var productTitle = document.getElementById("skinProductTitle");
        if (!productGrid || !productTitle) {
            return;
        }

        productGrid.classList.add("opacity-0");
        productGrid.innerHTML = productsBySkin[skin].map(productCard).join("");
        productTitle.textContent = skinLabels[skin];
        window.requestAnimationFrame(function () {
            productGrid.classList.add("transition", "duration-500");
            productGrid.classList.remove("opacity-0");
        });
    }

    function renderRoutine(skin) {
        var timeline = document.getElementById("routineTimeline");
        var routineTitle = document.getElementById("routineTitle");
        var routineImages = {
            normal: "images/dt.jpg",
            oily: "images/dd.jpg",
            dry: "images/dk.jpg",
            combination: "images/dhh.jpg"
        };
        if (!timeline || !routineTitle) {
            return;
        }

        routineTitle.textContent = skinLabels[skin];
        timeline.innerHTML = '<img class="block h-auto w-full" src="' + routineImages[skin] + '" alt="Routine chăm sóc ' + skinLabels[skin] + ' gồm 5 bước">';
    }

    function renderBestSellers() {
        var grid = document.getElementById("bestSellerGrid");
        if (grid) {
            grid.innerHTML = bestSellers.map(productCard).join("");
        }
    }

    function updateActiveCard(skin) {
        var colorClasses = {
            normal: ["border-rose-400", "ring-rose-50"],
            dry: ["border-amber-400", "ring-amber-50"],
            oily: ["border-emerald-400", "ring-emerald-50"],
            combination: ["border-violet-400", "ring-violet-50"]
        };
        var baseBorderClasses = {
            normal: "border-rose-100",
            dry: "border-amber-100",
            oily: "border-emerald-100",
            combination: "border-violet-100"
        };

        document.querySelectorAll("[data-skin-card]").forEach(function (card) {
            var cardSkin = card.dataset.skinCard;
            var isActive = cardSkin === skin;
            card.classList.remove("border", "border-2", "border-rose-100", "border-amber-100", "border-emerald-100", "border-violet-100", "border-rose-400", "border-amber-400", "border-emerald-400", "border-violet-400", "ring-4", "ring-rose-50", "ring-amber-50", "ring-emerald-50", "ring-violet-50", "shadow-card");
            if (isActive) {
                card.classList.add("border-2", colorClasses[cardSkin][0], "ring-4", colorClasses[cardSkin][1], "shadow-card");
            } else {
                card.classList.add("border", baseBorderClasses[cardSkin]);
            }
        });

        document.querySelectorAll(".skin-select").forEach(function (button) {
            button.setAttribute("aria-pressed", String(button.dataset.skin === skin));
        });
    }

    function showToast(message) {
        var toast = document.getElementById("toastMessage");
        if (!toast) {
            return;
        }
        window.clearTimeout(toastTimer);
        toast.textContent = message;
        toast.classList.remove("pointer-events-none", "opacity-0", "translate-y-4");
        toast.classList.add("opacity-100", "translate-y-0");
        toastTimer = window.setTimeout(function () {
            toast.classList.remove("opacity-100", "translate-y-0");
            toast.classList.add("pointer-events-none", "opacity-0", "translate-y-4");
        }, 2400);
    }

    function selectSkin(skin, shouldScroll) {
        if (!productsBySkin[skin]) {
            return;
        }
        document.getElementById("matchingProducts").classList.remove("hidden");
        document.getElementById("routineSection").classList.remove("hidden");
        activeSkin = skin;
        updateActiveCard(skin);
        renderProducts(skin);
        renderRoutine(skin);
        if (shouldScroll) {
            document.getElementById("matchingProducts").scrollIntoView({ behavior: "smooth", block: "start" });
            showToast("Đã hiển thị bộ sản phẩm cho " + skinLabels[skin] + ".");
        }
    }

    function resetCollectionSelection() {
        var matchingProducts = document.getElementById("matchingProducts");
        var routineSection = document.getElementById("routineSection");
        var productGrid = document.getElementById("productGrid");

        activeSkin = null;
        if (matchingProducts) {
            matchingProducts.classList.add("hidden");
        }
        if (routineSection) {
            routineSection.classList.add("hidden");
        }
        if (productGrid) {
            productGrid.innerHTML = "";
        }
        updateActiveCard(null);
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
                if (!searchPanel) {
                    return;
                }
                var isOpen = !searchPanel.classList.contains("hidden");
                searchPanel.classList.toggle("hidden", isOpen);
                searchButtons.forEach(function (item) {
                    item.setAttribute("aria-expanded", String(!isOpen));
                });
                if (!isOpen) {
                    var input = document.getElementById("homeSearchInput");
                    if (input) {
                        input.focus();
                    }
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
        document.addEventListener("click", function (event) {
            var skinButton = event.target.closest(".skin-select");
            var productButton = event.target.closest(".product-action");
            var toastButton = event.target.closest(".toast-action");

            if (skinButton) {
                selectSkin(skinButton.dataset.skin, true);
            }
            if (productButton) {
                var catalog = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
                var product = catalog.find(function (item) { return item.name === productButton.dataset.product; });
                if (product && window.ThreeCemBeauty && window.ThreeCemBeauty.addTemporaryCartItem) {
                    window.ThreeCemBeauty.addTemporaryCartItem(product);
                    var serialized = window.ThreeCemBeauty.temporaryCartItems.map(function (item) {
                        return item.id + ":" + item.quantity;
                    }).join(",");
                    var cartHref = window.ThreeCemCommon && window.ThreeCemCommon.getCartUrl
                        ? window.ThreeCemCommon.getCartUrl(window.ThreeCemBeauty.temporaryCartItems)
                        : "cart.html?items=" + encodeURIComponent(serialized);
                    document.querySelectorAll('a[aria-label="Giỏ hàng"]').forEach(function (link) {
                        link.href = cartHref;
                    });
                    if (productButton.dataset.action === "buy-now") {
                        window.location.href = cartHref;
                        return;
                    }
                }
                showToast("Đã thêm " + productButton.dataset.product + " vào giỏ hàng.");
            }
            if (toastButton) {
                if (toastButton.closest("#comboBanner")) {
                    var comboProducts = (productsBySkin[activeSkin] || []).slice(0, 3);
                    if (window.ThreeCemBeauty && window.ThreeCemBeauty.addTemporaryCartItem) {
                        comboProducts.forEach(function (product) { window.ThreeCemBeauty.addTemporaryCartItem(product); });
                        var comboSerialized = window.ThreeCemBeauty.temporaryCartItems.map(function (item) { return item.id + ":" + item.quantity; }).join(",");
                        var comboCartHref = window.ThreeCemCommon && window.ThreeCemCommon.getCartUrl
                            ? window.ThreeCemCommon.getCartUrl(window.ThreeCemBeauty.temporaryCartItems)
                            : "cart.html?items=" + encodeURIComponent(comboSerialized);
                        document.querySelectorAll('a[aria-label="Giỏ hàng"]').forEach(function (link) { link.href = comboCartHref; });
                    }
                    showToast("Đã thêm " + comboProducts.length + " sản phẩm combo vào giỏ hàng.");
                    return;
                }
                showToast(toastButton.dataset.message);
            }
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
                var isVisible = window.scrollY > 650;
                backToTop.classList.toggle("pointer-events-none", !isVisible);
                backToTop.classList.toggle("opacity-0", !isVisible);
                backToTop.classList.toggle("translate-y-3", !isVisible);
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
            }, { threshold: 0.08 });

            document.querySelectorAll(".fade-section").forEach(function (section) {
                section.classList.add("translate-y-4", "opacity-0", "transition", "duration-700");
                observer.observe(section);
            });
        }
    }

    // Dùng các sản phẩm thật trong catalog chung theo một bộ đầy đủ cho từng loại da.
    // Mỗi bộ luôn có tẩy trang, sữa rửa mặt, serum, kem dưỡng, chống nắng,
    // kem nền, phấn và son; sản phẩm được thay đổi theo nhu cầu của từng loại da.
    (function useSharedCatalog() {
        var sharedProducts = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
        if (!sharedProducts.length) {
            return;
        }
        var productIdsBySkin = {
            // Tẩy trang, SRM, serum, kem dưỡng, chống nắng, kem nền, phấn, son.
            normal: [16, 1, 34, 46, 74, 141, 150, 134],
            dry: [15, 3, 35, 47, 77, 144, 148, 139],
            oily: [20, 7, 36, 45, 75, 142, 150, 137],
            combination: [18, 10, 39, 49, 72, 144, 143, 136]
        };
        var productsById = sharedProducts.reduce(function (map, product) {
            map[product.id] = product;
            return map;
        }, {});

        Object.keys(productIdsBySkin).forEach(function (skin) {
            productsBySkin[skin] = productIdsBySkin[skin]
                .map(function (id) { return productsById[id]; })
                .filter(Boolean)
                .map(function (product) {
                    return Object.assign({}, product, { reviews: product.reviewCount || 0 });
                });
        });
        bestSellers = sharedProducts.slice(0, 4).map(function (product) {
            return Object.assign({}, product, { reviews: product.reviewCount || 0, discount: null });
        });
    })();

    resetCollectionSelection();
    renderBestSellers();
    setupNavigation();
    setupPageInteractions();
})();
