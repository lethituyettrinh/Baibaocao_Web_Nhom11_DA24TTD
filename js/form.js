// ===============================
// 3CÊM - Validate form
// ===============================

document.addEventListener("DOMContentLoaded", function () {
    initCheckoutForm();
    initContactForm();
});

function isEmpty(value) {
    return value.trim() === "";
}

function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function showFieldError(field, message) {
    var group = field.closest(".form-group");
    var error = group ? group.querySelector(".error-message") : null;

    if (group) {
        group.classList.add("error");
    }

    if (error) {
        error.textContent = message;
    }
}

function clearFieldError(field) {
    var group = field.closest(".form-group");
    var error = group ? group.querySelector(".error-message") : null;

    if (group) {
        group.classList.remove("error");
    }

    if (error) {
        error.textContent = "";
    }
}

function requireField(field, message) {
    if (!field || isEmpty(field.value)) {
        if (field) {
            showFieldError(field, message);
        }

        return false;
    }

    clearFieldError(field);
    return true;
}

function requireEmail(field) {
    if (!requireField(field, "Vui lòng nhập email.")) {
        return false;
    }

    if (!isValidEmail(field.value)) {
        showFieldError(field, "Email không hợp lệ.");
        return false;
    }

    clearFieldError(field);
    return true;
}

function clearFormMessages(form) {
    var fields = form.querySelectorAll("input, textarea, select");

    fields.forEach(function (field) {
        clearFieldError(field);
    });
}

function initCheckoutForm() {
    var form = document.getElementById("checkoutForm");
    var success = document.getElementById("checkoutSuccess");

    if (!form || !success) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        success.textContent = "";

        var name = document.getElementById("checkoutName");
        var email = document.getElementById("checkoutEmail");
        var phone = document.getElementById("checkoutPhone");
        var address = document.getElementById("checkoutAddress");
        var payment = document.getElementById("paymentMethod");
        var isValid = true;

        isValid = requireField(name, "Vui lòng nhập họ tên.") && isValid;
        isValid = requireEmail(email) && isValid;
        isValid = requireField(phone, "Vui lòng nhập số điện thoại.") && isValid;
        isValid = requireField(address, "Vui lòng nhập địa chỉ.") && isValid;
        isValid = requireField(payment, "Vui lòng chọn phương thức thanh toán.") && isValid;

        if (isValid) {
            clearFormMessages(form);
            success.textContent = "Đặt hàng thành công.";
            ThreeCemBeauty.showToast("Đặt hàng thành công.");
            form.reset();
        }
    });
}

function initContactForm() {
    var form = document.getElementById("contactForm");
    var success = document.getElementById("contactSuccess");

    if (!form || !success) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        success.textContent = "";

        var name = document.getElementById("contactName");
        var email = document.getElementById("contactEmail");
        var phone = document.getElementById("contactPhone");
        var message = document.getElementById("contactMessage");
        var isValid = true;

        isValid = requireField(name, "Vui lòng nhập họ tên.") && isValid;
        isValid = requireEmail(email) && isValid;
        isValid = requireField(phone, "Vui lòng nhập số điện thoại.") && isValid;
        isValid = requireField(message, "Vui lòng nhập nội dung liên hệ.") && isValid;

        if (isValid) {
            clearFormMessages(form);
            success.textContent = "Gửi liên hệ thành công.";
            ThreeCemBeauty.showToast("Gửi liên hệ thành công.");
            form.reset();
        }
    });
}
