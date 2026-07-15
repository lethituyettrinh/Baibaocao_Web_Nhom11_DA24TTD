// ===============================
// 3CÊM - Giỏ hàng frontend tạm thời.
// Chỉ nhận danh sách id:số_lượng từ URL và giữ trạng thái tạm thời trong bộ nhớ trang.
// ===============================

var temporaryCartItems = [];
var appliedDiscountCode = "";

function formatCartCurrency(value) {
    if (window.ThreeCemBeauty && window.ThreeCemBeauty.formatCurrency) {
        return window.ThreeCemBeauty.formatCurrency(value);
    }
    return Number(value || 0).toLocaleString("vi-VN") + "đ";
}

function escapeCartHtml(value) {
    return String(value || "").replace(/[&<>'"]/g, function (character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            "'": "&#39;",
            "\"": "&quot;"
        }[character];
    });
}

function getCartProducts() {
    return window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
}

function getCartCombo(slug) {
    var combos = window.StoreData && Array.isArray(window.StoreData.combos) ? window.StoreData.combos : [];
    return combos.find(function (combo) { return combo.slug === slug; }) || null;
}

function getCartVariantLabel(product, priceAdjustment) {
    if (String(product.category || "").toLocaleLowerCase("vi-VN") === "nước hoa") {
        return priceAdjustment ? "50ml" : "30ml";
    }
    var sizeMatch = String(product.name || "").match(/(\d+(?:[.,]\d+)?)\s*(ml|g|kg)\b/i);
    var baseSize = sizeMatch ? Number(String(sizeMatch[1]).replace(",", ".")) : 150;
    var sizeUnit = sizeMatch ? sizeMatch[2].toLowerCase() : "ml";
    var largerSize = baseSize < 10
        ? Math.round(baseSize * 1.5 * 10) / 10
        : Math.round((baseSize * 1.5) / 10) * 10;
    return (priceAdjustment ? largerSize : baseSize) + sizeUnit;
}

function createComboCartItem(combo, quantity) {
    var stock = Math.max(1, Number(combo.stock) || 1);
    return {
        id: "combo-" + combo.slug,
        comboSlug: combo.slug,
        isCombo: true,
        name: combo.name,
        brand: combo.brand || "3C\u00caM Beauty",
        category: "Combo \u0111\u1ed9c quy\u1ec1n",
        variant: "G\u1ed3m 5 s\u1ea3n ph\u1ea9m - kh\u00f4ng t\u00e1ch l\u1ebb",
        priceAdjustment: 0,
        price: Number(combo.price) || 0,
        oldPrice: Number(combo.oldPrice) || 0,
        image: combo.image || "",
        stock: stock,
        quantity: Math.min(Math.max(1, Number(quantity) || 1), stock)
    };
}

function readCartItemsFromUrl() {
    var serializedItems = new URLSearchParams(window.location.search).get("items") || "";
    var entriesByVariant = serializedItems.split(",").reduce(function (items, entry) {
        var parts = entry.split(":");
        var productId = Number(parts[0]);
        var quantity = Math.max(1, Math.floor(Number(parts[1]) || 1));
        var priceAdjustment = Math.max(0, Number(parts[2]) || 0);
        if (productId) {
            var key = productId + ":" + priceAdjustment;
            if (!items[key]) {
                items[key] = { productId: productId, quantity: 0, priceAdjustment: priceAdjustment };
            }
            items[key].quantity += quantity;
        }
        return items;
    }, {});

    var regularItems = Object.keys(entriesByVariant).map(function (key) {
        var entry = entriesByVariant[key];
        var product = getCartProducts().find(function (item) { return Number(item.id) === Number(entry.productId); });
        if (!product) {
            return null;
        }
        return {
            id: product.id,
            name: product.name,
            brand: product.brand,
            category: getCartVariantLabel(product, entry.priceAdjustment),
            variant: getCartVariantLabel(product, entry.priceAdjustment),
            priceAdjustment: entry.priceAdjustment,
            price: Number(product.price) + entry.priceAdjustment,
            image: product.image || "",
            stock: Math.max(1, Number(product.stock) || 1),
            quantity: Math.min(Math.max(1, entry.quantity), Math.max(1, Number(product.stock) || 1))
        };
    }).filter(Boolean);

    var comboValue = new URLSearchParams(window.location.search).get("combo") || "";
    var comboParts = comboValue.split(":");
    var combo = getCartCombo(comboParts[0]);
    var comboItems = combo ? [createComboCartItem(combo, comboParts[1])] : [];
    return regularItems.concat(comboItems);
}

function createCartUrl(items) {
    if (window.ThreeCemCommon && window.ThreeCemCommon.getCartUrl) {
        var commonCartUrl = window.ThreeCemCommon.getCartUrl(items);
        if (!appliedDiscountCode) { return commonCartUrl; }
        var commonUrl = new URL(commonCartUrl, window.location.href);
        commonUrl.searchParams.set("code", appliedDiscountCode);
        return commonUrl.pathname.slice(commonUrl.pathname.lastIndexOf("/") + 1) + commonUrl.search + commonUrl.hash;
    }
    var serializedItems = items.filter(function (item) { return !item.isCombo; }).map(function (item) {
        return Number(item.id) + ":" + Number(item.quantity) + ":" + Number(item.priceAdjustment || 0);
    }).join(",");
    var comboItem = items.find(function (item) { return item.isCombo && item.comboSlug; });
    var params = new URLSearchParams();
    if (serializedItems) { params.set("items", serializedItems); }
    if (comboItem) { params.set("combo", comboItem.comboSlug + ":" + Number(comboItem.quantity)); }
    var query = params.toString();
    return query ? "cart.html?" + query : "cart.html";
}

function updateCartLinks(items) {
    if (window.ThreeCemCommon && window.ThreeCemCommon.syncCartState) {
        window.ThreeCemCommon.syncCartState(items);
    }
    var cartHref = createCartUrl(items);
    document.querySelectorAll('a[aria-label="Giỏ hàng"], a[href="cart.html"], a[href^="cart.html?items="]').forEach(function (link) {
        link.href = cartHref;
    });
    document.querySelectorAll('a[href^="cart.html"]').forEach(function (link) {
        link.href = cartHref;
    });
}

function initializeCartPage() {
    var cartItemsElement = document.getElementById("cartItems");
    var subtotalElement = document.getElementById("cartSubtotal");
    var totalElement = document.getElementById("cartTotal");
    var shippingElement = document.getElementById("cartShipping");
    var discountElement = document.getElementById("cartDiscount");
    var freeShippingMessage = document.getElementById("freeShippingMessage");
    var discountCodeInput = document.getElementById("discountCode");
    var discountMessage = document.getElementById("discountMessage");
    var applyDiscountButton = document.getElementById("applyDiscount");
    var checkoutLink = document.getElementById("checkoutLink");

    if (!cartItemsElement || !subtotalElement || !totalElement) {
        return;
    }

    appliedDiscountCode = (new URLSearchParams(window.location.search).get("code") || "").trim().toUpperCase();
    if (discountCodeInput && appliedDiscountCode) {
        discountCodeInput.value = appliedDiscountCode;
    }

    temporaryCartItems = readCartItemsFromUrl();
    if (!temporaryCartItems.length && window.ThreeCemBeauty && Array.isArray(window.ThreeCemBeauty.temporaryCartItems)) {
        var catalog = getCartProducts();
        temporaryCartItems = window.ThreeCemBeauty.temporaryCartItems.map(function (entry) {
            var product = catalog.find(function (item) { return Number(item.id) === Number(entry.id); });
            if (!product) { return null; }
            return {
                id: product.id,
                name: product.name,
                brand: product.brand,
                category: entry.variant || product.category,
                variant: entry.variant || "",
                priceAdjustment: Math.max(0, Number(entry.priceAdjustment) || 0),
                price: Number(product.price) + Math.max(0, Number(entry.priceAdjustment) || 0),
                image: product.image || "",
                stock: Math.max(1, Number(product.stock) || 1),
                quantity: Math.min(Math.max(1, Number(entry.quantity) || 1), Math.max(1, Number(product.stock) || 1))
            };
        }).filter(Boolean);
    }

    function calculateSummary() {
        var subtotal = temporaryCartItems.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);
        var freeShippingFrom = window.StoreData && window.StoreData.shipping ? Number(window.StoreData.shipping.freeShippingFrom) : 499000;
        var shipping = subtotal && subtotal < freeShippingFrom ? 30000 : 0;
        var discountData = window.StoreData && Array.isArray(window.StoreData.discountCodes)
            ? window.StoreData.discountCodes.find(function (item) { return item.code === appliedDiscountCode; })
            : null;
        var discount = 0;
        if (discountData && subtotal >= Number(discountData.minimumOrder || 0)) {
            if (discountData.discountType === "percent") { discount = Math.round(subtotal * Number(discountData.value || 0) / 100); }
            if (discountData.discountType === "amount") { discount = Number(discountData.value || 0); }
            if (discountData.discountType === "shipping") { shipping = 0; }
        }
        return {
            subtotal: subtotal,
            shipping: shipping,
            discount: discount,
            total: Math.max(0, subtotal + shipping - discount),
            freeShippingFrom: freeShippingFrom,
            discountData: discountData
        };
    }

    function syncCartState() {
        var totalQuantity = temporaryCartItems.reduce(function (total, item) {
            return total + item.quantity;
        }, 0);
        if (window.ThreeCemBeauty) {
            window.ThreeCemBeauty.temporaryCartItems = temporaryCartItems.map(function (item) {
                return Object.assign({}, item);
            });
            if (window.ThreeCemBeauty.setCartCount) {
                window.ThreeCemBeauty.setCartCount(totalQuantity);
            }
        }
        updateCartLinks(temporaryCartItems);
        if (window.history && window.history.replaceState) {
            window.history.replaceState(null, "", createCartUrl(temporaryCartItems));
        }
        if (checkoutLink) {
            var summary = calculateSummary();
            var checkoutParams = new URLSearchParams();
            checkoutParams.set("items", temporaryCartItems.filter(function (item) { return !item.isCombo; }).map(function (item) { return item.id + ":" + item.quantity + ":" + Number(item.priceAdjustment || 0); }).join(","));
            var comboItem = temporaryCartItems.find(function (item) { return item.isCombo && item.comboSlug; });
            if (comboItem) { checkoutParams.set("combo", comboItem.comboSlug + ":" + comboItem.quantity); }
            if (appliedDiscountCode) { checkoutParams.set("code", appliedDiscountCode); }
            checkoutParams.set("subtotal", summary.subtotal);
            checkoutParams.set("shipping", summary.shipping);
            checkoutParams.set("discount", summary.discount);
            checkoutParams.set("total", summary.total);
            checkoutLink.href = temporaryCartItems.length ? "checkout.html?" + checkoutParams.toString() : "checkout.html";
            checkoutLink.setAttribute("aria-disabled", String(!temporaryCartItems.length));
            checkoutLink.tabIndex = temporaryCartItems.length ? 0 : -1;
        }
    }

    function renderCart() {
        var summary = calculateSummary();

        if (!temporaryCartItems.length) {
            cartItemsElement.innerHTML = '<div class="rounded-[30px] border border-rose-100 bg-[linear-gradient(135deg,#fffdfd,#fff4f6)] p-12 text-center shadow-[0_12px_30px_rgba(125,66,85,.06)]"><div class="mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-[26px] bg-rose-100 text-rose-400"><svg class="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path><path d="M9 14h6"></path></svg></div><h2 class="mt-5 text-2xl font-extrabold">Giỏ hàng đang trống</h2><p class="mt-2 text-sm text-neutral-500">Hãy chọn sản phẩm phù hợp rồi quay lại đây.</p><a class="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#f34f83] to-[#f76ca0] px-7 text-sm font-bold text-white shadow-[0_8px_18px_rgba(236,79,131,.22)] transition hover:-translate-y-0.5" href="products.html"><svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 12H5"></path><path d="m12 19-7-7 7-7"></path></svg>Tiếp tục mua sắm</a></div>';
        } else {
            cartItemsElement.innerHTML = temporaryCartItems.map(function (item, index) {
                var lineTotal = item.price * item.quantity;
                var imageSource = item.image || "assets/images/products/placeholder-product.svg";
                var productTitle = item.isCombo
                    ? '<p class="mt-1 block max-w-full break-words font-bold leading-5 text-neutral-950">' + escapeCartHtml(item.name) + "</p>"
                    : '<a class="mt-1 block max-w-full break-words font-bold leading-5 text-neutral-950 hover:text-rose-500" href="product-detail.html?id=' + item.id + '">' + escapeCartHtml(item.name) + "</a>";
                var comboNote = item.isCombo && item.oldPrice
                    ? '<del class="ml-2 text-xs font-normal text-neutral-400">' + formatCartCurrency(item.oldPrice) + "</del>"
                    : "";
                return [
                    '<article class="w-full max-w-full overflow-hidden rounded-[30px] border border-rose-100 bg-white p-5 shadow-[0_12px_30px_rgba(125,66,85,.07)] sm:p-6">',
                    '<div class="grid min-w-0 max-w-full grid-cols-[76px_minmax(0,1fr)] gap-4 sm:grid-cols-[92px_minmax(0,1fr)_auto] sm:items-center">',
                    '<img class="aspect-square w-full rounded-2xl bg-rose-50 object-contain p-2" src="' + escapeCartHtml(imageSource) + '" alt="' + escapeCartHtml(item.name) + '">',
                    '<div class="min-w-0 overflow-hidden"><span class="text-[10px] font-semibold uppercase tracking-wide text-rose-500">' + escapeCartHtml(item.brand) + '</span>' + productTitle + '<span class="mt-1 block text-xs text-neutral-500">' + escapeCartHtml(item.variant || item.category) + '</span><span class="mt-2 block text-sm font-semibold text-rose-500">' + formatCartCurrency(item.price) + comboNote + "</span></div>",
                    '<div class="col-span-2 flex min-w-0 flex-wrap items-center justify-between gap-3 overflow-hidden border-t border-rose-50 pt-4 sm:col-span-1 sm:block sm:border-0 sm:pt-0 sm:text-right"><div class="inline-flex items-center gap-2">',
                    '<button class="h-9 w-9 rounded-xl bg-rose-100 font-black transition hover:bg-rose-500 hover:text-white" type="button" data-cart-action="decrease" data-index="' + index + '" aria-label="Giảm số lượng ' + escapeCartHtml(item.name) + '">-</button>',
                    '<span class="min-w-8 text-center font-black">' + item.quantity + "</span>",
                    '<button class="h-9 w-9 rounded-xl bg-rose-100 font-black transition hover:bg-rose-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40" type="button" data-cart-action="increase" data-index="' + index + '" aria-label="Tăng số lượng ' + escapeCartHtml(item.name) + '" ' + (item.quantity >= item.stock ? "disabled" : "") + '>+</button>',
                    '</div><strong class="block text-base sm:mt-3">' + formatCartCurrency(lineTotal) + '</strong><button class="mt-2 text-xs font-semibold text-rose-500 underline" type="button" data-cart-action="remove" data-index="' + index + '">Xóa sản phẩm</button><span class="ml-2 text-[10px] text-neutral-400 sm:block sm:ml-0">Tồn kho: ' + item.stock + "</span></div>",
                    "</div></article>"
                ].join("");
            }).join("");
        }

        subtotalElement.textContent = formatCartCurrency(summary.subtotal);
        shippingElement.textContent = summary.subtotal ? (summary.shipping ? formatCartCurrency(summary.shipping) : "Miễn phí") : "0đ";
        discountElement.textContent = summary.discount ? "- " + formatCartCurrency(summary.discount) : "0đ";
        totalElement.textContent = formatCartCurrency(summary.total);
        var missingForFreeShipping = Math.max(0, summary.freeShippingFrom - summary.subtotal);
        freeShippingMessage.textContent = !summary.subtotal
            ? "Thêm sản phẩm để bắt đầu đơn hàng."
            : missingForFreeShipping
            ? "Mua thêm " + formatCartCurrency(missingForFreeShipping) + " để được miễn phí vận chuyển."
            : "Đơn hàng của bạn đã được miễn phí vận chuyển.";
        syncCartState();
    }

    cartItemsElement.addEventListener("click", function (event) {
        var button = event.target.closest("button[data-cart-action]");
        if (!button) {
            return;
        }
        var index = Number(button.dataset.index);
        var item = temporaryCartItems[index];
        if (!item) {
            return;
        }
        if (button.dataset.cartAction === "increase" && item.quantity < item.stock) {
            item.quantity += 1;
        }
        if (button.dataset.cartAction === "decrease") {
            item.quantity = Math.max(1, item.quantity - 1);
        }
        if (button.dataset.cartAction === "remove") { temporaryCartItems.splice(index, 1); }
        renderCart();
    });

    applyDiscountButton.addEventListener("click", function () {
        var code = discountCodeInput.value.trim().toUpperCase();
        var summaryBeforeCode = calculateSummary();
        var discountData = window.StoreData && Array.isArray(window.StoreData.discountCodes)
            ? window.StoreData.discountCodes.find(function (item) { return item.code === code; })
            : null;
        if (!code || !discountData) {
            appliedDiscountCode = "";
            discountMessage.textContent = "Mã giảm giá không hợp lệ.";
            discountMessage.className = "mt-2 min-h-5 text-xs text-red-600";
        } else if (summaryBeforeCode.subtotal < Number(discountData.minimumOrder || 0)) {
            appliedDiscountCode = "";
            discountMessage.textContent = "Đơn hàng chưa đạt giá trị tối thiểu " + formatCartCurrency(discountData.minimumOrder) + ".";
            discountMessage.className = "mt-2 min-h-5 text-xs text-red-600";
        } else {
            appliedDiscountCode = code;
            discountMessage.textContent = "Đã áp dụng mã " + code + ".";
            discountMessage.className = "mt-2 min-h-5 text-xs text-emerald-700";
        }
        renderCart();
    });

    checkoutLink.addEventListener("click", function (event) {
        if (!temporaryCartItems.length) { event.preventDefault(); }
    });

    renderCart();
}

document.addEventListener("DOMContentLoaded", initializeCartPage);
