// 3CÊM Beauty - Xác nhận đơn thủ công hoàn toàn phía trình duyệt.
(function () {
    "use strict";

    var contact = {
        facebook: "https://www.facebook.com/share/1EUuZmuh5Y/?mibextid=wwXIfr",
        zalo: "https://zalo.me/0347848827",
        email: "lethituyettrinh100305@gmail.com"
    };

    function formatMoney(value) {
        return Number(value || 0).toLocaleString("vi-VN") + "đ";
    }

    function escapeHtml(value) {
        return String(value || "").replace(/[&<>'"]/g, function (character) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", "\"": "&quot;" }[character];
        });
    }

    function getCheckoutCombo(slug) {
        var combos = window.StoreData && Array.isArray(window.StoreData.combos) ? window.StoreData.combos : [];
        return combos.find(function (combo) { return combo.slug === slug; }) || null;
    }

    function getCheckoutVariantLabel(product, priceAdjustment) {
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

    function parseItems() {
        var catalog = window.StoreData && Array.isArray(window.StoreData.products) ? window.StoreData.products : [];
        var values = new URLSearchParams(window.location.search).get("items") || "";
        var productItems = values.split(",").map(function (entry) {
            var parts = entry.split(":");
            var product = catalog.find(function (item) { return Number(item.id) === Number(parts[0]); });
            if (!product) { return null; }
            var priceAdjustment = Math.max(0, Number(parts[2]) || 0);
            return {
                product: product,
                quantity: Math.max(1, Math.min(Number(product.stock) || 1, Number(parts[1]) || 1)),
                priceAdjustment: priceAdjustment,
                price: Number(product.price) + priceAdjustment,
                variant: getCheckoutVariantLabel(product, priceAdjustment)
            };
        }).filter(Boolean);

        var comboValue = new URLSearchParams(window.location.search).get("combo") || "";
        var comboParts = comboValue.split(":");
        var combo = getCheckoutCombo(comboParts[0]);
        if (combo) {
            var comboStock = Math.max(1, Number(combo.stock) || 1);
            productItems.push({
                product: { id: "combo-" + combo.slug, name: combo.name, brand: combo.brand || "3C\u00caM Beauty", image: combo.image || "" },
                quantity: Math.min(Math.max(1, Number(comboParts[1]) || 1), comboStock),
                priceAdjustment: 0,
                price: Number(combo.price) || 0,
                variant: "G\u1ed3m 5 s\u1ea3n ph\u1ea9m - kh\u00f4ng t\u00e1ch l\u1ebb"
            });
        }
        return productItems;
    }

    function toast(message) {
        var element = document.getElementById("toastMessage");
        if (!element) { return; }
        element.textContent = message;
        element.classList.remove("opacity-0", "translate-y-4");
        element.classList.add("opacity-100", "translate-y-0");
        window.setTimeout(function () {
            element.classList.remove("opacity-100", "translate-y-0");
            element.classList.add("opacity-0", "translate-y-4");
        }, 3000);
    }

    function copyText(value, label) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(value).then(function () { toast("Đã sao chép " + label + "."); }).catch(function () {
                window.prompt("Sao chép " + label + ":", value);
            });
        } else {
            window.prompt("Sao chép " + label + ":", value);
        }
    }

    function initializeCheckout() {
        var items = parseItems();
        var orderItems = document.getElementById("checkoutOrderItems");
        var orderFrame = document.getElementById("orderCaptureFrame");
        if (!orderItems || !orderFrame) { return; }

        if (!items.length) {
            orderFrame.innerHTML = '<div class="rounded-xl border border-dashed border-rose-200 bg-[#FFF8FA] p-8 text-center"><h2 class="font-serif text-2xl">Chưa có sản phẩm để thanh toán</h2><p class="mt-3 text-sm text-neutral-500">Hãy chọn sản phẩm trước khi tạo đơn thủ công.</p><a class="mt-5 inline-flex rounded-lg bg-[#E83E78] px-5 py-3 text-sm font-semibold text-white" href="products.html">Quay lại sản phẩm</a></div>';
            return;
        }

        var subtotal = items.reduce(function (total, item) { return total + item.price * item.quantity; }, 0);
        var freeShippingFrom = window.StoreData && window.StoreData.shipping ? window.StoreData.shipping.freeShippingFrom : 499000;
        var shipping = subtotal >= freeShippingFrom ? 0 : 30000;
        var code = (new URLSearchParams(window.location.search).get("code") || "").toUpperCase();
        var discountData = window.StoreData && Array.isArray(window.StoreData.discountCodes)
            ? window.StoreData.discountCodes.find(function (item) { return item.code === code && subtotal >= item.minimumOrder; })
            : null;
        var discount = discountData && discountData.discountType === "amount" ? discountData.value : discountData && discountData.discountType === "percent" ? Math.round(subtotal * discountData.value / 100) : 0;
        if (discountData && discountData.discountType === "shipping") { shipping = 0; }
        var total = Math.max(0, subtotal + shipping - discount);

        orderItems.innerHTML = items.map(function (item) {
            var product = item.product;
            var image = product.image || "assets/images/products/placeholder-product.svg";
            return '<div class="grid grid-cols-[74px_minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-[#F1E4E8] p-3"><img class="aspect-square rounded-lg bg-[#F8ECEF] object-contain p-1" src="' + escapeHtml(image) + '" alt="' + escapeHtml(product.name) + '"><p class="text-sm leading-5"><span class="block text-[10px] uppercase text-neutral-400">' + escapeHtml(product.brand) + '</span>' + escapeHtml(product.name) + '<span class="mt-1 block text-xs text-neutral-500">' + escapeHtml(item.variant) + '</span><span class="mt-2 block text-xs">SL: ' + item.quantity + '</span></p><strong class="text-sm">' + formatMoney(item.price * item.quantity) + "</strong></div>";
        }).join("");

        var summaryRows = orderFrame.querySelectorAll("dd");
        if (summaryRows.length >= 3) {
            summaryRows[0].textContent = formatMoney(subtotal);
            summaryRows[1].textContent = shipping ? formatMoney(shipping) : "Miễn phí";
            summaryRows[2].textContent = formatMoney(total);
        }
        if (discount) {
            var summary = orderFrame.querySelector("dl");
            summary.insertAdjacentHTML("afterbegin", '<div class="flex justify-between"><dt>Giảm giá' + (code ? " (" + escapeHtml(code) + ")" : "") + '</dt><dd>- ' + formatMoney(discount) + "</dd></div>");
        }

        var recipient = document.createElement("article");
        recipient.className = "rounded-2xl border border-[#F1DCE3] p-6 shadow-[0_8px_30px_rgba(130,70,90,.05)] sm:p-8";
        recipient.innerHTML = [
            '<h2 class="font-serif text-2xl">Thông tin người nhận</h2>',
            '<form class="mt-5 grid gap-4 sm:grid-cols-2" id="recipientForm" novalidate>',
            '<label class="text-sm">Họ và tên *<input class="mt-1.5 w-full rounded-lg border border-[#F1DCE3] px-3 py-2.5 outline-none focus:border-[#E83E78]" name="name" type="text"><small class="mt-1 hidden text-rose-600" data-error="name"></small></label>',
            '<label class="text-sm">Số điện thoại *<input class="mt-1.5 w-full rounded-lg border border-[#F1DCE3] px-3 py-2.5 outline-none focus:border-[#E83E78]" name="phone" inputmode="tel" type="tel"><small class="mt-1 hidden text-rose-600" data-error="phone"></small></label>',
            '<label class="text-sm sm:col-span-2">Email (không bắt buộc)<input class="mt-1.5 w-full rounded-lg border border-[#F1DCE3] px-3 py-2.5 outline-none focus:border-[#E83E78]" name="email" type="email"><small class="mt-1 hidden text-rose-600" data-error="email"></small></label>',
            '<label class="text-sm">Tỉnh/Thành phố *<input class="mt-1.5 w-full rounded-lg border border-[#F1DCE3] px-3 py-2.5 outline-none focus:border-[#E83E78]" name="province" type="text"><small class="mt-1 hidden text-rose-600" data-error="province"></small></label>',
            '<label class="text-sm">Quận/Huyện *<input class="mt-1.5 w-full rounded-lg border border-[#F1DCE3] px-3 py-2.5 outline-none focus:border-[#E83E78]" name="district" type="text"><small class="mt-1 hidden text-rose-600" data-error="district"></small></label>',
            '<label class="text-sm">Phường/Xã *<input class="mt-1.5 w-full rounded-lg border border-[#F1DCE3] px-3 py-2.5 outline-none focus:border-[#E83E78]" name="ward" type="text"><small class="mt-1 hidden text-rose-600" data-error="ward"></small></label>',
            '<label class="text-sm">Địa chỉ cụ thể *<input class="mt-1.5 w-full rounded-lg border border-[#F1DCE3] px-3 py-2.5 outline-none focus:border-[#E83E78]" name="address" type="text"><small class="mt-1 hidden text-rose-600" data-error="address"></small></label>',
            '<label class="text-sm sm:col-span-2">Ghi chú<textarea class="mt-1.5 min-h-20 w-full rounded-lg border border-[#F1DCE3] px-3 py-2.5 outline-none focus:border-[#E83E78]" name="note"></textarea></label>',
            '<div class="mt-5 grid gap-3 sm:grid-cols-2">',
            '<label class="rounded-xl border border-dashed border-rose-200 p-3 text-xs font-semibold">Ảnh chụp đơn hàng<input class="mt-2 block w-full text-xs" data-preview-input="order" type="file" accept="image/*"><img class="mt-3 hidden max-h-32 rounded-lg object-contain" data-preview="order" alt="Xem trước ảnh đơn hàng"><button class="mt-2 hidden text-rose-600" data-remove-preview="order" type="button">Xóa ảnh</button></label>',
            '<label class="rounded-xl border border-dashed border-rose-200 p-3 text-xs font-semibold">Ảnh hóa đơn chuyển khoản<input class="mt-2 block w-full text-xs" data-preview-input="payment" type="file" accept="image/*"><img class="mt-3 hidden max-h-32 rounded-lg object-contain" data-preview="payment" alt="Xem trước ảnh hóa đơn"><button class="mt-2 hidden text-rose-600" data-remove-preview="payment" type="button">Xóa ảnh</button></label>',
            '</div>',
            '<p class="mt-4 text-xs leading-5 text-neutral-500">Ảnh chỉ xem trước tạm thời trên trình duyệt, không được tải lên hoặc lưu lại.</p>',
            '<div class="mt-5 flex flex-wrap gap-3"><button class="rounded-lg border border-[#E83E78] px-4 py-2 text-sm font-semibold text-[#E83E78]" id="copyOrderContent" type="button">Sao chép nội dung đơn hàng</button><button class="rounded-lg border border-[#E83E78] px-4 py-2 text-sm font-semibold text-[#E83E78]" id="printOrder" type="button">In/Lưu đơn hàng</button></div>',
            '</form>'
        ].join("");
        orderFrame.parentNode.insertBefore(recipient, orderFrame);

        var form = document.getElementById("recipientForm");
        var transferTitle = document.getElementById("transferContent");
        function showError(name, message) {
            var error = form.querySelector('[data-error="' + name + '"]');
            if (error) { error.textContent = message; error.classList.toggle("hidden", !message); }
        }
        function validate() {
            var values = Object.fromEntries(new FormData(form).entries());
            var valid = true;
            ["name", "phone", "province", "district", "ward", "address"].forEach(function (name) {
                var message = values[name] && String(values[name]).trim() ? "" : "Vui lòng nhập trường này.";
                showError(name, message); valid = valid && !message;
            });
            var phoneValid = /^0\d{9}$/.test(String(values.phone || "").replace(/\s/g, ""));
            if (!phoneValid) { showError("phone", "Số điện thoại cần gồm 10 chữ số và bắt đầu bằng 0."); valid = false; }
            var emailValid = !values.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
            if (!emailValid) { showError("email", "Email không đúng định dạng."); valid = false; }
            if (valid && transferTitle) { transferTitle.textContent = values.name + " + " + values.phone; }
            return valid ? values : null;
        }
        form.addEventListener("input", function () { validate(); });
        form.querySelectorAll('[data-preview-input]').forEach(function (input) {
            input.addEventListener("change", function () {
                var type = input.dataset.previewInput;
                var file = input.files && input.files[0];
                if (!file || !file.type.startsWith("image/")) { input.value = ""; toast("Vui lòng chỉ chọn tệp ảnh."); return; }
                var image = form.querySelector('[data-preview="' + type + '"]');
                var remove = form.querySelector('[data-remove-preview="' + type + '"]');
                image.src = URL.createObjectURL(file); image.classList.remove("hidden"); remove.classList.remove("hidden");
            });
        });
        form.querySelectorAll('[data-remove-preview]').forEach(function (button) {
            button.addEventListener("click", function () {
                var type = button.dataset.removePreview;
                var input = form.querySelector('[data-preview-input="' + type + '"]');
                var image = form.querySelector('[data-preview="' + type + '"]');
                if (image.src) { URL.revokeObjectURL(image.src); }
                input.value = ""; image.removeAttribute("src"); image.classList.add("hidden"); button.classList.add("hidden");
            });
        });
        document.getElementById("copyOrderContent").addEventListener("click", function () {
            var values = validate();
            if (!values) { toast("Vui lòng hoàn thiện thông tin người nhận trước."); return; }
            var content = "ĐƠN HÀNG 3CÊM BEAUTY\n" + items.map(function (item) { return "- " + item.product.name + " x" + item.quantity; }).join("\n") + "\nTổng: " + formatMoney(total) + "\nNgười nhận: " + values.name + " - " + values.phone + "\nĐịa chỉ: " + values.address + ", " + values.ward + ", " + values.district + ", " + values.province;
            copyText(content, "nội dung đơn hàng");
        });
        document.getElementById("copyTransferContent").addEventListener("click", function () {
            var values = validate();
            if (!values) { toast("Vui lòng hoàn thiện họ tên và số điện thoại trước."); return; }
            copyText(values.name + " + " + values.phone, "nội dung chuyển khoản");
        });
        document.getElementById("printOrder").addEventListener("click", function () { window.print(); });
        var paidButton = document.getElementById("paidDemoButton");
        if (paidButton) {
            paidButton.addEventListener("click", function () {
                if (window.ThreeCemCommon && window.ThreeCemCommon.clearCartState) {
                    window.ThreeCemCommon.clearCartState();
                }
            });
        }
        document.querySelectorAll('[data-copy]').forEach(function (button) { button.addEventListener("click", function () { copyText(button.dataset.copy, "thông tin thanh toán"); }); });
        document.querySelectorAll('[data-confirm-channel]').forEach(function (link) {
            var channel = link.dataset.confirmChannel;
            var destination = channel === "zalo" ? contact.zalo : channel === "email" ? "mailto:" + contact.email : contact.facebook;
            link.addEventListener("click", function (event) {
                event.preventDefault();
                var values = validate();
                if (!values) { toast("Vui lòng hoàn thiện thông tin người nhận trước."); return; }
                toast("Hãy tự gửi đủ ảnh đơn hàng và ảnh hóa đơn chuyển khoản.");
                if (destination.indexOf("mailto:") === 0) {
                    var subject = encodeURIComponent("Xác nhận đơn 3CÊM Beauty - " + values.name);
                    var body = encodeURIComponent("Họ tên: " + values.name + "\nSố điện thoại: " + values.phone + "\nTổng tiền: " + formatMoney(total) + "\nTôi sẽ tự đính kèm ảnh đơn hàng và ảnh hóa đơn chuyển khoản.");
                    window.open(destination + "?subject=" + subject + "&body=" + body, "_blank");
                } else { window.open(destination, "_blank", "noopener"); }
            });
        });
    }

    document.addEventListener("DOMContentLoaded", initializeCheckout);
})();
