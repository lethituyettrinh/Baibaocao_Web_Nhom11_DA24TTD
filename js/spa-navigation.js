(function () {
    "use strict";

    if (!window.fetch || !window.history || !window.history.pushState) {
        return;
    }

    var isNavigating = false;
    var flashDealQueryParameter = "flashDealEnd";
    var isSpaDocumentTransition = window.ThreeCemSpaNavigationInProgress === true;

    window.ThreeCemSpaNavigationInProgress = false;

    function wasPageReloaded() {
        var navigationEntries = window.performance && window.performance.getEntriesByType
            ? window.performance.getEntriesByType("navigation")
            : [];
        var navigationType = navigationEntries[0] && navigationEntries[0].type;

        return navigationType === "reload"
            || Boolean(window.performance && window.performance.navigation && window.performance.navigation.type === 1);
    }

    function isPromotionPage(url) {
        return /\/promotion\.html$/i.test(url.pathname);
    }

    function removeExpiredNavigationState() {
        var currentUrl = new URL(window.location.href);

        if (isSpaDocumentTransition || !wasPageReloaded() || isPromotionPage(currentUrl)) {
            return;
        }

        currentUrl.searchParams.delete(flashDealQueryParameter);
        window.history.replaceState(window.history.state, "", currentUrl.href);
    }

    function preserveFlashDealEndTime(url) {
        var currentUrl = new URL(window.location.href);
        var flashDealEndTime = currentUrl.searchParams.get(flashDealQueryParameter);

        if (flashDealEndTime && !url.searchParams.has(flashDealQueryParameter)) {
            url.searchParams.set(flashDealQueryParameter, flashDealEndTime);
        }

        return url;
    }

    function isSameDocument(url) {
        return url.pathname === window.location.pathname && url.search === window.location.search;
    }

    function isInternalPage(url) {
        return url.protocol === window.location.protocol
            && url.host === window.location.host
            && /\.html$/i.test(url.pathname)
            && !/\/promotions\.html$/i.test(url.pathname);
    }

    function shouldHandleLink(event, link, url) {
        return event.button === 0
            && !event.metaKey
            && !event.ctrlKey
            && !event.shiftKey
            && !event.altKey
            && !event.defaultPrevented
            && !link.hasAttribute("download")
            && !link.dataset.spaDisabled
            && (!link.target || link.target === "_self")
            && isInternalPage(url)
            && !isSameDocument(url);
    }

    function replaceDocument(html) {
        document.open();
        document.write(html);
        document.close();
    }

    function navigate(url, updateHistory) {
        if (isNavigating) {
            return;
        }

        isNavigating = true;
        document.documentElement.setAttribute("aria-busy", "true");

        window.fetch(url.href, {
            headers: { "X-Requested-With": "ThreeCemSpa" }
        }).then(function (response) {
            if (!response.ok) {
                throw new Error("Không thể tải trang.");
            }
            return response.text();
        }).then(function (html) {
            if (updateHistory) {
                window.history.pushState({ threeCemSpa: true }, "", url.href);
            }
            window.ThreeCemSpaNavigationInProgress = true;
            replaceDocument(html);
        }).catch(function () {
            isNavigating = false;
            document.documentElement.removeAttribute("aria-busy");
            window.location.assign(url.href);
        });
    }

    document.addEventListener("click", function (event) {
        var link = event.target.closest && event.target.closest("a[href]");
        if (!link) {
            return;
        }

        var url;
        try {
            url = new URL(link.href, window.location.href);
        } catch (error) {
            return;
        }

        url = preserveFlashDealEndTime(url);

        if (!shouldHandleLink(event, link, url)) {
            return;
        }

        event.preventDefault();
        navigate(url, true);
    }, true);

    window.addEventListener("popstate", function () {
        navigate(preserveFlashDealEndTime(new URL(window.location.href)), false);
    });

    removeExpiredNavigationState();

    window.history.replaceState(
        Object.assign({}, window.history.state || {}, { threeCemSpa: true }),
        "",
        window.location.href
    );
})();
