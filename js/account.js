// =====================================================================
// 3CÊM - Giao diện đăng nhập / đăng ký trên cùng một trang.
// Chỉ xử lý phía trình duyệt, không lưu trữ và không gửi dữ liệu.
// =====================================================================

(function () {
    "use strict";

    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var PHONE_PATTERN = /^\d{9,11}$/;
    var lastFocusedElement = null;

    function showToast(message) {
        if (window.ThreeCemBeauty && typeof window.ThreeCemBeauty.showToast === "function") {
            window.ThreeCemBeauty.showToast(message);
        }
    }

    function getFieldGroup(field) {
        return field ? field.closest("[data-field-group]") : null;
    }

    function getErrorElement(field) {
        var group = getFieldGroup(field);
        return group ? group.querySelector(".error-message") : null;
    }

    function getValidIcon(field) {
        var group = getFieldGroup(field);
        return group ? group.querySelector(".valid-icon") : null;
    }

    function resetFieldClasses(field) {
        if (!field || field.type === "checkbox") {
            return;
        }
        field.classList.remove("border-red-300", "border-emerald-300", "bg-red-50/30");
        field.classList.add("border-lunavia-border");
    }

    function setFieldError(field, message) {
        var errorElement = getErrorElement(field);
        var validIcon = getValidIcon(field);
        field.setAttribute("aria-invalid", "true");

        if (field.type !== "checkbox") {
            resetFieldClasses(field);
            field.classList.remove("border-lunavia-border");
            field.classList.add("border-red-300", "bg-red-50/30");
        }
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.remove("hidden");
        }
        if (validIcon) {
            validIcon.classList.add("hidden");
        }
        return false;
    }

    function setFieldValid(field) {
        var errorElement = getErrorElement(field);
        var validIcon = getValidIcon(field);
        field.setAttribute("aria-invalid", "false");

        if (field.type !== "checkbox") {
            resetFieldClasses(field);
            field.classList.remove("border-lunavia-border");
            field.classList.add("border-emerald-300");
        }
        if (errorElement) {
            errorElement.textContent = "";
            errorElement.classList.add("hidden");
        }
        if (validIcon && String(field.value || "").trim()) {
            validIcon.classList.remove("hidden");
        }
        return true;
    }

    function validateIdentifier(field) {
        var value = field.value.trim();
        if (!value) {
            return setFieldError(field, "Vui lòng nhập email hoặc số điện thoại");
        }
        if (value.indexOf("@") !== -1) {
            return EMAIL_PATTERN.test(value) ? setFieldValid(field) : setFieldError(field, "Email không đúng định dạng");
        }
        if (/^\d+$/.test(value)) {
            return PHONE_PATTERN.test(value) ? setFieldValid(field) : setFieldError(field, "Số điện thoại không hợp lệ");
        }
        return setFieldError(field, "Email không đúng định dạng");
    }

    function validatePassword(field) {
        if (!field.value) {
            return setFieldError(field, "Vui lòng nhập mật khẩu");
        }
        return field.value.length >= 6 ? setFieldValid(field) : setFieldError(field, "Mật khẩu phải có ít nhất 6 ký tự");
    }

    function validateName(field) {
        var value = field.value.trim();
        if (!value) {
            return setFieldError(field, "Vui lòng nhập họ và tên");
        }
        return value.length >= 2 ? setFieldValid(field) : setFieldError(field, "Họ và tên quá ngắn");
    }

    function validatePhone(field) {
        var value = field.value.trim();
        if (!value) {
            return setFieldError(field, "Vui lòng nhập số điện thoại");
        }
        return PHONE_PATTERN.test(value) ? setFieldValid(field) : setFieldError(field, "Số điện thoại không hợp lệ");
    }

    function validateEmail(field) {
        var value = field.value.trim();
        if (!value) {
            return setFieldError(field, "Vui lòng nhập email");
        }
        return EMAIL_PATTERN.test(value) ? setFieldValid(field) : setFieldError(field, "Email không đúng định dạng");
    }

    function validateConfirmPassword(field) {
        var password = document.getElementById("registerPassword");
        if (!field.value) {
            return setFieldError(field, "Vui lòng xác nhận mật khẩu");
        }
        return password && field.value === password.value ? setFieldValid(field) : setFieldError(field, "Mật khẩu xác nhận không khớp");
    }

    function validateTerms(field) {
        return field.checked ? setFieldValid(field) : setFieldError(field, "Bạn cần đồng ý với điều khoản sử dụng");
    }

    function getValidator(field) {
        var validators = {
            loginIdentifier: validateIdentifier,
            loginPassword: validatePassword,
            registerName: validateName,
            registerPhone: validatePhone,
            registerEmail: validateEmail,
            registerPassword: validatePassword,
            registerConfirm: validateConfirmPassword,
            registerTerms: validateTerms,
            recoveryIdentifier: validateIdentifier
        };
        return validators[field.id] || null;
    }

    function validateField(field) {
        var validator = getValidator(field);
        return validator ? validator(field) : true;
    }

    function bindFieldValidation(form) {
        form.querySelectorAll("input").forEach(function (field) {
            if (!getValidator(field)) {
                return;
            }
            field.addEventListener("blur", function () {
                field.dataset.touched = "true";
                validateField(field);
            });
            field.addEventListener(field.type === "checkbox" ? "change" : "input", function () {
                if (field.dataset.touched === "true" || field.getAttribute("aria-invalid") === "true") {
                    validateField(field);
                }
                if (field.id === "registerPassword") {
                    var confirmField = document.getElementById("registerConfirm");
                    if (confirmField && confirmField.dataset.touched === "true") {
                        validateConfirmPassword(confirmField);
                    }
                }
            });
        });
    }

    function validateForm(form) {
        var isValid = true;
        var firstInvalidField = null;
        form.querySelectorAll("input").forEach(function (field) {
            if (!getValidator(field)) {
                return;
            }
            field.dataset.touched = "true";
            var fieldIsValid = validateField(field);
            if (!fieldIsValid && !firstInvalidField) {
                firstInvalidField = field;
            }
            isValid = fieldIsValid && isValid;
        });
        if (firstInvalidField) {
            firstInvalidField.focus();
        }
        return isValid;
    }

    function updateTabAppearance(button, isActive) {
        button.setAttribute("aria-selected", String(isActive));
        button.setAttribute("tabindex", isActive ? "0" : "-1");
        button.classList.toggle("border-lunavia-500", isActive);
        button.classList.toggle("bg-lunavia-50", isActive);
        button.classList.toggle("text-lunavia-500", isActive);
        button.classList.toggle("font-semibold", isActive);
        button.classList.toggle("border-transparent", !isActive);
        button.classList.toggle("bg-neutral-50", !isActive);
        button.classList.toggle("text-lunavia-muted", !isActive);
        button.classList.toggle("font-medium", !isActive);
    }

    function activateAccountTab(tabName, moveFocus) {
        var loginPanel = document.getElementById("loginPanel");
        var registerPanel = document.getElementById("registerPanel");
        var activePanel = tabName === "register" ? registerPanel : loginPanel;
        var inactivePanel = tabName === "register" ? loginPanel : registerPanel;

        document.querySelectorAll(".account-tab").forEach(function (button) {
            updateTabAppearance(button, button.dataset.accountTab === tabName);
        });

        inactivePanel.classList.add("hidden", "opacity-0");
        inactivePanel.classList.remove("opacity-100");
        activePanel.classList.remove("hidden");
        window.requestAnimationFrame(function () {
            activePanel.classList.remove("opacity-0");
            activePanel.classList.add("opacity-100");
        });

        var memberIntro = document.getElementById("memberIntro");
        memberIntro.textContent = tabName === "register"
            ? "Đăng ký tài khoản để trải nghiệm mua sắm tiện lợi và nhận ưu đãi hấp dẫn dành riêng cho thành viên."
            : "Đăng nhập để theo dõi đơn hàng và nhận ưu đãi dành riêng cho thành viên.";

        if (moveFocus) {
            window.setTimeout(function () {
                document.getElementById(tabName === "register" ? "registerHeading" : "loginHeading").focus();
            }, 180);
        }
    }

    function initializeAccountTabs() {
        var tabsRoot = document.getElementById("accountTabs");
        var tabButtons = Array.from(tabsRoot.querySelectorAll(".account-tab"));

        tabsRoot.addEventListener("click", function (event) {
            var button = event.target.closest(".account-tab");
            if (button) {
                activateAccountTab(button.dataset.accountTab, false);
            }
        });

        tabsRoot.addEventListener("keydown", function (event) {
            var currentIndex = tabButtons.indexOf(document.activeElement);
            if (currentIndex === -1 || ["ArrowLeft", "ArrowRight", "Home", "End"].indexOf(event.key) === -1) {
                return;
            }
            event.preventDefault();
            var nextIndex = currentIndex;
            if (event.key === "ArrowRight") { nextIndex = (currentIndex + 1) % tabButtons.length; }
            if (event.key === "ArrowLeft") { nextIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length; }
            if (event.key === "Home") { nextIndex = 0; }
            if (event.key === "End") { nextIndex = tabButtons.length - 1; }
            tabButtons[nextIndex].focus();
            activateAccountTab(tabButtons[nextIndex].dataset.accountTab, false);
        });

        document.querySelectorAll(".account-switch").forEach(function (button) {
            button.addEventListener("click", function () {
                activateAccountTab(button.dataset.switchTo, true);
            });
        });
    }

    function initializePasswordToggles() {
        document.querySelectorAll(".password-toggle").forEach(function (button) {
            button.addEventListener("click", function (event) {
                event.preventDefault();
                var target = document.getElementById(button.dataset.passwordTarget);
                if (!target) {
                    return;
                }
                var shouldShow = target.type === "password";
                target.type = shouldShow ? "text" : "password";
                button.setAttribute("aria-label", shouldShow ? "Ẩn mật khẩu" : "Hiện mật khẩu");
                button.classList.toggle("bg-lunavia-50", shouldShow);
                button.classList.toggle("text-lunavia-500", shouldShow);
                target.focus({ preventScroll: true });
                var valueLength = target.value.length;
                target.setSelectionRange(valueLength, valueLength);
            });
        });
    }

    function initializeForms() {
        var loginForm = document.getElementById("loginForm");
        var registerForm = document.getElementById("registerForm");
        var recoveryForm = document.getElementById("forgotPasswordForm");

        [loginForm, registerForm, recoveryForm].forEach(bindFieldValidation);

        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (validateForm(loginForm)) {
                showToast("Yêu cầu đăng nhập đã được tiếp nhận.");
            }
        });

        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (validateForm(registerForm)) {
                showToast("Yêu cầu đăng ký đã được tiếp nhận.");
            }
        });

        recoveryForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (validateForm(recoveryForm)) {
                showToast("Yêu cầu đặt lại mật khẩu đã được tiếp nhận.");
            }
        });
    }

    function openForgotPasswordModal() {
        var modal = document.getElementById("forgotPasswordModal");
        var dialog = document.getElementById("forgotPasswordDialog");
        lastFocusedElement = document.activeElement;
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        document.body.classList.add("overflow-hidden");
        window.requestAnimationFrame(function () {
            modal.classList.remove("opacity-0");
            dialog.classList.remove("scale-95", "opacity-0");
            dialog.classList.add("scale-100", "opacity-100");
        });
        window.setTimeout(function () {
            document.getElementById("recoveryIdentifier").focus();
        }, 180);
    }

    function closeForgotPasswordModal() {
        var modal = document.getElementById("forgotPasswordModal");
        var dialog = document.getElementById("forgotPasswordDialog");
        modal.classList.add("opacity-0");
        dialog.classList.remove("scale-100", "opacity-100");
        dialog.classList.add("scale-95", "opacity-0");
        window.setTimeout(function () {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
            document.body.classList.remove("overflow-hidden");
            if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
                lastFocusedElement.focus();
            }
        }, 200);
    }

    function initializeForgotPasswordModal() {
        var modal = document.getElementById("forgotPasswordModal");
        document.getElementById("forgotPasswordButton").addEventListener("click", openForgotPasswordModal);
        document.getElementById("closeForgotPassword").addEventListener("click", closeForgotPasswordModal);
        document.getElementById("returnToLogin").addEventListener("click", closeForgotPasswordModal);
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                closeForgotPasswordModal();
            }
        });
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && !modal.classList.contains("hidden")) {
                closeForgotPasswordModal();
            }
        });
    }

    function initializeAuxiliaryActions() {
        document.querySelectorAll("[data-policy-message]").forEach(function (button) {
            button.addEventListener("click", function () {
                showToast(button.dataset.policyMessage + " đang được hoàn thiện.");
            });
        });
    }

    function initializeAccountPage() {
        initializeAccountTabs();
        initializePasswordToggles();
        initializeForms();
        initializeForgotPasswordModal();
        initializeAuxiliaryActions();
        activateAccountTab("login", false);
    }

    document.addEventListener("DOMContentLoaded", initializeAccountPage);
})();
