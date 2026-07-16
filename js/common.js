// ================================================================
// 3CÊM - Tiện ích và hành vi dùng chung
// ================================================================
(function () {
    "use strict";

    var productCategories = window.StoreData && Array.isArray(window.StoreData.categories)
        ? window.StoreData.categories
        : [];
    var productGroups = window.StoreData && Array.isArray(window.StoreData.productGroups)
        ? window.StoreData.productGroups
        : [];

    function getQueryParameter(name) {
        return new URLSearchParams(window.location.search).get(name);
    }

    function parseCartItems(serializedItems) {
        var itemsByVariant = {};
        String(serializedItems || "").split(",").forEach(function (entry) {
            var parts = entry.split(":");
            var productId = Math.floor(Number(parts[0]));
            var quantity = Math.floor(Number(parts[1]) || 1);
            var priceAdjustment = Math.max(0, Number(parts[2]) || 0);
            if (productId <= 0 || quantity <= 0) { return; }
            var key = productId + ":" + priceAdjustment;
            if (!itemsByVariant[key]) {
                itemsByVariant[key] = { id: productId, quantity: 0, priceAdjustment: priceAdjustment };
            }
            itemsByVariant[key].quantity += quantity;
        });
        return Object.keys(itemsByVariant).map(function (key) { return itemsByVariant[key]; });
    }

    function serializeCartItems(items) {
        var itemsByVariant = {};
        (Array.isArray(items) ? items : []).forEach(function (item) {
            if (!item || item.isCombo) { return; }
            var productId = Math.floor(Number(item.id));
            var quantity = Math.floor(Number(item.quantity) || 0);
            var priceAdjustment = Math.max(0, Number(item.priceAdjustment) || 0);
            if (productId <= 0 || quantity <= 0) { return; }
            var key = productId + ":" + priceAdjustment;
            if (!itemsByVariant[key]) {
                itemsByVariant[key] = { id: productId, quantity: 0, priceAdjustment: priceAdjustment };
            }
            itemsByVariant[key].quantity += quantity;
        });
        return Object.keys(itemsByVariant).map(function (key) {
            var item = itemsByVariant[key];
            return item.id + ":" + item.quantity + (item.priceAdjustment ? ":" + item.priceAdjustment : "");
        }).join(",");
    }

    function readCartState() {
        var params = new URLSearchParams(window.location.search);
        return {
            items: params.get("items") || "",
            combo: params.get("combo") || ""
        };
    }

    function createCartState(items) {
        var comboItem = (Array.isArray(items) ? items : []).find(function (item) {
            return item && item.isCombo && item.comboSlug && Number(item.quantity) > 0;
        });
        return {
            items: serializeCartItems(items),
            combo: comboItem ? comboItem.comboSlug + ":" + Math.floor(Number(comboItem.quantity) || 1) : ""
        };
    }

    function getCartCount(stateOrItems) {
        if (Array.isArray(stateOrItems)) {
            return stateOrItems.reduce(function (total, item) {
                return total + Math.max(0, Math.floor(Number(item && item.quantity) || 0));
            }, 0);
        }
        var state = stateOrItems && typeof stateOrItems === "object" ? stateOrItems : readCartState();
        var itemCount = parseCartItems(state.items).reduce(function (total, item) {
            return total + item.quantity;
        }, 0);
        var comboParts = String(state.combo || "").split(":");
        return itemCount + (comboParts[0] ? Math.max(1, Math.floor(Number(comboParts[1]) || 1)) : 0);
    }

    function withCartState(href, state) {
        var originalHref = String(href || "");
        if (!originalHref || originalHref.charAt(0) === "#" || /^(?:mailto:|tel:|javascript:)/i.test(originalHref)) {
            return originalHref;
        }

        var url;
        try {
            url = new URL(originalHref, window.location.href);
        } catch (error) {
            return originalHref;
        }
        if (url.protocol !== window.location.protocol || url.host !== window.location.host || !/\.html$/i.test(url.pathname)) {
            return originalHref;
        }

        var cartState = state || readCartState();
        if (cartState.items) { url.searchParams.set("items", cartState.items); }
        else { url.searchParams.delete("items"); }
        if (cartState.combo) { url.searchParams.set("combo", cartState.combo); }
        else { url.searchParams.delete("combo"); }

        return url.pathname.slice(url.pathname.lastIndexOf("/") + 1) + url.search + url.hash;
    }

    function updateCartBadges(stateOrItems) {
        var count = getCartCount(stateOrItems);
        document.querySelectorAll("#cartCount, #mobileCartCount").forEach(function (badge) {
            badge.textContent = String(count);
        });
        return count;
    }

    function updateInternalLinks(state) {
        var cartState = state || readCartState();
        document.querySelectorAll("a[href]").forEach(function (link) {
            var nextHref = withCartState(link.getAttribute("href"), cartState);
            if (nextHref) { link.setAttribute("href", nextHref); }
        });
    }

    function syncCartState(items) {
        var state = createCartState(items);
        var currentUrl = new URL(window.location.href);
        if (state.items) { currentUrl.searchParams.set("items", state.items); }
        else { currentUrl.searchParams.delete("items"); }
        if (state.combo) { currentUrl.searchParams.set("combo", state.combo); }
        else { currentUrl.searchParams.delete("combo"); }
        if (window.history && window.history.replaceState) {
            window.history.replaceState(null, "", currentUrl.href);
        }
        updateCartBadges(items);
        updateInternalLinks(state);
        return state;
    }

    function getCartUrl(items) {
        return withCartState("cart.html", Array.isArray(items) ? createCartState(items) : readCartState());
    }

    function normalizeCatalogSearch(value) {
        return String(value || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/đ/g, "d")
            .trim();
    }

    function resolveCatalogSearch(keyword) {
        var normalizedKeyword = normalizeCatalogSearch(keyword);
        if (!normalizedKeyword) {
            return null;
        }

        if (normalizedKeyword === "tat ca san pham") {
            return { type: "all" };
        }

        var matchingGroup = productGroups.find(function (group) {
            return normalizeCatalogSearch(group.label) === normalizedKeyword
                || normalizeCatalogSearch(group.slug) === normalizedKeyword;
        });
        if (matchingGroup) {
            return { type: "group", slug: matchingGroup.slug };
        }

        var matchingCategory = productCategories.find(function (category) {
            return normalizeCatalogSearch(category.label) === normalizedKeyword
                || normalizeCatalogSearch(category.value) === normalizedKeyword
                || normalizeCatalogSearch(category.slug) === normalizedKeyword;
        });
        return matchingCategory ? { type: "category", slug: matchingCategory.slug } : null;
    }

    function getCatalogSearchDestination(keyword) {
        var cleanKeyword = String(keyword || "").trim();
        var result = resolveCatalogSearch(cleanKeyword);
        var destination;
        if (!cleanKeyword || (result && result.type === "all")) {
            destination = "products.html";
        } else if (result && result.type === "category") {
            destination = "products.html?category=" + encodeURIComponent(result.slug);
        } else if (result && result.type === "group") {
            destination = "products.html?group=" + encodeURIComponent(result.slug);
        } else {
            destination = "products.html?search=" + encodeURIComponent(cleanKeyword) + "&invalid=1";
        }
        return withCartState(destination);
    }

    function getStoreContact() {
        var contact = window.StoreData && window.StoreData.contact ? window.StoreData.contact : {};
        return {
            phone: contact.phone || "0347848827",
            email: contact.email || "lethituyettrinh100305@gmail.com",
            facebook: contact.facebook || "https://www.facebook.com/share/1EUuZmuh5Y/?mibextid=wwXIfr",
            zaloUrl: contact.zaloUrl || "https://zalo.me/0347848827"
        };
    }

    function createCategoryLinks(classes) {
        var groupLinks = productGroups.map(function (group) {
            return '<a class="' + classes + '" href="products.html?group=' + group.slug + '" data-product-group="' + group.slug + '">' + group.label + '</a>';
        }).join("");
        var categoryLinks = productCategories.map(function (category) {
            return '<a class="' + classes + '" href="products.html?category=' + category.slug + '" data-product-category="' + category.slug + '">' + category.label + '</a>';
        }).join("");
        return groupLinks + categoryLinks;
    }

    function initializeHeader(root) {
        if (!root || root.dataset.headerReady === "true") { return; }
        root.dataset.headerReady = "true";
        root.classList.add("sticky", "top-0", "z-50");
        // Chỉ hàng logo/menu được cố định khi rời đầu trang để có thể ẩn/hiện theo chiều cuộn.
        root.style.position = "relative";
        root.style.top = "";
        root.style.zIndex = "50";
        root.style.overflow = "visible";

        var announcement = root.querySelector("[data-header-announcement], #siteAnnouncement");
        var primaryHeader = root.querySelector("[data-primary-header]");
        var menu = root.querySelector("[data-mobile-menu], #mobileMenu, #lunaviaMobileMenu");
        var menuToggle = root.querySelector("[data-menu-toggle], #menuToggle, #lunaviaMenuToggle");
        var menuClose = root.querySelector("[data-menu-close]");
        var backdrop = root.querySelector("[data-menu-backdrop]");
        var productToggle = root.querySelector("[data-mobile-product-toggle]");
        var productMenu = root.querySelector("[data-mobile-product-menu]");
        var desktopBreakpoint = root.id === "siteHeader" ? 1280 : 1024;
        var announcementHidden = false;
        var headerHidden = false;
        var lastScrollPosition = Math.max(window.scrollY, 0);
        var scrollQueued = false;

        if (primaryHeader) {
            primaryHeader.style.position = "relative";
            primaryHeader.style.zIndex = "1";
            primaryHeader.style.willChange = "transform";
            primaryHeader.style.transition = "transform 260ms ease";
        }

        function setPrimaryHeaderFixed(fixed) {
            if (!primaryHeader) { return; }
            if (fixed) {
                root.style.paddingBottom = primaryHeader.offsetHeight + "px";
                primaryHeader.style.position = "fixed";
                primaryHeader.style.top = "0";
                primaryHeader.style.left = "0";
                primaryHeader.style.right = "0";
                primaryHeader.style.width = "100%";
                primaryHeader.style.zIndex = "50";
            } else {
                root.style.paddingBottom = "0";
                primaryHeader.style.position = "relative";
                primaryHeader.style.top = "";
                primaryHeader.style.left = "";
                primaryHeader.style.right = "";
                primaryHeader.style.width = "";
                primaryHeader.style.zIndex = "1";
                primaryHeader.style.transform = "translateY(0)";
            }
        }

        function setHeaderHidden(hidden) {
            if (!primaryHeader || headerHidden === hidden) { return; }
            headerHidden = hidden;

            if (hidden) {
                setMenu(false);
                closeSearchPanels(root);
            }
            primaryHeader.style.transform = hidden ? "translateY(-110%)" : "translateY(0)";
        }

        function setAnnouncementHidden(hidden) {
            if (!announcement || announcementHidden === hidden) { return; }
            announcementHidden = hidden;
            announcement.classList.toggle("-translate-y-full", hidden);
            announcement.classList.toggle("opacity-0", hidden);
            announcement.classList.toggle("max-h-0", hidden);
            announcement.setAttribute("aria-hidden", String(hidden));
            setPrimaryHeaderFixed(hidden);
        }

        function setMenu(open) {
            if (!menu || !menuToggle) { return; }
            menu.classList.toggle("hidden", !open);
            if (backdrop) { backdrop.classList.toggle("hidden", !open); }
            menuToggle.setAttribute("aria-expanded", String(open));
            menuToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
            document.body.classList.toggle("overflow-hidden", open);
            window.requestAnimationFrame(function () {
                if (announcementHidden && primaryHeader) {
                    root.style.paddingBottom = primaryHeader.offsetHeight + "px";
                }
            });
        }

        if (menuToggle) {
            menuToggle.dataset.commonHeaderHandler = "true";
            menuToggle.addEventListener("click", function () {
                setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
            });
        }
        if (menuClose) { menuClose.addEventListener("click", function () { setMenu(false); }); }
        if (backdrop) { backdrop.addEventListener("click", function () { setMenu(false); }); }
        if (menu) {
            menu.querySelectorAll("a").forEach(function (link) {
                link.addEventListener("click", function () { setMenu(false); });
            });
        }
        if (productToggle && productMenu) {
            productToggle.addEventListener("click", function () {
                var open = productToggle.getAttribute("aria-expanded") !== "true";
                productToggle.setAttribute("aria-expanded", String(open));
                productMenu.classList.toggle("hidden", !open);
                var arrow = productToggle.querySelector("[data-dropdown-arrow]");
                if (arrow) { arrow.classList.toggle("rotate-180", open); }
            });
        }

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                setMenu(false);
                closeSearchPanels(root);
            }
        });
        document.addEventListener("click", function (event) {
            if (menuToggle && menuToggle.getAttribute("aria-expanded") === "true" && !root.contains(event.target)) {
                setMenu(false);
            }
        });
        window.addEventListener("resize", function () {
            if (window.innerWidth >= desktopBreakpoint) { setMenu(false); }
            if (announcementHidden && primaryHeader) {
                root.style.paddingBottom = primaryHeader.offsetHeight + "px";
            }
        });
        if (window.scrollY > 12) { setAnnouncementHidden(true); }
        window.addEventListener("scroll", function () {
            if (scrollQueued) { return; }
            scrollQueued = true;
            window.requestAnimationFrame(function () {
                var currentScrollPosition = Math.max(window.scrollY, 0);
                var scrollDifference = currentScrollPosition - lastScrollPosition;

                // Chỉ ẩn thanh logo/menu khi cuộn xuống, hiện lại ngay khi cuộn lên.
                if (currentScrollPosition <= 4) {
                    setAnnouncementHidden(false);
                    setHeaderHidden(false);
                } else if (scrollDifference < -6) {
                    setAnnouncementHidden(true);
                    setHeaderHidden(false);
                } else if (currentScrollPosition > 12 && scrollDifference > 6) {
                    setAnnouncementHidden(true);
                    setHeaderHidden(true);
                }

                lastScrollPosition = currentScrollPosition;
                scrollQueued = false;
            });
        }, { passive: true });
    }

    function closeSearchPanels(scope) {
        var searchRoot = scope || document;
        searchRoot.querySelectorAll("[data-search-panel], #searchPanel, #lunaviaSearch").forEach(function (panel) {
            panel.classList.add("hidden");
        });
        searchRoot.querySelectorAll("[data-search-toggle], .search-toggle-button, .header-search-toggle").forEach(function (button) {
            button.setAttribute("aria-expanded", "false");
        });
    }

    function initializeHeaderSearch(root) {
        var searchRoot = root || document;
        var panels = searchRoot.querySelectorAll("[data-search-panel], #searchPanel, #lunaviaSearch");
        var toggles = searchRoot.querySelectorAll("[data-search-toggle], .search-toggle-button, .header-search-toggle");
        var forms = searchRoot.querySelectorAll("[data-header-search-form], #headerSearch, #lunaviaSearchForm");

        function setSearch(open) {
            panels.forEach(function (panel) {
                panel.classList.toggle("hidden", !open);
                if (open) {
                    var input = panel.querySelector("input[type='search'], input[type='text']");
                    if (input) {
                        window.setTimeout(function () { input.focus(); }, 40);
                    }
                }
            });
            toggles.forEach(function (button) {
                button.setAttribute("aria-expanded", String(open));
                button.setAttribute("aria-label", open ? "Đóng ô tìm kiếm" : "Mở ô tìm kiếm");
            });
        }

        toggles.forEach(function (button) {
            if (button.dataset.searchReady === "true") { return; }
            button.dataset.searchReady = "true";
            button.addEventListener("click", function () {
                var firstPanel = panels[0];
                var willOpen = firstPanel ? firstPanel.classList.contains("hidden") : false;
                setSearch(willOpen);
            });
        });

        forms.forEach(function (form) {
            if (form.dataset.searchReady === "true") { return; }
            form.dataset.searchReady = "true";
            var input = form.querySelector("input[type='search'], input[type='text']");
            if (input) {
                input.addEventListener("keydown", function (event) {
                    if (event.key === "Escape") {
                        event.preventDefault();
                        setSearch(false);
                    }
                });
            }

            form.addEventListener("submit", function (event) {
                event.preventDefault();
                var keyword = input ? input.value.trim() : "";
                if (!keyword) {
                    if (window.ThreeCemBeauty && ThreeCemBeauty.showToast) {
                        ThreeCemBeauty.showToast("Vui lòng nhập từ khóa tìm kiếm.");
                    }
                    return;
                }
                window.location.href = getCatalogSearchDestination(keyword);
            });
        });
    }

    function isValidEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
    }

    function showFrontendMessage(message) {
        if (window.ThreeCemBeauty && ThreeCemBeauty.showToast) {
            ThreeCemBeauty.showToast(message);
            return;
        }
        if (window.ThreeCemPages && ThreeCemPages.showToast) {
            ThreeCemPages.showToast(message);
        }
    }

    function normalizeFooterAndContact() {
        var contact = getStoreContact();

        document.querySelectorAll("[data-store-phone]").forEach(function (element) {
            element.textContent = contact.phone;
        });
        document.querySelectorAll("[data-store-email-text]").forEach(function (element) {
            element.textContent = contact.email;
        });

    }

    function standardizeStaticFooters() {
        var contact = getStoreContact();
        document.querySelectorAll("footer[data-standard-footer]").forEach(function (footer) {
            footer.innerHTML = [
                '<div class="mx-auto grid max-w-[1320px] gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_.9fr_1.2fr] lg:gap-16 lg:px-8">',
                '<div><a class="inline-block py-2 text-center" href="index.html?popup=seen" aria-label="Trang chủ 3CÊM"><span class="block font-brand text-[33px] font-bold leading-[0.88] tracking-[-0.05em] text-lunavia-600"><span class="relative top-[2px]">3</span><span class="relative -top-px -ml-[0.04em]">CÊM</span></span><span class="mt-1 block text-[8px] font-semibold uppercase tracking-[0.5em] text-lunavia-300">Beauty</span></a><p class="mt-5 max-w-sm text-xs leading-6 text-neutral-600">3CÊM - Nơi tôn vinh vẻ đẹp tự nhiên của bạn. Chúng tôi cam kết mang đến những sản phẩm chất lượng cao, an toàn và hiệu quả cho làn da của bạn.</p><div class="mt-5 flex gap-3"><a class="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-xs text-white transition hover:bg-lunavia-500" href="' + contact.facebook + '" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a><a class="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-xs text-white transition hover:bg-lunavia-500" href="' + contact.zaloUrl + '" target="_blank" rel="noopener noreferrer" aria-label="Zalo"><span class="text-[10px] font-bold">Zalo</span></a><a class="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-xs text-white transition hover:bg-lunavia-500" href="mailto:' + contact.email + '" aria-label="Email"><i class="fa-solid fa-envelope" aria-hidden="true"></i></a></div></div>',
                '<div><h2 class="text-sm font-semibold">Chính sách</h2><ul class="mt-5 space-y-3 text-xs text-neutral-600"><li><a class="transition hover:text-lunavia-600" href="policies.html#bao-mat">Chính sách bảo mật</a></li><li><a class="transition hover:text-lunavia-600" href="policies.html#doi-tra">Chính sách đổi trả</a></li><li><a class="transition hover:text-lunavia-600" href="policies.html#van-chuyen">Chính sách vận chuyển</a></li><li><a class="transition hover:text-lunavia-600" href="policies.html#dieu-khoan">Điều khoản sử dụng</a></li><li><a class="transition hover:text-lunavia-600" href="policies.html#thanh-toan">Hướng dẫn thanh toán</a></li></ul></div>',
                '<div><h2 class="text-sm font-semibold">Đăng ký nhận tin</h2><p class="mt-5 text-xs leading-5 text-neutral-600">Nhận thông tin về sản phẩm mới và ưu đãi đặc biệt!</p><form class="mt-4 flex overflow-hidden rounded-full border border-lunavia-100 bg-[#FAFAFA]" id="newsletterForm"><label class="sr-only" for="newsletterEmail">Địa chỉ thư điện tử</label><input class="min-w-0 flex-1 bg-transparent px-5 py-3 text-xs outline-none" id="newsletterEmail" type="email" placeholder="Nhập thư điện tử của bạn" required><button class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lunavia-500 text-white transition hover:bg-lunavia-600" type="submit" aria-label="Gửi đăng ký"><i class="fa-solid fa-envelope" aria-hidden="true"></i></button></form><div class="mt-5 flex items-center gap-4"><i class="fa-solid fa-phone-volume text-xl" aria-hidden="true"></i><p class="text-sm font-semibold">' + contact.phone + '<span class="block text-[10px] font-normal text-neutral-500">Hỗ trợ 08:00-20:00</span></p></div></div>',
                '</div>',
                '<div class="border-t border-neutral-100"><div class="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 px-4 py-5 text-[10px] text-neutral-500 sm:flex-row sm:px-6 lg:px-8"><p>© 2026 3CÊM. Đã đăng ký bản quyền.</p><div class="flex items-center gap-3"><span class="rounded border px-2 py-1 font-bold text-[#1A1F71]">VISA</span><span class="rounded border px-2 py-1 font-bold text-[#EB001B]">MasterCard</span><span class="rounded border px-2 py-1 font-bold text-[#A50064]">MoMo</span><span class="rounded border px-2 py-1 font-bold text-[#0068FF]">ZaloPay</span></div></div></div>'
            ].join("");
        });
    }

    document.addEventListener("submit", function (event) {
        var form = event.target.closest("#newsletterForm, .lunavia-newsletter");
        if (!form) { return; }
        event.preventDefault();
        event.stopImmediatePropagation();

        var emailInput = form.querySelector("input[type='email']");
        var email = emailInput ? emailInput.value.trim() : "";
        if (!isValidEmail(email)) {
            showFrontendMessage("Vui lòng nhập email hợp lệ.");
            if (emailInput) { emailInput.focus(); }
            return;
        }
        showFrontendMessage("Chúng tôi sẽ gửi mail cho bạn khi có ưu đãi mới. Cảm ơn bạn đã đăng ký Hihi!");
        form.reset();
    }, true);

    function initializeAccountModal() {
        if (document.getElementById("accountModal")) { return; }

        document.body.insertAdjacentHTML("beforeend", `<div class="fixed inset-0 z-[100] hidden items-center justify-center bg-[#A94A70]/30 p-4 backdrop-blur-sm" id="accountModal" role="dialog" aria-modal="true" aria-labelledby="accountModalTitle">
            <button class="absolute inset-0 cursor-default" type="button" data-account-modal-close aria-label="Đóng cửa sổ đăng nhập"></button>
            <section class="relative z-10 max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white px-5 py-8 shadow-2xl sm:px-10 sm:py-9">
                <button class="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-2xl leading-none text-neutral-500 transition hover:bg-rose-50 hover:text-rose-600" type="button" data-account-modal-close aria-label="Đóng">×</button>
                <div class="text-center"><h2 class="font-serif text-4xl text-rose-500 sm:text-5xl" id="accountModalTitle">Xin chào bạn</h2><p class="mt-3 text-sm text-neutral-500 sm:text-base">Đăng nhập hoặc tạo tài khoản để tiếp tục</p></div>
                <div class="mt-7 grid grid-cols-2 border-b border-rose-100 bg-rose-50/50 text-sm sm:mt-8 sm:text-base" role="tablist" aria-label="Tài khoản">
                    <button class="border-b-2 border-rose-500 bg-white px-4 py-4 font-semibold text-rose-500" id="accountLoginTab" type="button" role="tab" aria-selected="true" data-account-tab="login">Đăng nhập</button>
                    <button class="border-b-2 border-transparent px-4 py-4 font-medium text-neutral-500 transition hover:text-rose-500" id="accountRegisterTab" type="button" role="tab" aria-selected="false" data-account-tab="register">Đăng ký</button>
                </div>
                <div class="pt-9 sm:px-4">
                    <section id="accountLoginPanel" role="tabpanel" aria-labelledby="accountLoginTab" data-account-panel="login"><div class="text-center"><h3 class="font-serif text-3xl text-neutral-900">Chào mừng bạn trở lại</h3><p class="mt-2 text-sm text-neutral-500">Đăng nhập để tiếp tục mua sắm tại 3CÊM</p></div><form class="mt-9 space-y-6" data-account-form><label class="block text-sm font-medium text-neutral-800">Email hoặc số điện thoại<input class="mt-3 h-14 w-full rounded-xl border border-rose-200 px-4 text-base outline-none transition placeholder:text-neutral-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100" type="text" autocomplete="username" placeholder="Nhập email hoặc số điện thoại" required></label><label class="block text-sm font-medium text-neutral-800">Mật khẩu<div class="relative mt-3"><input class="h-14 w-full rounded-xl border border-rose-200 px-4 pr-14 text-base outline-none transition placeholder:text-neutral-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100" type="password" autocomplete="current-password" placeholder="Nhập mật khẩu" required data-account-password><button class="absolute inset-y-0 right-0 w-12 text-neutral-400 hover:text-rose-500" type="button" data-password-toggle aria-label="Hiện mật khẩu">◉</button></div></label><button class="text-sm text-rose-500 hover:underline" type="button">Quên mật khẩu?</button><button class="h-14 w-full rounded-xl bg-rose-500 text-sm font-semibold text-white shadow-lg shadow-rose-200/60 transition hover:bg-rose-600" type="submit">Đăng nhập</button><p class="hidden text-center text-sm text-emerald-600" data-account-success></p></form><div class="mt-7 border-t border-rose-100 pt-6 text-center text-sm text-neutral-500">Chưa có tài khoản? <button class="font-medium text-rose-500 hover:underline" type="button" data-account-tab="register">Đăng ký ngay</button></div></section>
                    <section class="hidden" id="accountRegisterPanel" role="tabpanel" aria-labelledby="accountRegisterTab" data-account-panel="register"><div class="text-center"><h3 class="font-serif text-3xl text-neutral-900">Tạo tài khoản mới</h3><p class="mt-2 text-sm text-neutral-500">Đăng ký để nhận ưu đãi dành riêng cho bạn</p></div><form class="mt-9 space-y-5" data-account-form><label class="block text-sm font-medium text-neutral-800">Họ và tên<input class="mt-3 h-14 w-full rounded-xl border border-rose-200 px-4 text-base outline-none transition placeholder:text-neutral-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100" type="text" autocomplete="name" placeholder="Nhập họ và tên" required></label><label class="block text-sm font-medium text-neutral-800">Email hoặc số điện thoại<input class="mt-3 h-14 w-full rounded-xl border border-rose-200 px-4 text-base outline-none transition placeholder:text-neutral-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100" type="text" autocomplete="username" placeholder="Nhập email hoặc số điện thoại" required></label><label class="block text-sm font-medium text-neutral-800">Mật khẩu<div class="relative mt-3"><input class="h-14 w-full rounded-xl border border-rose-200 px-4 pr-14 text-base outline-none transition placeholder:text-neutral-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100" type="password" autocomplete="new-password" placeholder="Tạo mật khẩu" required data-account-password><button class="absolute inset-y-0 right-0 w-12 text-neutral-400 hover:text-rose-500" type="button" data-password-toggle aria-label="Hiện mật khẩu">◉</button></div></label><button class="h-14 w-full rounded-xl bg-rose-500 text-sm font-semibold text-white shadow-lg shadow-rose-200/60 transition hover:bg-rose-600" type="submit">Tạo tài khoản</button><p class="hidden text-center text-sm text-emerald-600" data-account-success></p></form><div class="mt-7 border-t border-rose-100 pt-6 text-center text-sm text-neutral-500">Đã có tài khoản? <button class="font-medium text-rose-500 hover:underline" type="button" data-account-tab="login">Đăng nhập ngay</button></div></section>
                </div>
            </section>
        </div>`);

        var modal = document.getElementById("accountModal");
        var pastelClasses = {
            "text-rose-500": "text-[#EA5E92]",
            "hover:text-rose-500": "hover:text-[#D8437B]",
            "hover:text-rose-600": "hover:text-[#D8437B]",
            "border-rose-500": "border-[#EF78A5]",
            "border-rose-200": "border-[#F6BDD2]",
            "border-rose-100": "border-[#FCE0EA]",
            "bg-rose-50/50": "bg-[#FFF3F7]",
            "hover:bg-rose-50": "hover:bg-[#FFE8F0]",
            "bg-rose-500": "bg-[#F07DA8]",
            "hover:bg-rose-600": "hover:bg-[#E75891]",
            "focus:border-rose-500": "focus:border-[#EF78A5]",
            "focus:ring-rose-100": "focus:ring-[#FBD5E3]",
            "shadow-rose-200/60": "shadow-[#F29ABC]/45"
        };
        modal.querySelectorAll("*").forEach(function (element) {
            Object.keys(pastelClasses).forEach(function (oldClass) {
                if (element.classList.contains(oldClass)) { element.classList.replace(oldClass, pastelClasses[oldClass]); }
            });
        });
        modal.querySelectorAll('input[autocomplete="username"]').forEach(function (emailInput) {
            emailInput.type = "email";
            emailInput.placeholder = "Nhập email @gmail.com";
            emailInput.pattern = "[A-Za-z0-9]+@gmail\\.com";
            emailInput.title = "Email chỉ gồm chữ hoặc số, không có khoảng trắng và phải kết thúc bằng @gmail.com.";
            function validateEmail() {
                var isValid = /^[A-Za-z0-9]+@gmail\.com$/.test(emailInput.value);
                emailInput.setCustomValidity(emailInput.value && !isValid ? "Email không hợp lệ" : "");
            }
            emailInput.addEventListener("input", validateEmail);
            emailInput.addEventListener("invalid", validateEmail);
        });
        var lastTrigger = null;
        function closeModal() {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
            document.body.classList.remove("overflow-hidden");
            if (lastTrigger && typeof lastTrigger.focus === "function") { lastTrigger.focus(); }
        }
        function showPanel(name) {
            modal.querySelectorAll("[data-account-panel]").forEach(function (panel) { panel.classList.toggle("hidden", panel.dataset.accountPanel !== name); });
            modal.querySelectorAll('[role="tab"]').forEach(function (tab) {
                var selected = tab.dataset.accountTab === name;
                tab.setAttribute("aria-selected", String(selected));
                tab.classList.toggle("border-[#EF78A5]", selected); tab.classList.toggle("bg-white", selected); tab.classList.toggle("font-semibold", selected); tab.classList.toggle("text-[#EA5E92]", selected);
                tab.classList.toggle("border-transparent", !selected); tab.classList.toggle("font-medium", !selected); tab.classList.toggle("text-neutral-500", !selected);
            });
            var input = modal.querySelector('[data-account-panel="' + name + '"] input');
            if (input) { input.focus(); }
        }
        document.addEventListener("click", function (event) {
            var trigger = event.target.closest && event.target.closest('[data-account-modal-trigger], a[href="account.html"]');
            if (trigger) { event.preventDefault(); lastTrigger = trigger; modal.classList.remove("hidden"); modal.classList.add("flex"); document.body.classList.add("overflow-hidden"); showPanel("login"); return; }
            if (event.target.closest && event.target.closest("[data-account-modal-close]")) { closeModal(); return; }
            var tab = event.target.closest && event.target.closest("[data-account-tab]");
            if (tab) { showPanel(tab.dataset.accountTab); return; }
            var passwordToggle = event.target.closest && event.target.closest("[data-password-toggle]");
            if (passwordToggle) { var password = passwordToggle.parentElement.querySelector("[data-account-password]"); if (password) { password.type = password.type === "password" ? "text" : "password"; } }
        });
        document.addEventListener("keydown", function (event) { if (event.key === "Escape" && !modal.classList.contains("hidden")) { closeModal(); } });
        modal.querySelectorAll("[data-account-form]").forEach(function (form) { form.addEventListener("submit", function (event) { event.preventDefault(); if (!form.reportValidity()) { return; } var message = form.querySelector("[data-account-success]"); if (message) { message.textContent = "Thông tin hợp lệ. Bạn đã có thể tiếp tục mua sắm."; message.classList.remove("hidden"); } }); });
    }

    initializeAccountModal();

    document.addEventListener("DOMContentLoaded", function () {
        initializeAccountModal();
        standardizeStaticFooters();
        initializeHeaderSearch(document);
        normalizeFooterAndContact();
        var state = readCartState();
        updateCartBadges(state);
        updateInternalLinks(state);
    });

    document.addEventListener("click", function (event) {
        var link = event.target.closest && event.target.closest("a[href]");
        if (!link) { return; }
        var nextHref = withCartState(link.getAttribute("href"));
        if (nextHref) { link.setAttribute("href", nextHref); }
    }, true);

    window.ThreeCemCommon = {
        categories: productCategories,
        productGroups: productGroups,
        createCategoryLinks: createCategoryLinks,
        getQueryParameter: getQueryParameter,
        parseCartItems: parseCartItems,
        serializeCartItems: serializeCartItems,
        readCartState: readCartState,
        createCartState: createCartState,
        getCartCount: getCartCount,
        withCartState: withCartState,
        updateCartBadges: updateCartBadges,
        updateInternalLinks: updateInternalLinks,
        syncCartState: syncCartState,
        clearCartState: function () { return syncCartState([]); },
        getCartUrl: getCartUrl,
        resolveCatalogSearch: resolveCatalogSearch,
        getCatalogSearchDestination: getCatalogSearchDestination,
        initializeHeader: initializeHeader,
        initializeHeaderSearch: initializeHeaderSearch,
        normalizeFooterAndContact: normalizeFooterAndContact
    };
})();
