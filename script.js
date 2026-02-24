document.addEventListener("DOMContentLoaded", () => {

    /* ================= THEME TOGGLE ================= */

    const toggleBtn = document.getElementById("themeToggle");
    const root = document.documentElement;

    const savedTheme = localStorage.getItem("theme") || "light";
    root.setAttribute("data-theme", savedTheme);

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            const currentTheme = root.getAttribute("data-theme");
            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            root.setAttribute("data-theme", newTheme);
            localStorage.setItem("theme", newTheme);
        });
    }


    /* ================= HAMBURGER MENU ================= */

    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");

    if (hamburger && mobileMenu) {

        hamburger.addEventListener("click", () => {

            const isExpanded =
                mobileMenu.classList.contains("active");

            mobileMenu.classList.toggle("active");
            hamburger.setAttribute("aria-expanded", !isExpanded);

            const icon = hamburger.querySelector("i");

            if (mobileMenu.classList.contains("active")) {
                icon.classList.replace("fa-bars", "fa-times");
            } else {
                icon.classList.replace("fa-times", "fa-bars");
            }
        });

        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
                hamburger.setAttribute("aria-expanded", "false");

                const icon = hamburger.querySelector("i");
                icon.classList.replace("fa-times", "fa-bars");
            });
        });
    }


    /* ================= SCROLL ANIMATIONS ================= */

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.transitionDelay =
                    `${index * 0.05}s`;

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll(
        ".case-study-card, .timeline-item, .other-project-card-figma, .skill-tag"
    ).forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition =
            "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(el);
    });


    /* ================= NAVBAR SCROLL ================= */

    let lastScroll = 0;
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        const currentScroll = window.pageYOffset;

        if (currentScroll > 20) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        if (currentScroll > lastScroll && currentScroll > 120) {
            navbar.style.transform = "translateY(-100%)";
        } else {
            navbar.style.transform = "translateY(0)";
        }

        lastScroll = currentScroll;
    });

});
