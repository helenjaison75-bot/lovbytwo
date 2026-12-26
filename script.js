
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

// Mobile menu
menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("open");

    if (navbar.classList.contains("open")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});

// Close menu after clicking a link
const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});

// Automatic copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// ==============================
// CATALOGUE (data lives in products.js)
// ==============================
(function () {
    const grid = document.getElementById("productGrid");
    const filterBar = document.getElementById("filterBar");
    const subBar = document.getElementById("subFilterBar");
    const countEl = document.getElementById("productCount");

    if (!grid || !filterBar || typeof PRODUCTS === "undefined") return;

    const sections = typeof SUBCATEGORIES !== "undefined" ? SUBCATEGORIES : {};
    const priceFormat = new Intl.NumberFormat("en-IN");
    const categoryMap = {};
    CATEGORIES.forEach(function (c) { categoryMap[c.id] = c; });
    let activeFilter = "all";
    let activeSub = "all";

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function formatPrice(price) {
        return "₹" + priceFormat.format(Number(price));
    }

    function subLabel(p) {
        const list = sections[p.category] || [];
        for (let i = 0; i < list.length; i++) {
            if (list[i].id === p.subcategory) return list[i].label;
        }
        return "";
    }

    // Builds the WhatsApp link with the product name, ID and price filled in
    function whatsappLink(p) {
        const message =
            "Hello LovbyTwo! 💕\n" +
            "I would like to order this product:\n\n" +
            "Product: " + p.name + "\n" +
            "Product ID: " + p.id + "\n" +
            "Price: " + formatPrice(p.price) + "\n\n" +
            "Please let me know if it is available. Thank you!";
        return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
    }

    function createCard(p, index) {
        const category = categoryMap[p.category];
        const fallback = category ? category.placeholder : "";
        const status = p.availability || "In Stock";
        const soldOut = status.toLowerCase() === "out of stock";

        const card = el("article", "product-card");
        card.style.animationDelay = Math.min(index, 8) * 60 + "ms";

        const media = el("div", "product-media");
        const img = document.createElement("img");
        img.src = p.image || fallback;
        img.alt = p.name;
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", function () {
            if (fallback && img.src !== fallback) img.src = fallback;
        });
        const badge = el("span", "availability " + status.toLowerCase().replace(/\s+/g, "-"), status);
        media.appendChild(img);
        media.appendChild(badge);

        const body = el("div", "product-body");
        const meta = [category ? category.label : "", subLabel(p)]
            .filter(Boolean).join(" · ") + " · ID: " + p.id;
        body.appendChild(el("p", "product-meta", meta));
        body.appendChild(el("h3", "", p.name));
        body.appendChild(el("p", "product-desc", p.description));

        const footer = el("div", "product-footer");
        footer.appendChild(el("span", "product-price", formatPrice(p.price)));

        let button;
        if (soldOut) {
            button = el("span", "product-btn is-disabled", "Currently Unavailable");
            button.setAttribute("aria-disabled", "true");
        } else {
            button = el("a", "product-btn", "Order via WhatsApp ↗");
            button.href = whatsappLink(p);
            button.target = "_blank";
            button.rel = "noopener";
            button.setAttribute("aria-label", "Order " + p.name + " via WhatsApp");
        }
        footer.appendChild(button);

        body.appendChild(footer);
        card.appendChild(media);
        card.appendChild(body);
        return card;
    }

    function render() {
        const visible = PRODUCTS.filter(function (p) {
            return (activeFilter === "all" || p.category === activeFilter) &&
                   (activeSub === "all" || p.subcategory === activeSub);
        });
        const list = sections[activeFilter] || [];
        let n = 0;

        grid.innerHTML = "";
        if (visible.length === 0) {
            grid.appendChild(el("p", "empty-state",
                "New creations are coming soon to this collection. 💕"));
        } else if (list.length && activeSub === "all") {
            // Show a heading for each section (Earrings, Cuffs, ...)
            const known = [];
            list.forEach(function (s) {
                known.push(s.id);
                const group = visible.filter(function (p) { return p.subcategory === s.id; });
                if (!group.length) return;
                grid.appendChild(el("h3", "group-title", s.label));
                group.forEach(function (p) { grid.appendChild(createCard(p, n++)); });
            });
            const others = visible.filter(function (p) { return known.indexOf(p.subcategory) === -1; });
            if (others.length) {
                grid.appendChild(el("h3", "group-title", "More " + categoryMap[activeFilter].label));
                others.forEach(function (p) { grid.appendChild(createCard(p, n++)); });
            }
        } else {
            visible.forEach(function (p) { grid.appendChild(createCard(p, n++)); });
        }

        countEl.textContent = "Showing " + visible.length +
            (visible.length === 1 ? " creation" : " creations");

        filterBar.querySelectorAll(".filter-btn").forEach(function (btn) {
            const on = btn.dataset.filter === activeFilter;
            btn.classList.toggle("active", on);
            btn.setAttribute("aria-pressed", on ? "true" : "false");
        });
        subBar.querySelectorAll(".filter-btn").forEach(function (btn) {
            const on = btn.dataset.filter === activeSub;
            btn.classList.toggle("active", on);
            btn.setAttribute("aria-pressed", on ? "true" : "false");
        });
    }

    // Second row of buttons (Earrings, Cuffs, ...) shown for categories with sections
    function buildSubBar() {
        subBar.innerHTML = "";
        const available = (sections[activeFilter] || []).filter(function (s) {
            return PRODUCTS.some(function (p) {
                return p.category === activeFilter && p.subcategory === s.id;
            });
        });
        if (!available.length) { subBar.hidden = true; return; }

        subBar.hidden = false;
        [{ id: "all", label: "All " + categoryMap[activeFilter].label }]
            .concat(available).forEach(function (s) {
                const btn = el("button", "filter-btn", s.label);
                btn.type = "button";
                btn.dataset.filter = s.id;
                btn.addEventListener("click", function () {
                    activeSub = s.id;
                    render();
                });
                subBar.appendChild(btn);
            });
    }

    function setFilter(id) {
        activeFilter = id;
        activeSub = "all";
        buildSubBar();
        render();
    }

    // Main category buttons
    [{ id: "all", label: "All" }].concat(CATEGORIES).forEach(function (c) {
        const btn = el("button", "filter-btn", c.label);
        btn.type = "button";
        btn.dataset.filter = c.id;
        btn.addEventListener("click", function () { setFilter(c.id); });
        filterBar.appendChild(btn);
    });

    // "Our Works" cards jump to the matching category in the catalogue
    document.querySelectorAll(".work-card[data-filter]").forEach(function (card) {
        function open() {
            setFilter(card.dataset.filter);
            document.getElementById("catalogue").scrollIntoView({ behavior: "smooth" });
        }
        card.addEventListener("click", open);
        card.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
        });
    });

    buildSubBar();
    render();
})();

// ==========================================================
// ENHANCEMENTS: splash, scroll animations, sparkles
// ==========================================================
(function () {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.getElementById("home");
    const splash = document.getElementById("splash");

    // Splash plays once per visit
    let seen = false;
    try { seen = sessionStorage.getItem("lbt-splash") === "1"; } catch (e) {}
    if (seen || reduce) {
        if (splash) splash.classList.add("done");
        if (hero) hero.classList.add("no-splash");
    } else {
        try { sessionStorage.setItem("lbt-splash", "1"); } catch (e) {}
        if (splash) setTimeout(function () { splash.classList.add("done"); }, 2900);
    }

    // Scroll progress, sticky-header shadow, back-to-top
    const bar = document.getElementById("scrollProgress");
    const header = document.querySelector("header");
    const toTop = document.getElementById("toTop");
    let ticking = false;

    function onScroll() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const y = window.scrollY;
        if (bar) bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
        if (header) header.classList.toggle("scrolled", y > 40);
        if (toTop) toTop.classList.toggle("show", y > 600);
        ticking = false;
    }
    window.addEventListener("scroll", function () {
        if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });
    onScroll();

    if (toTop) toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Reveal on scroll (staggered inside grids)
    const groups = [
        [".heading", null],
        [".about-image", "left"],
        [".about-content", "right"],
        [".history-grid article", "stagger"],
        [".work-card", "stagger"],
        [".filter-bar, .product-count", null],
        [".offer-card", "stagger"],
        [".contact > div:first-child", "left"],
        [".contact-details", "right"],
        [".photo-note, .catalogue-note", null]
    ];

    const targets = [];
    groups.forEach(function (g) {
        document.querySelectorAll(g[0]).forEach(function (node, i) {
            node.classList.add("reveal");
            if (g[1] === "left") node.classList.add("reveal-left");
            if (g[1] === "right") node.classList.add("reveal-right");
            if (g[1] === "stagger") node.style.setProperty("--delay", i * 120 + "ms");
            targets.push(node);
        });
    });

    if (reduce || !("IntersectionObserver" in window)) {
        targets.forEach(function (n) { n.classList.add("in"); });
    } else {
        const io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add("in");
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
        targets.forEach(function (n) { io.observe(n); });
    }

    // Highlight current section in the menu
    const links = document.querySelectorAll("#navbar a");
    if ("IntersectionObserver" in window) {
        const spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                links.forEach(function (a) {
                    a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
                });
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        document.querySelectorAll("section[id]").forEach(function (s) { spy.observe(s); });
    }

    // Floating gold sparkles in the hero
    if (hero && !reduce) {
        for (let i = 0; i < 16; i++) {
            const s = document.createElement("span");
            s.className = "sparkle";
            s.style.left = Math.random() * 100 + "%";
            s.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
            s.style.animationDuration = 7 + Math.random() * 8 + "s";
            s.style.animationDelay = Math.random() * 8 + "s";
            const size = 3 + Math.random() * 5;
            s.style.width = s.style.height = size + "px";
            hero.appendChild(s);
        }
    }
})();
