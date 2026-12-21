document.addEventListener("DOMContentLoaded", () => {
    // 1. Replace with your live Wildscape website URL
    const WILDSCAPE_LIVE_URL = "https://sanjaygandhinationalpark.netlify.app/";

    // --- PDF Export Button ---
    const downloadPdfBtn = document.getElementById("downloadPdfBtn");
    if (downloadPdfBtn) {
        downloadPdfBtn.addEventListener("click", () => {
            window.print();
        });
    }

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navCenter = document.querySelector(".nav-center");
    const navLinks = document.querySelectorAll(".nav-link");

    if (mobileMenuBtn && navCenter) {
        mobileMenuBtn.addEventListener("click", () => {
            const isOpen = navCenter.classList.toggle("open");
            mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navCenter.classList.remove("open");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    const sections = document.querySelectorAll("section[id]");

    function updateActiveNav() {
        const scrollY = window.scrollY + 130;
        let currentId = "aims";

        sections.forEach((sec) => {
            if (scrollY >= sec.offsetTop) {
                currentId = sec.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            const target = link.getAttribute("data-section");
            link.classList.toggle("active", target === currentId);
        });
    }

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    const mechanismDetails = {
        api: {
            tag: "MECHANISM 01 // METEOROLOGICAL INPUT",
            text: "Sends a live HTTPS request to the free Open-Meteo endpoint locked to SGNP coordinates (19.22° N, 72.91° E) to retrieve real-time temperature and weather state without requiring paid API keys."
        },
        js: {
            tag: "MECHANISM 02 // ASYNCHRONOUS FETCH ENGINE",
            text: "External ES6+ JavaScript runs non-blocking async/await fetch calls so the interface loads smoothly while waiting for JSON telemetry packets and falls back safely if offline."
        },
        model: {
            tag: "MECHANISM 03 // DETERMINISTIC BEHAVIORAL MODEL",
            text: "Combines live Borivali temperature with local IST clock hours to classify diurnal, crepuscular, and nocturnal wildlife activity windows—avoiding small-dataset AI misclassification."
        },
        ui: {
            tag: "MECHANISM 04 // DYNAMIC INTERFACE & MODALS",
            text: "Injects live telemetry into the DOM, powers instant keyword filtering across the wildlife directory, and drives reusable data-bound specimen modals for SGNP medicinal flora."
        }
    };

    const pipeNodes = document.querySelectorAll(".pipe-node");
    const pipeDetailTag = document.getElementById("pipeDetailTag");
    const pipeDetailText = document.getElementById("pipeDetailText");

    pipeNodes.forEach((node) => {
        node.addEventListener("click", () => {
            const stepKey = node.getAttribute("data-step");
            const data = mechanismDetails[stepKey];
            if (!data) return;

            pipeNodes.forEach((btn) => {
                btn.classList.remove("active");
                btn.setAttribute("aria-selected", "false");
            });

            node.classList.add("active");
            node.setAttribute("aria-selected", "true");
            pipeDetailTag.textContent = data.tag;
            pipeDetailText.textContent = data.text;
        });
    });

    // --- Teleport Launch Protocol ---
    const launchButtons = document.querySelectorAll(".launch-trigger");
    const teleportOverlay = document.getElementById("teleportOverlay");
    const teleportBar = document.getElementById("teleportBar");
    const teleportStatus = document.getElementById("teleportStatus");
    const cancelTeleportBtn = document.getElementById("cancelTeleportBtn");

    let redirectTimer = null;

    function triggerTeleport() {
        if (!teleportOverlay || !teleportBar) return;

        teleportOverlay.classList.add("active");
        teleportOverlay.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        teleportStatus.textContent = "LOCKING COORDINATES: 19.22° N, 72.91° E (BORIVALI / SGNP)";

        teleportBar.style.width = "0%";
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                teleportBar.style.width = "100%";
            });
        });

        setTimeout(() => {
            if (teleportOverlay.classList.contains("active")) {
                teleportStatus.textContent = "UPLINK CONFIRMED // TRANSFERRING TO WILDSCAPE...";
            }
        }, 650);

        redirectTimer = setTimeout(() => {
            window.location.href = WILDSCAPE_LIVE_URL;
        }, 1250);
    }

    function cancelTeleport() {
        if (redirectTimer) {
            clearTimeout(redirectTimer);
            redirectTimer = null;
        }
        if (teleportOverlay && teleportBar) {
            teleportOverlay.classList.remove("active");
            teleportOverlay.setAttribute("aria-hidden", "true");
            teleportBar.style.width = "0%";
            document.body.style.overflow = "";
        }
    }

    launchButtons.forEach((btn) => {
        btn.addEventListener("click", triggerTeleport);
    });

    if (cancelTeleportBtn) {
        cancelTeleportBtn.addEventListener("click", cancelTeleport);
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && teleportOverlay && teleportOverlay.classList.contains("active")) {
            cancelTeleport();
        }
    });
});