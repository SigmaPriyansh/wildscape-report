document.addEventListener("DOMContentLoaded", () => {
    // 1. Replace this with your live hosted Wildscape website URL
    const WILDSCAPE_LIVE_URL = "https://sanjaygandhinationalpark.netlify.app/";

    // --- PDF Export Button ---
    const downloadPdfBtn = document.getElementById("downloadPdfBtn");
    if (downloadPdfBtn) {
        downloadPdfBtn.addEventListener("click", () => {
            window.print();
        });
    }

    // --- Mobile Navigation Menu Toggle ---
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

    // --- Active Section Scroll-Spy for Center Navbar ---
    const sections = document.querySelectorAll("section[id]");

    function updateActiveNav() {
        const scrollY = window.scrollY + 130;
        let currentId = "overview";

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

    // --- Interactive System Architecture Pipeline (Section 04) ---
    const pipelineDetails = {
        api: {
            tag: "STAGE 01 // METEOROLOGICAL INPUT",
            text: "Queries live Borivali (19.22° N, 72.91° E) temperature and atmospheric readings directly from the free, non-commercial Open-Meteo API with zero API key overhead."
        },
        js: {
            tag: "STAGE 02 // ASYNCHRONOUS FETCH ENGINE",
            text: "External ES6+ JavaScript uses async/await fetch calls to pull real-time JSON packets without blocking page rendering, handling network latency and fallback states gracefully."
        },
        model: {
            tag: "STAGE 03 // DETERMINISTIC BEHAVIORAL LOGIC",
            text: "Evaluates live ambient temperature alongside local IST clock hours to classify diurnal, crepuscular, and nocturnal wildlife activity windows inside SGNP."
        },
        ui: {
            tag: "STAGE 04 // LIVE ECOLOGICAL DASHBOARD",
            text: "Updates DOM telemetry readouts, activity status indicators, and visitor guidance dynamically across desktop projectors, tablets, and mobile screens."
        }
    };

    const pipeNodes = document.querySelectorAll(".pipe-node");
    const pipeDetailTag = document.getElementById("pipeDetailTag");
    const pipeDetailText = document.getElementById("pipeDetailText");

    pipeNodes.forEach((node) => {
        node.addEventListener("click", () => {
            const stepKey = node.getAttribute("data-step");
            const data = pipelineDetails[stepKey];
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

        // Reset and trigger progress sweep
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