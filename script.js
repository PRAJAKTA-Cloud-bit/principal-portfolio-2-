
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* ========================================
       1. MOBILE NAVIGATION
    ======================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const navItems = Array.from(
        document.querySelectorAll(".nav-link")
    );

    if (menuToggle && navLinks) {
        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        navItems.forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            });
        });

        document.addEventListener("click", event => {
            const clickedInsideMenu =
                navLinks.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInsideMenu) {
                navLinks.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                navLinks.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }
        });
    }


    /* ========================================
       2. CURRENT YEAR IN FOOTER
    ======================================== */

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* ========================================
       3. SCROLL REVEAL ANIMATIONS
    ======================================== */

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    /* ========================================
       4. ABOUT SECTION - INTERACTIVE VALUES
    ======================================== */

    const valueRows = Array.from(
        document.querySelectorAll(".value-row")
    );

    valueRows.forEach(row => {
        row.setAttribute("aria-expanded", "false");

        row.addEventListener("click", () => {
            const wasSelected = row.classList.contains("selected");

            valueRows.forEach(item => {
                item.classList.remove("selected");
                item.setAttribute("aria-expanded", "false");

                const detail = item.nextElementSibling;

                if (
                    detail &&
                    detail.classList.contains("value-detail")
                ) {
                    detail.classList.remove("open");
                }
            });

            if (!wasSelected) {
                row.classList.add("selected");
                row.setAttribute("aria-expanded", "true");

                const detail = row.nextElementSibling;

                if (
                    detail &&
                    detail.classList.contains("value-detail")
                ) {
                    detail.classList.add("open");
                }
            }
        });
    });


    /* ========================================
       5. JOURNEY LINE ANIMATION
    ======================================== */

    const journeyTrack = document.getElementById("journeyTrack");

    if (journeyTrack) {
        if ("IntersectionObserver" in window) {
            const journeyObserver = new IntersectionObserver(
                entries => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            journeyTrack.classList.add("line-visible");
                            journeyObserver.disconnect();
                        }
                    });
                },
                {
                    threshold: 0.2
                }
            );

            journeyObserver.observe(journeyTrack);
        } else {
            journeyTrack.classList.add("line-visible");
        }
    }


    /* ========================================
       6. GALLERY CAROUSEL
    ======================================== */

    const galleryTrack = document.getElementById("galleryTrack");
    const galleryWindow = document.getElementById("galleryWindow");
    const galleryDots = document.getElementById("galleryDots");
    const galleryCounter = document.getElementById("galleryCounter");

    const galleryPrev = document.getElementById("galleryPrev");
    const galleryNext = document.getElementById("galleryNext");

    const galleryCarousel = document.querySelector(".gallery-carousel");

    const slides = galleryTrack
        ? Array.from(galleryTrack.querySelectorAll(".gallery-slide"))
        : [];

    let activeIndex = 0;
    let autoplayTimer = null;
    let touchStartX = 0;
    let touchStartY = 0;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        galleryTrack &&
        galleryWindow &&
        galleryDots &&
        slides.length > 0
    ) {
        // Prevent duplicate dots if the script is initialized again.
        galleryDots.innerHTML = "";

        // Create navigation dots.
        slides.forEach((slide, index) => {
            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "gallery-dot";
            dot.setAttribute(
                "aria-label",
                `Show gallery image ${index + 1}`
            );

            dot.addEventListener("click", () => {
                goToSlide(index, true);
            });

            galleryDots.appendChild(dot);
        });

        const dots = Array.from(
            galleryDots.querySelectorAll(".gallery-dot")
        );

        function updateCounter() {
            const current = String(activeIndex + 1).padStart(2, "0");
            const total = String(slides.length).padStart(2, "0");

            if (galleryCounter) {
                galleryCounter.textContent = `${current} / ${total}`;
            }
        }

        function goToSlide(index, userInitiated = false) {
            activeIndex =
                (index + slides.length) % slides.length;

            const slide = slides[activeIndex];

            // Centre the active slide in the gallery window.
            const slideCenter =
                slide.offsetLeft + slide.offsetWidth / 2;

            const viewportCenter =
                galleryWindow.clientWidth / 2;

            const maxTranslate = Math.max(
                0,
                galleryTrack.scrollWidth - galleryWindow.clientWidth
            );

            const translate = Math.min(
                maxTranslate,
                Math.max(0, slideCenter - viewportCenter)
            );

            galleryTrack.style.transform =
                `translateX(-${translate}px)`;

            // Update active slide and navigation dots.
            slides.forEach((item, i) => {
                const isActive = i === activeIndex;

                item.classList.toggle("is-active", isActive);

                item.setAttribute(
                    "aria-hidden",
                    String(!isActive)
                );

                const number = item.querySelector(".photo-number");

                if (number) {
                    number.textContent =
                        `${String(i + 1).padStart(2, "0")} / ` +
                        `${String(slides.length).padStart(2, "0")}`;
                }
            });

            dots.forEach((dot, i) => {
                const isActive = i === activeIndex;

                dot.classList.toggle("active", isActive);

                if (isActive) {
                    dot.setAttribute("aria-current", "true");
                } else {
                    dot.removeAttribute("aria-current");
                }
            });

            updateCounter();

            if (userInitiated) {
                restartAutoplay();
            }
        }

        function stopAutoplay() {
            if (autoplayTimer !== null) {
                clearInterval(autoplayTimer);
                autoplayTimer = null;
            }
        }

        function restartAutoplay() {
            stopAutoplay();

            if (
                reducedMotion ||
                slides.length < 2 ||
                document.hidden
            ) {
                return;
            }

            autoplayTimer = setInterval(() => {
                goToSlide(activeIndex + 1);
            }, 4500);
        }

        // Previous and next buttons.
        if (galleryPrev) {
            galleryPrev.addEventListener("click", () => {
                goToSlide(activeIndex - 1, true);
            });
        }

        if (galleryNext) {
            galleryNext.addEventListener("click", () => {
                goToSlide(activeIndex + 1, true);
            });
        }

        // Reposition the active slide when the screen changes size.
        window.addEventListener("resize", () => {
            goToSlide(activeIndex);
        });

        // Swipe support for mobile devices.
        galleryWindow.addEventListener(
            "touchstart",
            event => {
                touchStartX = event.changedTouches[0].screenX;
                touchStartY = event.changedTouches[0].screenY;
            },
            { passive: true }
        );

        galleryWindow.addEventListener(
            "touchend",
            event => {
                const touchEndX = event.changedTouches[0].screenX;
                const touchEndY = event.changedTouches[0].screenY;

                const differenceX = touchEndX - touchStartX;
                const differenceY = touchEndY - touchStartY;

                // Respond to horizontal swipes, not vertical scrolling.
                if (
                    Math.abs(differenceX) > 45 &&
                    Math.abs(differenceX) > Math.abs(differenceY)
                ) {
                    goToSlide(
                        activeIndex + (differenceX < 0 ? 1 : -1),
                        true
                    );
                }
            },
            { passive: true }
        );

        // Pause autoplay when visitors interact with the gallery.
        if (galleryCarousel) {
            galleryCarousel.addEventListener(
                "mouseenter",
                stopAutoplay
            );

            galleryCarousel.addEventListener(
                "mouseleave",
                restartAutoplay
            );

            galleryCarousel.addEventListener(
                "focusin",
                stopAutoplay
            );

            galleryCarousel.addEventListener(
                "focusout",
                event => {
                    if (
                        !galleryCarousel.contains(event.relatedTarget)
                    ) {
                        restartAutoplay();
                    }
                }
            );
        }

        // Stop autoplay when the tab is hidden.
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                stopAutoplay();
            } else {
                restartAutoplay();
            }
        });

        // Initialize the gallery.
        goToSlide(0);
        restartAutoplay();
    }


    /* ========================================
       7. ACTIVE NAVIGATION ON SCROLL
    ======================================== */

    const pageSections = Array.from(
        document.querySelectorAll("main section[id]")
    );

    if (
        pageSections.length > 0 &&
        "IntersectionObserver" in window
    ) {
        const sectionObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;

                    const currentId = entry.target.id;

                    navItems.forEach(link => {
                        const href = link.getAttribute("href") || "";

                        const targetId = href.includes("#")
                            ? href.split("#").pop()
                            : "";

                        link.classList.toggle(
                            "active",
                            targetId === currentId
                        );
                    });
                });
            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        pageSections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    /* ========================================
       8. BACK TO TOP BUTTON (OPTIONAL)
    ======================================== */

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "auto" : "smooth"
            });
        });

        const toggleBackToTop = () => {
            backToTop.classList.toggle(
                "visible",
                window.scrollY > 400
            );
        };

        window.addEventListener("scroll", toggleBackToTop, {
            passive: true
        });

        toggleBackToTop();
    }
});
