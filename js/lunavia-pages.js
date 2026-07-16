(function () {
    "use strict";

    var page = document.body.dataset.page || "";
    var pink = "#E83E78";
    var commonHeader = window.ThreeCemCommon;
    var storeContact = window.StoreData && window.StoreData.contact ? window.StoreData.contact : {};
    var phone = storeContact.phone || "0347848827";
    var email = storeContact.email || "lethituyettrinh100305@gmail.com";
    var facebook = storeContact.facebook || "https://www.facebook.com/share/1EUuZmuh5Y/?mibextid=wwXIfr";
    var zaloUrl = storeContact.zaloUrl || "https://zalo.me/0347848827";
    var dropdownLinkClasses = "block rounded-xl px-4 py-2.5 text-xs hover:bg-rose-50 hover:text-[#E83E78]";
    var categoryLinks = commonHeader ? commonHeader.createCategoryLinks(dropdownLinkClasses) : "";
    var navItems = [
        ["home", "Trang chủ", "index.html?popup=seen"],
        ["products", "Sản phẩm", "products.html"],
        ["collections", "Bộ sưu tập", "collections.html"],
        ["promotions", "Khuyến mãi", "promotion.html"],
        ["blog", "Blog làm đẹp", "blog.html"],
        ["about", "Về chúng tôi", "about.html"],
        ["contact", "Liên hệ", "contact.html"]
    ];

    function icon(path, classes) {
        return '<svg class="' + (classes || "h-5 w-5") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' + path + '</svg>';
    }

    function navLink(item, mobile) {
        var active = item[0] === page;
        var classes = mobile
            ? "block border-b border-rose-50 px-4 py-3 text-sm " + (active ? "font-semibold text-[#E83E78]" : "text-neutral-700")
            : "relative whitespace-nowrap py-7 text-[13px] transition hover:text-[#E83E78] " + (active ? "font-semibold text-[#E83E78]" : "text-neutral-700");
        var underline = !mobile && active ? '<span class="absolute inset-x-0 bottom-5 h-0.5 bg-[#E83E78]"></span>' : "";
        var arrow = item[0] === "products" ? '<span class="ml-1 text-[10px]">⌄</span>' : "";
        var link = '<a class="' + classes + '" href="' + item[2] + '"' + (active ? ' aria-current="page"' : "") + (item[0] === "products" ? ' aria-haspopup="true"' : '') + '>' + item[1] + arrow + underline + '</a>';
        if (item[0] === "products" && !mobile) {
            return '<div class="group relative">' + link + '<div class="invisible absolute left-1/2 top-[70px] z-50 max-h-[70vh] w-64 -translate-x-1/2 translate-y-2 overflow-y-auto rounded-2xl border border-rose-100 bg-white p-3 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"><a class="' + dropdownLinkClasses + '" href="products.html">Tất cả sản phẩm</a>' + categoryLinks + '</div></div>';
        }
        if (item[0] === "products" && mobile) {
            return '<div><div class="flex items-center"><a class="min-w-0 flex-1 ' + classes + '" href="products.html"' + (active ? ' aria-current="page"' : '') + '>Sản phẩm</a><button class="mr-2 flex h-9 w-9 items-center justify-center rounded-lg" type="button" data-mobile-product-toggle aria-label="Mở danh mục sản phẩm" aria-expanded="false"><span class="transition" data-dropdown-arrow>⌄</span></button></div><div class="ml-4 hidden border-l border-rose-100 pl-3" data-mobile-product-menu><a class="' + dropdownLinkClasses + '" href="products.html">Tất cả sản phẩm</a>' + categoryLinks + '</div></div>';
        }
        return link;
    }

    var mobileUtilityLinks = [
        '<a class="block border-b border-rose-50 px-4 py-3 text-sm ' + (page === "account" ? "font-semibold text-[#E83E78]" : "text-neutral-700") + '" href="account.html"' + (page === "account" ? ' aria-current="page"' : "") + '>Đăng nhập / Đăng ký</a>',
        '<a class="block border-b border-rose-50 px-4 py-3 text-sm ' + (page === "cart" ? "font-semibold text-[#E83E78]" : "text-neutral-700") + '" href="cart.html"' + (page === "cart" ? ' aria-current="page"' : "") + '>Giỏ hàng</a>'
    ].join("");

    var header = document.getElementById("siteHeader");
    if (header) {
        header.innerHTML = [
            '<aside class="max-h-16 overflow-hidden bg-gradient-to-r from-[#F7A5B9] via-[#F58BAA] to-[#F47C9F] text-white transition-all duration-300" data-header-announcement aria-label="Thông báo cửa hàng">',
            '  <div class="mx-auto grid max-w-[1380px] grid-cols-1 px-4 py-2 text-center text-[11px] sm:grid-cols-3 sm:px-6">',
            '    <p class="flex items-center justify-center gap-1.5">' + icon('<path d="M3 6h11v11H3zM14 10h3l3 3v4h-6z"></path><circle cx="7.5" cy="18" r="1.5"></circle><circle cx="17.5" cy="18" r="1.5"></circle>', "h-3.5 w-3.5 shrink-0") + 'Miễn phí vận chuyển cho đơn từ 499K</p><p class="hidden items-center justify-center gap-1.5 sm:flex">' + icon('<path d="m12 3-6 2.75v5.1c0 4.25 2.7 8.05 6 9.65 3.3-1.6 6-5.4 6-9.65v-5.1L12 3Z"></path><path d="m9.25 12 1.8 1.8 3.7-3.7"></path>', "h-3.5 w-3.5 shrink-0") + 'Chính hãng 100% <span aria-hidden="true">·</span> An tâm mua sắm</p><a class="hidden items-center justify-center gap-1.5 hover:underline sm:flex" href="account.html">' + icon('<path d="M4 13a8 8 0 0 1 16 0"></path><path d="M4 13v3a2 2 0 0 0 2 2h1v-5H4ZM20 13v3a2 2 0 0 1-2 2h-1v-5h3ZM17 18c0 1.65-1.35 3-3 3h-2"></path>', "h-3.5 w-3.5 shrink-0") + 'Đăng nhập/Đăng ký</a>',
            '  </div>',
            '</aside>',
            '<header class="border-b border-[#F3E5E9] bg-white" data-primary-header>',
            '  <div class="mx-auto flex min-h-[78px] max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6">',
            '    <a class="shrink-0 text-center" href="index.html?popup=seen" aria-label="3CÊM - Trang chủ"><span class="block font-brand text-[33px] font-bold leading-[0.88] tracking-[-0.05em] text-[#D93670]"><span class="relative top-[2px]">3</span><span class="relative -top-px -ml-[0.04em]">CÊM</span></span><span class="mt-1 block text-[8px] font-semibold uppercase tracking-[.5em] text-[#E8A2B8]">Beauty</span></a>',
            '    <nav class="hidden flex-1 items-center justify-center gap-5 xl:flex" aria-label="Điều hướng chính">' + navItems.map(function (item) { return navLink(item, false); }).join("") + '</nav>',
            '    <div class="flex shrink-0 items-center gap-1">',
            '      <button class="header-search-toggle flex h-10 w-10 items-center justify-center rounded-full hover:bg-rose-50 hover:text-[#E83E78]" type="button" aria-label="Tìm kiếm" aria-expanded="false" data-search-toggle>' + icon('<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.4-3.4"></path>') + '</button>',
            '      <a class="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-rose-50 hover:text-[#E83E78]" href="cart.html" aria-label="Giỏ hàng">' + icon('<path d="M6 8h12l1 12H5L6 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path>') + '<span class="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E83E78] px-1 text-[9px] text-white" id="cartCount">0</span></a>',
            '      <button class="ml-1 flex h-10 w-10 items-center justify-center rounded-lg border border-rose-100 xl:hidden" id="lunaviaMenuToggle" type="button" aria-label="Mở menu" aria-expanded="false">' + icon('<path d="M4 7h16M4 12h16M4 17h16"></path>') + '</button>',
            '    </div>',
            '  </div>',
            '  <div class="hidden border-t border-rose-100 bg-white px-4 py-3" id="lunaviaSearch" data-search-panel><form class="mx-auto flex max-w-xl overflow-hidden rounded-lg border border-rose-200" id="lunaviaSearchForm" data-header-search-form><label class="sr-only" for="lunaviaSearchInput">Tìm kiếm sản phẩm</label><input class="min-w-0 flex-1 px-4 py-3 text-sm outline-none" id="lunaviaSearchInput" type="search" placeholder="Tìm kiếm sản phẩm..."><button class="px-3 text-sm font-semibold text-[#E83E78]" type="button" data-search-clear aria-label="Xóa nội dung tìm kiếm">×</button><button class="bg-[#E83E78] px-5 text-sm font-semibold text-white" type="submit">Tìm kiếm</button></form></div>',
            '  <button class="fixed inset-0 z-40 hidden bg-neutral-950/30 xl:hidden" type="button" data-menu-backdrop aria-label="Đóng menu"></button>',
            '  <nav class="relative z-50 hidden max-h-[calc(100vh-78px)] overflow-y-auto border-t border-rose-100 bg-white px-4 pb-4 xl:hidden" id="lunaviaMobileMenu" data-mobile-menu aria-label="Điều hướng di động"><div class="flex items-center justify-between py-2"><strong class="text-sm text-[#E83E78]">Menu</strong><button class="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-xl text-[#E83E78]" type="button" data-menu-close aria-label="Đóng menu">×</button></div>' + navItems.map(function (item) { return navLink(item, true); }).join("") + mobileUtilityLinks + '</nav>',
            '</header>'
        ].join("");
        if (commonHeader) { commonHeader.initializeHeader(header); }
        if (commonHeader && commonHeader.initializeHeaderSearch) { commonHeader.initializeHeaderSearch(header); }
        var itemsParameter = new URLSearchParams(window.location.search).get("items") || "";
        if (itemsParameter) {
            var itemCount = itemsParameter.split(",").reduce(function (total, entry) {
                return total + Math.max(1, Number(entry.split(":")[1]) || 1);
            }, 0);
            var cartBadge = document.getElementById("cartCount");
            var cartLink = header.querySelector('a[aria-label="Giỏ hàng"]');
            if (cartBadge) { cartBadge.textContent = String(itemCount); }
            if (cartLink) { cartLink.href = "cart.html?items=" + encodeURIComponent(itemsParameter); }
        }
    }

    var commitments = document.getElementById("siteCommitments");
    if (commitments) {
        commitments.innerHTML = [
            '<div class="mx-auto max-w-[1380px] px-4 py-8 sm:px-6"><div class="grid overflow-hidden rounded-xl border border-[#F3E1E7] bg-[#FFF9FA] sm:grid-cols-2 lg:grid-cols-4">',
            '<div class="flex items-center gap-4 border-b border-[#F3E1E7] p-5 sm:border-r lg:border-b-0"><span class="flex h-7 w-7 shrink-0 items-center justify-center text-[#E83E78]"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-6 2.75v5.1c0 4.25 2.7 8.05 6 9.65 3.3-1.6 6-5.4 6-9.65v-5.1L12 3Z"></path><path d="m9.25 12 1.8 1.8 3.7-3.7"></path></svg></span><p class="text-sm font-semibold">Sản phẩm chính hãng<span class="mt-1 block text-[11px] font-normal text-neutral-500">Cam kết 100% chính hãng</span></p></div>',
            '<div class="flex items-center gap-4 border-b border-[#F3E1E7] p-5 lg:border-b-0 lg:border-r"><span class="flex h-7 w-7 shrink-0 items-center justify-center text-[#E83E78]"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h8l8 8-8 8-8-8V4Z"></path><circle cx="8" cy="8" r="1"></circle><path d="M12 10v5M10.5 12.5h3"></path></svg></span><p class="text-sm font-semibold">Giá cả hợp lý<span class="mt-1 block text-[11px] font-normal text-neutral-500">Giá tốt đi đôi với chất lượng</span></p></div>',
            '<div class="flex items-center gap-4 border-b border-[#F3E1E7] p-5 sm:border-b-0 sm:border-r"><span class="flex h-7 w-7 shrink-0 items-center justify-center text-[#E83E78]"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"></path><path d="M4 13v3a2 2 0 0 0 2 2h1v-5H4ZM20 13v3a2 2 0 0 1-2 2h-1v-5h3ZM17 18c0 1.65-1.35 3-3 3h-2"></path></svg></span><p class="text-sm font-semibold">Tư vấn miễn phí<span class="mt-1 block text-[11px] font-normal text-neutral-500">Đội ngũ chuyên nghiệp 24/7</span></p></div>',
            '<div class="flex items-center gap-4 p-5"><span class="flex h-7 w-7 shrink-0 items-center justify-center text-[#E83E78]"><svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h11v11H3zM14 10h3l3 3v4h-6z"></path><circle cx="7.5" cy="18" r="1.5"></circle><circle cx="17.5" cy="18" r="1.5"></circle></svg></span><p class="text-sm font-semibold">Giao hàng siêu tốc<span class="mt-1 block text-[11px] font-normal text-neutral-500">Giao nhanh toàn quốc</span></p></div>',
            '</div></div>'
        ].join("");
    }

    var footer = document.getElementById("siteFooter");
    if (footer) {
        footer.innerHTML = [
            '<footer class="border-t border-[#F3E1E7] bg-[#FFF7F9]">',
            '  <div class="mx-auto grid max-w-[1320px] gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_.9fr_1.2fr] lg:gap-16 lg:px-8">',
            '    <div><a class="inline-block py-2 text-center" href="index.html?popup=seen" aria-label="Trang chủ 3CÊM"><span class="block font-brand text-[33px] font-bold leading-[0.88] tracking-[-0.05em] text-[#D93670]"><span class="relative top-[2px]">3</span><span class="relative -top-px -ml-[0.04em]">CÊM</span></span><span class="mt-1 block text-[8px] font-semibold uppercase tracking-[0.5em] text-[#E8A2B8]">Beauty</span></a><p class="mt-5 max-w-sm text-xs leading-6 text-neutral-600">3CÊM - Nơi tôn vinh vẻ đẹp tự nhiên của bạn. Chúng tôi cam kết mang đến những sản phẩm chất lượng cao, an toàn và hiệu quả cho làn da của bạn.</p><div class="mt-5 flex gap-3"><a class="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-xs text-white transition hover:bg-[#E83E78]" href="' + facebook + '" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a><a class="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-xs text-white transition hover:bg-[#E83E78]" href="' + zaloUrl + '" target="_blank" rel="noopener noreferrer" aria-label="Zalo"><span class="text-[10px] font-bold">Zalo</span></a><a class="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-xs text-white transition hover:bg-[#E83E78]" href="mailto:' + email + '" aria-label="Email"><i class="fa-solid fa-envelope" aria-hidden="true"></i></a></div></div>',
            '    <div><h2 class="text-sm font-semibold">Chính sách</h2><ul class="mt-5 space-y-3 text-xs text-neutral-600"><li><a class="transition hover:text-[#E83E78]" href="policies.html#bao-mat">Chính sách bảo mật</a></li><li><a class="transition hover:text-[#E83E78]" href="policies.html#doi-tra">Chính sách đổi trả</a></li><li><a class="transition hover:text-[#E83E78]" href="policies.html#van-chuyen">Chính sách vận chuyển</a></li><li><a class="transition hover:text-[#E83E78]" href="policies.html#dieu-khoan">Điều khoản sử dụng</a></li><li><a class="transition hover:text-[#E83E78]" href="policies.html#thanh-toan">Hướng dẫn thanh toán</a></li></ul></div>',
            '    <div><h2 class="text-sm font-semibold">Đăng ký nhận tin</h2><p class="mt-5 text-xs leading-5 text-neutral-600">Nhận thông tin về sản phẩm mới và ưu đãi đặc biệt!</p><form class="lunavia-newsletter mt-4 flex overflow-hidden rounded-full border border-[#F3D9E2] bg-[#FAFAFA]"><label class="sr-only" for="footerEmail">Địa chỉ thư điện tử</label><input class="min-w-0 flex-1 bg-transparent px-5 py-3 text-xs outline-none" id="footerEmail" type="email" placeholder="Nhập thư điện tử của bạn" required><button class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E83E78] text-white transition hover:bg-[#D93670]" type="submit" aria-label="Gửi đăng ký"><i class="fa-solid fa-envelope" aria-hidden="true"></i></button></form><div class="mt-5 flex items-center gap-4"><i class="fa-solid fa-phone-volume text-xl" aria-hidden="true"></i><p class="text-sm font-semibold">' + phone + '<span class="block text-[10px] font-normal text-neutral-500">Hỗ trợ 24/7</span></p></div></div>',
            '  </div>',
            '  <div class="border-t border-[#F3E1E7]"><div class="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 px-4 py-5 text-[10px] text-neutral-500 sm:flex-row sm:px-6 lg:px-8"><p>© 2026 3CÊM. Đã đăng ký bản quyền.</p><div class="flex items-center gap-3"><span class="rounded border px-2 py-1 font-bold text-[#1A1F71]">VISA</span><span class="rounded border px-2 py-1 font-bold text-[#EB001B]">MasterCard</span><span class="rounded border px-2 py-1 font-bold text-[#A50064]">MoMo</span><span class="rounded border px-2 py-1 font-bold text-[#0068FF]">ZaloPay</span></div></div></div>',
            '</footer>',
            '<div class="pointer-events-none fixed bottom-6 left-1/2 z-[80] max-w-[90vw] -translate-x-1/2 translate-y-3 rounded-full bg-neutral-900 px-5 py-3 text-center text-xs text-white opacity-0 shadow-xl transition" id="lunaviaToast" role="status" aria-live="polite"></div>'
        ].join("");
    }

    if (commonHeader && commonHeader.normalizeFooterAndContact) {
        commonHeader.normalizeFooterAndContact();
    }

    function showToast(message) {
        var toast = document.getElementById("lunaviaToast");
        if (!toast) { return; }
        toast.textContent = message;
        toast.classList.remove("opacity-0", "translate-y-3");
        toast.classList.add("opacity-100", "translate-y-0");
        window.clearTimeout(showToast.timer);
        showToast.timer = window.setTimeout(function () {
            toast.classList.remove("opacity-100", "translate-y-0");
            toast.classList.add("opacity-0", "translate-y-3");
        }, 3200);
    }

    var menuToggle = document.getElementById("lunaviaMenuToggle");
    var mobileMenu = document.getElementById("lunaviaMobileMenu");
    if (menuToggle && mobileMenu && menuToggle.dataset.commonHeaderHandler !== "true") {
        menuToggle.addEventListener("click", function () {
            var open = mobileMenu.classList.contains("hidden");
            mobileMenu.classList.toggle("hidden", !open);
            menuToggle.setAttribute("aria-expanded", String(open));
        });
    }

    if (!(commonHeader && commonHeader.initializeHeaderSearch)) {
        var searchPanel = document.getElementById("lunaviaSearch");
        document.querySelectorAll(".header-search-toggle").forEach(function (button) {
            button.addEventListener("click", function () {
                var open = searchPanel && searchPanel.classList.contains("hidden");
                if (searchPanel) { searchPanel.classList.toggle("hidden", !open); }
                button.setAttribute("aria-expanded", String(open));
            });
        });
        var searchForm = document.getElementById("lunaviaSearchForm");
        if (searchForm) {
            searchForm.addEventListener("submit", function (event) {
                event.preventDefault();
                var input = document.getElementById("lunaviaSearchInput");
                var keyword = input ? input.value.trim() : "";
                if (!keyword) {
                    showToast("Vui lòng nhập từ khóa tìm kiếm.");
                    return;
                }
                window.location.href = "products.html?search=" + encodeURIComponent(keyword);
            });
        }
    }

    document.querySelectorAll(".lunavia-newsletter").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var emailInput = form.querySelector("input[type='email']");
            var value = emailInput ? emailInput.value.trim() : "";
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                showToast("Vui lòng nhập email hợp lệ.");
                if (emailInput) { emailInput.focus(); }
                return;
            }
            showToast("Chúng tôi sẽ gửi mail cho bạn khi có ưu đãi mới. Cảm ơn bạn đã đăng ký Hihi!");
            form.reset();
        });
    });
    document.querySelectorAll("[data-blog-tab]").forEach(function (button) {
        button.addEventListener("click", function () {
            document.querySelectorAll("[data-blog-tab]").forEach(function (item) {
                var selected = item === button;
                item.classList.toggle("border-[#E83E78]", selected);
                item.classList.toggle("bg-[#FFF0F5]", selected);
                item.classList.toggle("text-[#E83E78]", selected);
                item.setAttribute("aria-pressed", String(selected));
            });
            var selectedCategory = button.textContent.replace(/^[^\p{L}]+/u, "").trim().toLowerCase();
            document.querySelectorAll("#danh-muc article").forEach(function (article) {
                var categoryLabel = article.querySelector(".p-6 > p");
                var category = categoryLabel ? categoryLabel.textContent.trim().toLowerCase() : "";
                article.classList.toggle("hidden", category !== selectedCategory);
            });
        });
    });

    var blogReadLinks = Array.from(document.querySelectorAll("a")).filter(function (link) {
        return link.textContent.indexOf("Đọc tiếp") !== -1;
    });
    if (blogReadLinks.length && document.body.dataset.page !== "blog") {
        var reader = document.createElement("div");
        reader.id = "blog-reader";
        reader.className = "fixed inset-0 z-[110] hidden items-center justify-center bg-neutral-950/50 p-4";
        reader.setAttribute("role", "dialog");
        reader.setAttribute("aria-modal", "true");
        reader.setAttribute("aria-labelledby", "blogReaderTitle");
        reader.innerHTML = '<button class="absolute inset-0" type="button" data-blog-close aria-label="Đóng bài viết"></button><article class="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"><button class="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-xl text-[#E83E78]" type="button" data-blog-close aria-label="Đóng bài viết">×</button><p class="pr-12 text-xs font-bold uppercase tracking-[.16em] text-[#E83E78]" id="blogReaderCategory"></p><h2 class="mt-3 pr-12 font-serif text-3xl" id="blogReaderTitle"></h2><div class="mt-5 space-y-4 text-sm leading-7 text-neutral-600" id="blogReaderContent"></div></article>';
        document.body.appendChild(reader);
        var lastBlogTrigger = null;
        function closeBlogReader() {
            reader.classList.add("hidden");
            reader.classList.remove("flex");
            document.body.classList.remove("overflow-hidden");
            if (lastBlogTrigger) { lastBlogTrigger.focus(); }
        }
        blogReadLinks.forEach(function (link) {
            link.href = "#blog-reader";
            link.addEventListener("click", function (event) {
                event.preventDefault();
                var article = link.closest("article");
                var title = article ? article.querySelector("h3") : null;
                var category = article ? article.querySelector("p") : null;
                var summary = article ? Array.from(article.querySelectorAll("p")).find(function (paragraph) {
                    return paragraph !== category && paragraph.textContent.length > 45;
                }) : null;
                lastBlogTrigger = link;
                document.getElementById("blogReaderTitle").textContent = title ? title.textContent.trim() : "Bài viết 3CÊM Beauty";
                document.getElementById("blogReaderCategory").textContent = category ? category.textContent.trim() : "Blog làm đẹp";
                document.getElementById("blogReaderContent").innerHTML = '<p>' + (summary ? summary.textContent.trim() : "Nội dung đang được biên soạn.") + '</p><p>Hãy quan sát phản ứng của da và cơ thể, ưu tiên sản phẩm phù hợp với nhu cầu cá nhân, đọc kỹ hướng dẫn trên bao bì và thử trước trên một vùng nhỏ khi cần.</p><p>Thông tin bài viết mang tính tham khảo, không thay thế tư vấn của chuyên gia y tế hoặc da liễu.</p>';
                reader.classList.remove("hidden");
                reader.classList.add("flex");
                document.body.classList.add("overflow-hidden");
                reader.querySelector('[data-blog-close]').focus();
            });
        });
        reader.querySelectorAll("[data-blog-close]").forEach(function (button) { button.addEventListener("click", closeBlogReader); });
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && !reader.classList.contains("hidden")) { closeBlogReader(); }
        });
    }

    var contactForm = document.getElementById("contactDemoForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            var required = contactForm.querySelectorAll("[required]");
            var valid = true;
            required.forEach(function (field) {
                var empty = field.type === "checkbox" ? !field.checked : !field.value.trim();
                field.classList.toggle("border-red-400", empty);
                valid = valid && !empty;
            });
            var emailField = contactForm.querySelector('input[type="email"]');
            var phoneField = contactForm.querySelector('input[type="tel"]');
            var emailValid = emailField && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim());
            var phoneValid = phoneField && /^0\d{9}$/.test(phoneField.value.replace(/\s/g, ""));
            if (emailField) { emailField.classList.toggle("border-red-400", !emailValid); }
            if (phoneField) { phoneField.classList.toggle("border-red-400", !phoneValid); }
            valid = valid && emailValid && phoneValid;
            var result = document.getElementById("contactDemoResult");
            if (result) {
                result.textContent = valid ? "Biểu mẫu hợp lệ. Hãy chọn Facebook, Zalo hoặc Email để tự liên hệ; website không tự gửi hay lưu nội dung." : "Vui lòng kiểm tra các trường bắt buộc, email, số điện thoại và chính sách bảo mật.";
                result.className = "mt-3 text-center text-xs font-medium " + (valid ? "text-emerald-700" : "text-red-600");
            }
            var channels = document.getElementById("contactChannels");
            if (channels) { channels.classList.toggle("hidden", !valid); channels.classList.toggle("grid", valid); }
        });
    }

    var faqSection = document.getElementById("faqSection");
    if (faqSection) {
        faqSection.querySelectorAll("article").forEach(function (article) {
            var answer = article.querySelector("p");
            var heading = article.querySelector("h3");
            if (!answer || !heading) { return; }
            answer.classList.add("hidden");
            article.setAttribute("role", "button");
            article.setAttribute("tabindex", "0");
            article.setAttribute("aria-expanded", "false");
            article.classList.add("cursor-pointer");
            function toggleFaq() {
                var open = article.getAttribute("aria-expanded") !== "true";
                article.setAttribute("aria-expanded", String(open));
                answer.classList.toggle("hidden", !open);
            }
            article.addEventListener("click", toggleFaq);
            article.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggleFaq(); }
            });
        });
    }

    document.querySelectorAll("[data-copy]").forEach(function (button) {
        button.addEventListener("click", function () {
            if (!navigator.clipboard) { showToast("Trình duyệt không hỗ trợ sao chép tự động."); return; }
            navigator.clipboard.writeText(button.dataset.copy).then(function () {
                showToast("Đã sao chép: " + button.dataset.copy);
            }).catch(function () { showToast("Không thể sao chép. Vui lòng sao chép thủ công."); });
        });
    });

    var paidButton = document.getElementById("paidDemoButton");
    var paidModal = document.getElementById("paidDemoModal");
    if (paidButton && paidModal) {
        paidButton.addEventListener("click", function () {
            paidModal.classList.remove("hidden");
            paidModal.classList.add("flex");
        });
        paidModal.querySelectorAll("[data-close-modal]").forEach(function (button) {
            button.addEventListener("click", function () {
                paidModal.classList.add("hidden");
                paidModal.classList.remove("flex");
            });
        });
    }

    window.ThreeCemPages = { showToast: showToast, pink: pink };
})();
