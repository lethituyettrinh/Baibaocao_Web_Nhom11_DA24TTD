/* ==================== TAILWIND THEME CONFIGURATION ==================== */
/* Shared design tokens used by every page. Load this file immediately after the Tailwind CDN script. */
window.tailwind = window.tailwind || {};
window.tailwind.config = {
    theme: {
        extend: {
            colors: {
                lunavia: {
                    50: "#FFF7F9",
                    100: "#FCE8EE",
                    200: "#FBCFE8",
                    300: "#F9A8D4",
                    500: "#EC4F83",
                    600: "#D93D70",
                    ink: "#292329",
                    muted: "#777077",
                    border: "#F0DFE5",
                    gold: "#C6A15B"
                }
            },
            fontFamily: {
                sans: ["Arial", "Helvetica", "Segoe UI", "sans-serif"],
                serif: ["Times New Roman", "Times", "serif"],
                display: ["Times New Roman", "Times", "serif"],
                brand: ["Times New Roman", "Times", "serif"]
            },
            boxShadow: {
                soft: "0 16px 50px rgba(76, 43, 56, 0.10)",
                card: "0 12px 35px rgba(61, 45, 53, 0.07)"
            }
        }
    }
};
