// =====================================================================
// 3CÊM - Danh sách sản phẩm dùng dữ liệu trực tiếp từ product-data.js.
// Không dùng API hay bất kỳ cơ chế lưu trữ nào trên trình duyệt.
// =====================================================================

var productCatalogSeed = window.StoreData && Array.isArray(window.StoreData.products)
    ? window.StoreData.products
    : [];
var sampleProducts = productCatalogSeed.map(function (product) {
    return Object.assign({}, product);
});
var productsPerPage = 20;
var catalogCategories = window.StoreData && Array.isArray(window.StoreData.categories)
    ? window.StoreData.categories
    : [];
var catalogState = {
    search: "",
    category: "all",
    group: "all",
    brand: "",
    priceRange: "",
    skinType: "",
    benefit: "",
    sort: "all",
    currentPage: 1,
    invalidSearch: ""
};

var categoryQueryMap = catalogCategories.reduce(function (map, category) {
    map[category.slug] = category.value || category.label;
    return map;
}, {});
var categorySlugByLabel = catalogCategories.reduce(function (map, category) {
    map[category.value || category.label] = category.slug;
    return map;
}, {});

// Nhóm sản phẩm lớn dùng chung với menu điều hướng và danh mục bên trái.
var productGroupDefinitions = (window.StoreData && Array.isArray(window.StoreData.productGroups)
    ? window.StoreData.productGroups
    : [
        { slug: "cham-soc-da", label: "Chăm sóc da", categories: ["sua-rua-mat", "tay-trang", "tay-te-bao-chet-da-mat", "dac-tri-mun-nam", "duong-am", "duong-mat-va-moi", "mat-na", "kem-chong-nang"] },
        { slug: "cham-soc-toc", label: "Chăm sóc tóc", categories: ["dau-goi", "duong-toc"] },
        { slug: "cham-soc-co-the", label: "Chăm sóc cơ thể", categories: ["sua-tam", "duong-the", "tay-long"] }
    ]).reduce(function (map, group) {
    map[group.slug] = group;
    return map;
}, {});
var productGroupCategoryMap = Object.keys(productGroupDefinitions).reduce(function (map, groupSlug) {
    map[groupSlug] = productGroupDefinitions[groupSlug].categories
        .map(function (categorySlug) { return categoryQueryMap[categorySlug]; })
        .filter(Boolean);
    return map;
}, {});

// Công dụng hiển thị là nhóm dễ đọc, còn dữ liệu category gốc vẫn giữ nguyên trong product-data.js.
var benefitByCategorySlug = {
    "sua-rua-mat": "Làm sạch",
    "tay-trang": "Làm sạch",
    "tay-te-bao-chet-da-mat": "Làm sạch",
    "dac-tri-mun-nam": "Đặc trị",
    "duong-am": "Dưỡng ẩm",
    "duong-mat-va-moi": "Dưỡng ẩm",
    "mat-na": "Nuôi dưỡng",
    "kem-chong-nang": "Bảo vệ da",
    "dau-goi": "Chăm sóc tóc",
    "duong-toc": "Chăm sóc tóc",
    "sua-tam": "Chăm sóc cơ thể",
    "duong-the": "Chăm sóc cơ thể",
    "tay-long": "Chăm sóc cơ thể",
    "son-moi": "Trang điểm",
    "trang-diem": "Trang điểm",
    "nuoc-hoa": "Hương thơm",
    "dung-cu-lam-dep": "Dụng cụ làm đẹp"
};

function formatSearchText(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/đ/g, "d")
        .trim();
}

function escapeHtml(value) {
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

function formatCurrency(value) {
    if (window.ThreeCemBeauty && window.ThreeCemBeauty.formatCurrency) {
        return window.ThreeCemBeauty.formatCurrency(value);
    }
    return Number(value || 0).toLocaleString("vi-VN") + "đ";
}

function getProductBenefit(product) {
    var categorySlug = categorySlugByLabel[product.category];
    return benefitByCategorySlug[categorySlug] || product.benefits || "Chăm sóc hằng ngày";
}

function findCatalogBrand(query) {
    var normalizedQuery = formatSearchText(query);
    if (!normalizedQuery) {
        return "";
    }
    var matchingProduct = sampleProducts.find(function (product) {
        return formatSearchText(product.brand) === normalizedQuery;
    });
    // Giữ nguyên thương hiệu không tồn tại để trả về kết quả trống thay vì tất cả sản phẩm.
    return matchingProduct ? matchingProduct.brand : String(query).trim();
}

function createRating(rating) {
    var roundedRating = Math.round(Number(rating) || 0);
    var stars = "";
    for (var index = 1; index <= 5; index += 1) {
        stars += index <= roundedRating ? "★" : "☆";
    }
    return stars;
}

function getCatalogCategoryIcon(iconName) {
    var icons = {
        all: '<rect x="4" y="4" width="6" height="6" rx="1"></rect><rect x="14" y="4" width="6" height="6" rx="1"></rect><rect x="4" y="14" width="6" height="6" rx="1"></rect><rect x="14" y="14" width="6" height="6" rx="1"></rect>',
        "cham-soc-da": '<path d="m12 3-1.6 5.4L5 10l5.4 1.6L12 17l1.6-5.4L19 10l-5.4-1.6L12 3Z"></path><path d="m5.5 15-.7 2.3L2.5 18l2.3.7.7 2.3.7-2.3 2.3-.7-2.3-.7L5.5 15Z"></path>',
        "cham-soc-toc": '<path d="M5 8c1.8-2.6 4-4 6.8-4 3.4 0 6.2 2.7 6.2 6.1 0 3-1.8 5.1-4.4 6.8"></path><path d="M4.5 13c0 3.3 1.2 5.8 3.7 7.5"></path><path d="M9 7.5c1-1.1 2.1-1.7 3.6-1.7 2.1 0 3.8 1.6 3.8 3.7 0 1.6-.7 2.9-2 4"></path>',
        "cham-soc-co-the": '<path d="M9 4h6v3l2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-2V4Z"></path><path d="M10 4V2h4v2M10 14h4"></path><path d="M18.5 5.5c1 1.5 1 2.5 0 3.5-1-1-1-2 0-3.5Z"></path>',
        "sua-rua-mat": '<path d="M9 5h6v3l2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l2-2V5Z"></path><path d="M10 5V3h4v2M10 14h4"></path><circle cx="18.5" cy="7" r="1"></circle><circle cx="20" cy="10" r=".7"></circle>',
        "tay-trang": '<path d="M8 6h8v13a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V6Z"></path><path d="M10 6V4h4v2M10.5 13.5h3"></path><path d="M18.5 5.5c1 1.5 1 2.5 0 3.5-1-1-1-2 0-3.5Z"></path>',
        "tay-te-bao-chet-da-mat": '<path d="M8 4h8v4l2 2v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9l2-2V4Z"></path><path d="M9 4V2h6v2"></path><circle cx="10" cy="14" r=".8"></circle><circle cx="14" cy="13" r=".8"></circle><circle cx="13" cy="17" r=".8"></circle>',
        "dac-tri-mun-nam": '<circle cx="12" cy="12" r="7"></circle><circle cx="12" cy="12" r="2.2"></circle><path d="M12 3V1.8M21 12h1.2M12 22.2V21M3 12H1.8"></path>',
        "duong-am": '<path d="M12 3.5C8.7 7.6 7 10.3 7 13a5 5 0 0 0 10 0c0-2.7-1.7-5.4-5-9.5Z"></path><path d="M9.5 14c.3 1.2 1.1 2 2.3 2.4"></path>',
        "duong-mat-va-moi": '<path d="M3.5 12s3-4.5 8.5-4.5 8.5 4.5 8.5 4.5-3 4.5-8.5 4.5S3.5 12 3.5 12Z"></path><circle cx="12" cy="12" r="2"></circle><path d="m18.5 4-.6 2-.6-2-2-.6 2-.6.6-2 .6 2 2 .6-2 .6Z"></path>',
        "mat-na": '<path d="M6 5.5C7.8 4.5 9.8 4 12 4s4.2.5 6 1.5v6.7c0 4.2-2.3 7.6-6 9.8-3.7-2.2-6-5.6-6-9.8V5.5Z"></path><path d="M9 11h.1M14.9 11h.1M10 15c1.2.7 2.8.7 4 0"></path>',
        "kem-chong-nang": '<circle cx="12" cy="12" r="3.5"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path>',
        "dau-goi": '<path d="M9 4h6v4l2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l2-2V4Z"></path><path d="M10 4V2h4v2M10 14h4"></path><path d="M18.5 5c1.5 1.5 1.5 3 0 4.5"></path>',
        "duong-toc": '<path d="M8 5h8v3l2 2v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9l2-2V5Z"></path><path d="M10 5V3h4v2M9.5 14c1.4 1.2 3.6 1.2 5 0"></path><path d="M18 7c1 1 1 2 0 3"></path>',
        "sua-tam": '<path d="M9 3h6v4l2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-2V3Z"></path><path d="M10 3V1.8h4V3M10 14h4"></path><path d="M18.5 10.5c1 1.5 1 2.5 0 3.5-1-1-1-2 0-3.5Z"></path>',
        "duong-the": '<path d="M9 5h6v4l2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8l2-2V5Z"></path><path d="M10 5V3h4v2M10 14h4"></path><path d="M18.5 5.5c1 1.5 1 2.5 0 3.5-1-1-1-2 0-3.5Z"></path>',
        "tay-long": '<path d="M7 4h10v4H7z"></path><path d="M12 8v12"></path><path d="M9 20h6"></path><path d="M5 5v2M19 5v2"></path>',
        "son-moi": '<path d="M9 4h6v8H9z"></path><path d="M10 4V2h4v2M8 12h8v8H8z"></path><path d="M10.5 15h3"></path>',
        "trang-diem": '<rect x="4" y="7" width="16" height="12" rx="2"></rect><path d="M8 7V5h8v2M8 13h.1M12 13h.1M16 13h.1"></path><circle cx="8" cy="16" r="1"></circle><circle cx="12" cy="16" r="1"></circle><circle cx="16" cy="16" r="1"></circle>',
        "nuoc-hoa": '<path d="M8 8h8v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8Z"></path><path d="M10 8V5h4v3M11 5V3h4"></path><path d="M17.5 6.5c1 1 1.5 2.2 1.5 3.5"></path>',
        "dung-cu-lam-dep": '<path d="m5 21 8.2-8.2"></path><path d="m12 6 3-3 6 6-3 3-6-6Z"></path><path d="m13.2 12.8 4.8-4.8"></path><path d="m3 21 3-3"></path>'
    };
    var paths = icons[iconName] || icons.all;
    return '<svg class="h-[17px] w-[17px] transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + "</svg>";
}

function createProductCard(product) {
    var productId = Number(product.id);
    var imageSource = product.image || "assets/images/products/placeholder-product.svg";
    var oldPriceMarkup = product.oldPrice && Number(product.oldPrice) > Number(product.price)
        ? '<del class="text-[10px] text-neutral-400">' + formatCurrency(product.oldPrice) + "</del>"
        : "";
    var discountMarkup = product.discount
        ? '<span class="rounded-full bg-[#EC4F83] px-2 py-1 text-[10px] font-bold text-white">-' + escapeHtml(product.discount) + "%</span>"
        : "";
    var statusMarkup = product.badge
        ? '<span class="whitespace-nowrap rounded-full bg-[#17131A] px-2 py-1 text-[10px] font-semibold text-white">' + escapeHtml(product.badge) + "</span>"
        : "";
    return [
        '<article class="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#F0DFE5] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-md" id="product-card-' + productId + '" data-product-id="' + productId + "\">",
        '<div class="relative overflow-hidden bg-[#FFFCFD]">',
        '<div class="absolute left-2 top-2 z-20 flex flex-col items-start gap-1">' + discountMarkup + statusMarkup + "</div>",
        '<a class="relative block aspect-square overflow-hidden" data-image-slot="catalog-product-' + productId + '" data-product-detail-link data-product-id="' + productId + '" href="product-detail.html?id=' + productId + '" aria-label="Xem chi tiết ' + escapeHtml(product.name) + '">',
        '<img class="h-full w-full object-cover transition duration-300 group-hover:scale-105" src="' + escapeHtml(imageSource) + '" alt="' + escapeHtml(product.name) + '">',
        "</a>",
        '<div class="flex min-w-0 flex-1 flex-col p-3 sm:p-4">',
        '<p class="truncate text-[10px] font-medium uppercase tracking-wide text-[#A48992]" title="' + escapeHtml(product.brand) + '">' + escapeHtml(product.brand) + "</p>",
        '<h3 class="mt-1 min-h-[40px] break-words text-xs font-semibold leading-5 text-[#292329] sm:text-sm"><a class="transition hover:text-[#EC4F83]" data-product-detail-link data-product-id="' + productId + '" href="product-detail.html?id=' + productId + '">' + escapeHtml(product.name) + "</a></h3>",
        '<div class="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1"><strong class="text-sm text-[#EC4F83] sm:text-base">' + formatCurrency(product.price) + "</strong>" + oldPriceMarkup + "</div>",
        '<div class="mt-2 flex flex-wrap items-center gap-x-1 gap-y-1"><span class="text-[10px] tracking-wide text-amber-400" aria-label="Đánh giá ' + escapeHtml(product.rating) + ' sao">' + createRating(product.rating) + '</span><span class="text-[9px] text-neutral-400">(' + escapeHtml(product.reviewCount) + ')</span><span class="ml-auto text-[9px] text-neutral-400">Đã bán ' + escapeHtml(product.sold) + "</span></div>",
        '<div class="mt-auto grid grid-cols-2 gap-2 pt-3">',
        '<button class="catalog-add-to-cart inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-[#EC4F83] px-2 text-[10px] font-semibold text-white transition hover:bg-[#D93D70]" type="button" data-product-id="' + productId + '" aria-label="Thêm ' + escapeHtml(product.name) + ' vào giỏ hàng"><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h2l2 10h9l2-7H7"></path><circle cx="10" cy="19" r="1"></circle><circle cx="17" cy="19" r="1"></circle></svg><span>Thêm giỏ</span></button>',
        '<button class="catalog-buy-now inline-flex h-9 items-center justify-center rounded-lg border border-[#EC4F83] bg-white px-2 text-[10px] font-semibold text-[#EC4F83] transition hover:bg-rose-50" type="button" data-product-id="' + productId + '">Mua ngay</button>',
        "</div>",
        "</div>",
        "</article>"
    ].join("");
}

function initializeProductsPage() {
    var productsList = document.getElementById("productsList");
    if (!productsList) {
        return;
    }

    var categoryList = document.getElementById("categoryList");
    var searchForm = document.getElementById("catalogSearchForm");
    var searchInput = document.getElementById("catalogSearchInput");
    var sortProducts = document.getElementById("sortProducts");
    var catalogTitle = document.getElementById("catalogTitle");
    var pagination = document.getElementById("pagination");
    var filterSidebar = document.getElementById("filterSidebar");
    var filterBackdrop = document.getElementById("filterBackdrop");
    var filterToggle = document.getElementById("filterToggle");
    var filterClose = document.getElementById("filterClose");
    var brandFilter = document.getElementById("brandFilter");
    var priceFilter = document.getElementById("priceFilter");
    var skinTypeFilter = document.getElementById("skinTypeFilter");
    var benefitFilter = document.getElementById("benefitFilter");
    var clearFilters = document.getElementById("clearFilters");
    var readQuery = window.ThreeCemCommon && window.ThreeCemCommon.getQueryParameter;

    function getQueryParameter(name) {
        return readQuery ? readQuery(name) : new URLSearchParams(window.location.search).get(name);
    }

    function uniqueSorted(values) {
        return values.filter(function (value, index, list) {
            return list.indexOf(value) === index;
        }).sort(function (first, second) {
            return first.localeCompare(second, "vi");
        });
    }

    function addOptions(select, values, selectedValue) {
        if (!select) {
            return;
        }
        var initialOption = select.options[0] ? select.options[0].outerHTML : '<option value="">Tất cả</option>';
        select.innerHTML = initialOption + values.map(function (value) {
            return '<option value="' + escapeHtml(value) + '">' + escapeHtml(value) + "</option>";
        }).join("");
        select.value = selectedValue || "";
    }

    function productById(productId) {
        return sampleProducts.find(function (product) { return Number(product.id) === Number(productId); });
    }

    function getTemporaryCartItems() {
        if (!window.ThreeCemBeauty) {
            return [];
        }
        if (!Array.isArray(window.ThreeCemBeauty.temporaryCartItems)) {
            window.ThreeCemBeauty.temporaryCartItems = [];
        }
        return window.ThreeCemBeauty.temporaryCartItems;
    }

    function getCartHref() {
        var cartItems = getTemporaryCartItems();
        if (window.ThreeCemCommon && window.ThreeCemCommon.getCartUrl) {
            return window.ThreeCemCommon.getCartUrl(cartItems);
        }
        var serializedItems = cartItems
            .filter(function (item) { return item && Number(item.id) && Number(item.quantity) > 0; })
            .map(function (item) { return Number(item.id) + ":" + Number(item.quantity); })
            .join(",");
        return serializedItems ? "cart.html?items=" + encodeURIComponent(serializedItems) : "cart.html";
    }

    function updateCartLinks() {
        var cartHref = getCartHref();
        document.querySelectorAll('a[aria-label="Giỏ hàng"], a[href="cart.html"], a[href^="cart.html?items="]').forEach(function (link) {
            link.href = cartHref;
        });
    }

    function showToast(message) {
        if (window.ThreeCemBeauty && window.ThreeCemBeauty.showToast) {
            window.ThreeCemBeauty.showToast(message);
        }
    }

    function addToTemporaryCart(product) {
        if (!product) {
            return;
        }
        if (window.ThreeCemBeauty && window.ThreeCemBeauty.addTemporaryCartItem) {
            window.ThreeCemBeauty.addTemporaryCartItem(product);
        } else {
            var cartItems = getTemporaryCartItems();
            var existingItem = cartItems.find(function (item) { return Number(item.id) === Number(product.id); });
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cartItems.push({ id: product.id, quantity: 1 });
            }
        }
        updateCartLinks();
        showToast("Đã thêm " + product.name + " vào giỏ hàng.");
    }

    function getCurrentCategoryLabel() {
        var selectedGroup = productGroupDefinitions[catalogState.group];
        if (catalogState.category !== "all") {
            return catalogState.category;
        }
        return selectedGroup ? selectedGroup.label : "Tất cả sản phẩm";
    }

    function matchesPriceRange(product) {
        var price = Number(product.price) || 0;
        if (catalogState.priceRange === "under-200000") { return price < 200000; }
        if (catalogState.priceRange === "200000-400000") { return price >= 200000 && price <= 400000; }
        if (catalogState.priceRange === "400000-600000") { return price > 400000 && price <= 600000; }
        if (catalogState.priceRange === "over-600000") { return price > 600000; }
        return true;
    }

    function getFilteredProducts() {
        if (catalogState.invalidSearch) {
            return [];
        }
        var keyword = formatSearchText(catalogState.search);
        var groupCategories = productGroupCategoryMap[catalogState.group] || [];
        var badgeBySelection = {
            "newest": "Mới",
            "best-selling": "Bán chạy"
        };
        var selectedBadge = badgeBySelection[catalogState.sort] || "";
        var filteredProducts = sampleProducts.filter(function (product) {
            var searchableText = formatSearchText([product.name, product.brand, product.category, product.subcategory, product.benefits, getProductBenefit(product)].join(" "));
            var matchesSearch = !keyword || searchableText.indexOf(keyword) !== -1;
            var matchesCategory = catalogState.category === "all" || product.category === catalogState.category;
            var matchesGroup = catalogState.group === "all" || groupCategories.indexOf(product.category) !== -1;
            var matchesBrand = !catalogState.brand || formatSearchText(product.brand) === formatSearchText(catalogState.brand);
            var matchesSkinType = !catalogState.skinType || product.skinType === catalogState.skinType;
            var matchesBenefit = !catalogState.benefit || getProductBenefit(product) === catalogState.benefit;
            var matchesBadge = !selectedBadge || product.badge === selectedBadge;
            var matchesPromotion = catalogState.sort !== "promotion" || Number(product.discount) > 0;
            return matchesSearch && matchesCategory && matchesGroup && matchesBrand && matchesPriceRange(product) && matchesSkinType && matchesBenefit && matchesBadge && matchesPromotion;
        });

        filteredProducts.sort(function (first, second) {
            if (catalogState.sort === "best-selling") { return Number(second.sold) - Number(first.sold); }
            if (catalogState.sort === "promotion") { return Number(second.discount) - Number(first.discount) || Number(second.sold) - Number(first.sold); }
            if (catalogState.sort === "price-asc") { return Number(first.price) - Number(second.price); }
            if (catalogState.sort === "price-desc") { return Number(second.price) - Number(first.price); }
            if (catalogState.sort === "rating") { return Number(second.rating) - Number(first.rating) || Number(second.reviewCount) - Number(first.reviewCount); }
            if (catalogState.sort === "newest") { return new Date(second.createdAt || 0) - new Date(first.createdAt || 0) || Number(first.id) - Number(second.id); }
            return Number(first.id) - Number(second.id);
        });

        return filteredProducts;
    }

    function renderCategoryList() {
        var menuItems = [{ value: "all", label: "Tất cả sản phẩm", group: "" }]
            .concat(Object.keys(productGroupDefinitions).map(function (groupSlug) {
                return { value: "all", label: productGroupDefinitions[groupSlug].label, group: groupSlug };
            }))
            .concat(catalogCategories.map(function (category) {
                return { value: category.value || category.label, label: category.label, group: "" };
            }));

        categoryList.innerHTML = menuItems.map(function (category) {
            var isActive = category.group
                ? catalogState.group === category.group && catalogState.category === "all"
                : catalogState.group === "all" && catalogState.category === category.value;
            var activeClasses = isActive
                ? " border-[#F5B5C9] bg-[#FFF5F8] text-[#D94A78]"
                : " border-transparent text-[#5E575E] hover:border-[#F6D6E0] hover:bg-[#FFF9FB] hover:text-[#D94A78]";
            var matchingCategory = catalogCategories.find(function (catalogCategory) {
                return (catalogCategory.value || catalogCategory.label) === category.value;
            });
            var iconName = category.group || (category.value === "all" ? "all" : matchingCategory && matchingCategory.slug);
            var iconClasses = isActive
                ? " bg-[#EC4F83] text-white"
                : " border border-[#F3D9E1] bg-white text-[#C45D80] group-hover:border-[#F0B6C9] group-hover:text-[#D94A78]";
            var matchingProducts = category.group
                ? sampleProducts.filter(function (product) {
                    return (productGroupCategoryMap[category.group] || []).indexOf(product.category) !== -1;
                })
                : category.value === "all"
                    ? sampleProducts
                    : sampleProducts.filter(function (product) { return product.category === category.value; });
            var countClasses = isActive
                ? " bg-white text-[#D94A78]"
                : " bg-[#FAF4F6] text-[#A58C95] group-hover:bg-white";
            var groupAttribute = category.group ? ' data-group="' + escapeHtml(category.group) + '"' : "";
            return '<button class="catalog-category-button group flex w-full items-center gap-2.5 rounded-xl border px-2.5 py-1.5 text-left text-xs font-medium transition duration-200' + activeClasses + '" type="button" data-category="' + escapeHtml(category.value) + '"' + groupAttribute + ' aria-pressed="' + (isActive ? "true" : "false") + '"><span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors' + iconClasses + '">' + getCatalogCategoryIcon(iconName) + '</span><span class="min-w-0 flex-1 leading-4">' + escapeHtml(category.label) + '</span><span class="min-w-5 rounded-md px-1.5 py-0.5 text-center text-[10px] font-semibold tabular-nums transition-colors' + countClasses + '">' + matchingProducts.length + "</span></button>";
        }).join("");
    }

    function renderPagination(totalPages) {
        if (totalPages <= 1) {
            pagination.innerHTML = "";
            return;
        }
        var markup = '<button class="pagination-button rounded-lg border border-[#F0DFE5] px-3 py-2 text-xs transition hover:border-[#EC4F83] hover:text-[#EC4F83] disabled:cursor-not-allowed disabled:opacity-40" type="button" data-page="' + (catalogState.currentPage - 1) + '" ' + (catalogState.currentPage === 1 ? "disabled" : "") + ">‹ Trước</button>";
        for (var page = 1; page <= totalPages; page += 1) {
            var activeClasses = page === catalogState.currentPage
                ? " border-[#EC4F83] bg-[#EC4F83] text-white"
                : " border-[#F0DFE5] bg-white text-[#5E575E] hover:border-[#EC4F83] hover:text-[#EC4F83]";
            markup += '<button class="pagination-button h-9 min-w-9 rounded-lg border px-3 text-xs font-medium transition' + activeClasses + '" type="button" data-page="' + page + '" aria-label="Trang ' + page + '" ' + (page === catalogState.currentPage ? 'aria-current="page"' : "") + ">" + page + "</button>";
        }
        markup += '<button class="pagination-button rounded-lg border border-[#F0DFE5] px-3 py-2 text-xs transition hover:border-[#EC4F83] hover:text-[#EC4F83] disabled:cursor-not-allowed disabled:opacity-40" type="button" data-page="' + (catalogState.currentPage + 1) + '" ' + (catalogState.currentPage === totalPages ? "disabled" : "") + ">Sau ›</button>";
        pagination.innerHTML = markup;
    }

    function renderProducts() {
        var filteredProducts = getFilteredProducts();
        var categoryLabel = getCurrentCategoryLabel();
        var totalPages = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage));
        catalogState.currentPage = Math.min(catalogState.currentPage, totalPages);
        var startIndex = (catalogState.currentPage - 1) * productsPerPage;
        var paginatedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);
        var hasAdditionalFilters = Boolean(catalogState.brand || catalogState.priceRange || catalogState.skinType || catalogState.benefit || catalogState.search || catalogState.invalidSearch || catalogState.sort !== "all");

        catalogTitle.textContent = categoryLabel;

        if (!paginatedProducts.length) {
            var searchKeyword = String(catalogState.invalidSearch || catalogState.search || "").trim();
            var emptyMessage = searchKeyword
                ? 'Không có &quot;' + escapeHtml(searchKeyword) + '&quot;. Vui lòng nhập lại đúng tên.'
                : "Hãy thử từ khóa hoặc bộ lọc khác.";
            productsList.innerHTML = '<div class="col-span-full rounded-2xl border border-dashed border-rose-200 bg-[#FFF7F9] px-6 py-16 text-center"><div class="text-4xl text-rose-300">⌕</div><h3 class="mt-4 font-serif text-2xl">Không tìm thấy sản phẩm</h3><p class="mt-2 text-sm text-[#777077]">' + emptyMessage + '</p><button class="mt-5 rounded-lg bg-[#EC4F83] px-5 py-2.5 text-sm font-semibold text-white" id="emptyClearFilters" type="button">Xóa bộ lọc</button></div>';
        } else {
            productsList.innerHTML = paginatedProducts.map(createProductCard).join("");
        }

        renderPagination(totalPages);
        renderCategoryList();
        clearFilters.classList.toggle("invisible", !hasAdditionalFilters && catalogState.category === "all" && catalogState.group === "all");
    }

    function closeFilterDrawer() {
        filterSidebar.classList.add("-translate-x-full");
        filterBackdrop.classList.add("hidden");
        filterToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("overflow-hidden");
    }

    function openFilterDrawer() {
        if (window.innerWidth >= 1024) {
            filterSidebar.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
        }
        filterSidebar.classList.remove("-translate-x-full");
        filterBackdrop.classList.remove("hidden");
        filterToggle.setAttribute("aria-expanded", "true");
        document.body.classList.add("overflow-hidden");
    }

    function resetCatalog() {
        catalogState.search = "";
        catalogState.category = "all";
        catalogState.group = "all";
        catalogState.brand = "";
        catalogState.priceRange = "";
        catalogState.skinType = "";
        catalogState.benefit = "";
        catalogState.sort = "all";
        catalogState.currentPage = 1;
        catalogState.invalidSearch = "";
        searchInput.value = "";
        sortProducts.value = "all";
        brandFilter.value = "";
        priceFilter.value = "";
        skinTypeFilter.value = "";
        benefitFilter.value = "";
        renderProducts();
    }

    var categoryQuery = getQueryParameter("category");
    var groupQuery = getQueryParameter("group");
    var returnProductId = Number(getQueryParameter("focus"));
    var returnProduct = Number.isInteger(returnProductId) ? productById(returnProductId) : null;
    var searchQuery = getQueryParameter("search") || "";
    var invalidSearchQuery = getQueryParameter("invalid") === "1";
    var resolveCatalogSearch = window.ThreeCemCommon && window.ThreeCemCommon.resolveCatalogSearch;
    var resolvedSearch = searchQuery && !invalidSearchQuery && resolveCatalogSearch
        ? resolveCatalogSearch(searchQuery)
        : null;
    catalogState.category = categoryQueryMap[categoryQuery] || "all";
    // Danh mục chi tiết luôn ưu tiên hơn nhóm tổng từ trang chủ.
    catalogState.group = catalogState.category === "all" && productGroupDefinitions[groupQuery] ? groupQuery : "all";
    catalogState.brand = findCatalogBrand(getQueryParameter("brand"));
    if (!categoryQuery && !groupQuery && resolvedSearch) {
        if (resolvedSearch.type === "category") {
            catalogState.category = categoryQueryMap[resolvedSearch.slug] || "all";
        } else if (resolvedSearch.type === "group" && productGroupDefinitions[resolvedSearch.slug]) {
            catalogState.group = resolvedSearch.slug;
        }
    } else if (searchQuery) {
        catalogState.invalidSearch = searchQuery;
    }
    if (returnProduct) {
        catalogState.category = returnProduct.category;
        catalogState.group = "all";
        catalogState.brand = "";
        catalogState.priceRange = "";
        catalogState.skinType = "";
        catalogState.benefit = "";
        catalogState.sort = "all";
        catalogState.search = "";
        catalogState.invalidSearch = "";
        var returnProductIndex = getFilteredProducts().findIndex(function (product) {
            return Number(product.id) === returnProductId;
        });
        catalogState.currentPage = returnProductIndex >= 0 ? Math.floor(returnProductIndex / productsPerPage) + 1 : 1;
    }
    searchInput.value = returnProduct ? "" : searchQuery;

    addOptions(brandFilter, uniqueSorted(sampleProducts.map(function (product) { return product.brand; })), catalogState.brand);
    addOptions(skinTypeFilter, uniqueSorted(sampleProducts.map(function (product) { return product.skinType; })), "");
    addOptions(benefitFilter, uniqueSorted(sampleProducts.map(getProductBenefit)), "");

    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var keyword = searchInput.value.trim();
        var destination = window.ThreeCemCommon && window.ThreeCemCommon.getCatalogSearchDestination
            ? window.ThreeCemCommon.getCatalogSearchDestination(keyword)
            : "products.html?search=" + encodeURIComponent(keyword) + "&invalid=1";
        window.location.href = destination;
    });
    categoryList.addEventListener("click", function (event) {
        var categoryButton = event.target.closest(".catalog-category-button");
        if (!categoryButton) {
            return;
        }
        catalogState.group = categoryButton.dataset.group || "all";
        catalogState.category = catalogState.group === "all" ? categoryButton.dataset.category : "all";
        catalogState.currentPage = 1;
        renderProducts();
        closeFilterDrawer();
    });
    [brandFilter, priceFilter, skinTypeFilter, benefitFilter].forEach(function (filterControl) {
        filterControl.addEventListener("change", function () {
            catalogState.brand = brandFilter.value;
            catalogState.priceRange = priceFilter.value;
            catalogState.skinType = skinTypeFilter.value;
            catalogState.benefit = benefitFilter.value;
            catalogState.currentPage = 1;
            renderProducts();
        });
    });
    clearFilters.addEventListener("click", resetCatalog);
    sortProducts.addEventListener("change", function () {
        catalogState.sort = sortProducts.value;
        catalogState.currentPage = 1;
        renderProducts();
    });
    pagination.addEventListener("click", function (event) {
        var pageButton = event.target.closest(".pagination-button");
        if (!pageButton || pageButton.disabled) {
            return;
        }
        catalogState.currentPage = Number(pageButton.dataset.page);
        renderProducts();
        window.scrollTo({ top: document.getElementById("catalogContent").offsetTop - 135, behavior: "smooth" });
    });
    productsList.addEventListener("click", function (event) {
        var detailLink = event.target.closest("[data-product-detail-link]");
        var cartButton = event.target.closest(".catalog-add-to-cart");
        var buyNowButton = event.target.closest(".catalog-buy-now");
        var clearButton = event.target.closest("#emptyClearFilters");

        if (detailLink && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
            event.preventDefault();
            var productId = Number(detailLink.dataset.productId);
            var returnTo = "products.html?focus=" + encodeURIComponent(productId);
            window.location.href = "product-detail.html?id=" + encodeURIComponent(productId) + "&returnTo=" + encodeURIComponent(returnTo);
            return;
        }

        if (cartButton || buyNowButton) {
            event.stopPropagation();
            var actionButton = cartButton || buyNowButton;
            addToTemporaryCart(productById(actionButton.dataset.productId));
            if (buyNowButton) {
                window.location.href = getCartHref();
            }
        }
        if (clearButton) {
            resetCatalog();
        }
    });
    filterToggle.addEventListener("click", openFilterDrawer);
    filterClose.addEventListener("click", closeFilterDrawer);
    filterBackdrop.addEventListener("click", closeFilterDrawer);
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeFilterDrawer();
        }
    });

    renderProducts();
    updateCartLinks();

    if (returnProduct) {
        window.requestAnimationFrame(function () {
            var returnCard = document.getElementById("product-card-" + returnProductId);
            if (returnCard) {
                returnCard.scrollIntoView({ block: "center" });
            }
        });
    }
}

document.addEventListener("DOMContentLoaded", initializeProductsPage);
