/* =========================================================
   YOUTH PLUS ENTERPRISES — ELITE FUTURISTIC ENGINE
   Smooth • Optimized • Premium Motion System
========================================================= */

/* ================= PRELOADER ================= */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

/* ================= MOBILE NAVIGATION ================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuToggle.classList.toggle("open");

    });

}

/* CLOSE MOBILE MENU ON CLICK */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

/* ================= NAVBAR SCROLL EFFECT ================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(5,8,22,0.92)";
        navbar.style.boxShadow =
            "0 10px 40px rgba(0,0,0,0.35)";

        navbar.style.padding = "16px 0";

    }

    else {

        navbar.style.background =
            "rgba(5,8,22,0.65)";

        navbar.style.boxShadow = "none";

        navbar.style.padding = "22px 0";

    }

});

/* ================= SMOOTH SCROLL ================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth",
                block: "start"

            });

        }

    });

});

/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(".hidden");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});

revealElements.forEach(el => {

    revealObserver.observe(el);

});

/* ================= COUNTER ANIMATION ================= */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target =
                +counter.getAttribute("data-target");

            let current = 0;

            const increment = target / 120;

            const updateCounter = () => {

                current += increment;

                if (current < target) {

                    counter.innerText =
                        Math.floor(current);

                    requestAnimationFrame(updateCounter);

                }

                else {

                    counter.innerText = target + "+";

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/* ================= HERO PARALLAX ================= */

const heroVideo = document.querySelector(".hero-video");

window.addEventListener("scroll", () => {

    const scrollY = window.scrollY;

    if (heroVideo) {

        heroVideo.style.transform =
            `translateY(${scrollY * 0.25}px) scale(1.05)`;

    }

});

/* ================= FLOATING GLOW EFFECT ================= */

const heroLight = document.querySelector(".hero-light");

window.addEventListener("mousemove", (e) => {

    if (!heroLight) return;

    const x =
        (window.innerWidth / 2 - e.pageX) / 30;

    const y =
        (window.innerHeight / 2 - e.pageY) / 30;

    heroLight.style.transform =
        `translate(${x}px, ${y}px)`;

});

/* ================= MAGNETIC BUTTON EFFECT ================= */

const magneticButtons =
    document.querySelectorAll(
        ".primary-btn, .secondary-btn, .nav-btn"
    );

magneticButtons.forEach(button => {

    button.addEventListener("mousemove", (e) => {

        const rect =
            button.getBoundingClientRect();

        const x =
            e.clientX - rect.left - rect.width / 2;

        const y =
            e.clientY - rect.top - rect.height / 2;

        button.style.transform =
            `translate(${x * 0.12}px, ${y * 0.12}px)`;

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform =
            "translate(0px,0px)";

    });

});

/* ================= PROJECT IMAGE TILT ================= */

const tiltCards =
    document.querySelectorAll(
        ".project-card, .product-card, .glass-card"
    );

tiltCards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY =
            ((x / rect.width) - 0.5) * 10;

        const rotateX =
            ((y / rect.height) - 0.5) * -10;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";

    });

});

/* ================= PARTICLE SYSTEM ================= */

const particlesContainer =
    document.querySelector(".particles");

if (particlesContainer) {

    for (let i = 0; i < 45; i++) {

        const particle =
            document.createElement("span");

        particle.classList.add("particle");

        const size =
            Math.random() * 5 + 2;

        particle.style.width =
            `${size}px`;

        particle.style.height =
            `${size}px`;

        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.animationDuration =
            `${Math.random() * 12 + 8}s`;

        particle.style.animationDelay =
            `${Math.random() * 5}s`;

        particlesContainer.appendChild(particle);

    }

}

/* ================= DYNAMIC ACTIVE NAV ================= */

const sections =
    document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 140;

        const sectionHeight =
            section.clientHeight;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if (
            link.getAttribute("href")
            .includes(current)
        ) {

            link.classList.add("active-link");

        }

    });

});

/* ================= SMOOTH FLOATING ANIMATION ================= */

const floatingElements =
    document.querySelectorAll(
        ".hero-image img, .project-image img"
    );

floatingElements.forEach((element, index) => {

    let position = 0;

    const animate = () => {

        position += 0.015;

        element.style.transform =
            `translateY(${Math.sin(position + index) * 10}px)`;

        requestAnimationFrame(animate);

    };

    animate();

});

/* ================= GLOWING CURSOR ================= */

const cursor = document.createElement("div");

cursor.classList.add("custom-cursor");

document.body.appendChild(cursor);

window.addEventListener("mousemove", (e) => {

    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;

});

/* ================= PERFORMANCE OPTIMIZATION ================= */

/*
    PAUSE ANIMATIONS WHEN TAB IS INACTIVE
*/

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        document.body.classList.add("paused");

    }

    else {

        document.body.classList.remove("paused");

    }

});

/* ================= LAZY IMAGE LOADING ================= */

const lazyImages =
    document.querySelectorAll("img");

const imageObserver =
    new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const img = entry.target;

                img.classList.add("loaded-image");

                observer.unobserve(img);

            }

        });

    });

lazyImages.forEach(img => {

    imageObserver.observe(img);

});

/* ================= HERO TEXT STAGGER ================= */

const heroTexts =
    document.querySelectorAll(
        ".hero-content h1, .hero-content p, .hero-buttons"
    );

heroTexts.forEach((item, index) => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";

    setTimeout(() => {

        item.style.transition =
            "1s cubic-bezier(.17,.67,.32,1.27)";

        item.style.opacity = "1";
        item.style.transform = "translateY(0px)";

    }, 300 * index);

});

/* ================= IMAGE HOVER GLOW ================= */

const images =
    document.querySelectorAll(
        ".gallery-grid img, .project-image img"
    );

images.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.filter =
            "brightness(1.1) saturate(1.2)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.filter =
            "brightness(1) saturate(1)";

    });

});

/* ================= AUTO YEAR ================= */

const footerYear =
    document.querySelector(".year");

if (footerYear) {

    footerYear.textContent =
        new Date().getFullYear();

}

/* ================= SCROLL PROGRESS BAR ================= */

const progressBar =
    document.createElement("div");

progressBar.classList.add("scroll-progress");

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    progressBar.style.width =
        `${progress}%`;

});

/* ================= BACK TO TOP BUTTON ================= */

const topBtn =
    document.createElement("button");

topBtn.innerHTML =
    '<i class="fa-solid fa-arrow-up"></i>';

topBtn.classList.add("back-to-top");

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.classList.add("show-top");

    }

    else {

        topBtn.classList.remove("show-top");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

/* ================= SOFT SECTION PARALLAX ================= */

const parallaxSections =
    document.querySelectorAll(".section");

window.addEventListener("scroll", () => {

    const scrollPosition =
        window.pageYOffset;

    parallaxSections.forEach(section => {

        const speed =
            section.dataset.speed || 0.04;

        section.style.backgroundPositionY =
            `${scrollPosition * speed}px`;

    });

});

/* ================= CONSOLE BRAND SIGNATURE ================= */

console.log(`

██████╗  ██████╗ ██╗   ██╗████████╗██╗  ██╗
██╔══██╗██╔═══██╗██║   ██║╚══██╔══╝██║  ██║
██████╔╝██║   ██║██║   ██║   ██║   ███████║
██╔══██╗██║   ██║██║   ██║   ██║   ██╔══██║
██████╔╝╚██████╔╝╚██████╔╝   ██║   ██║  ██║
╚═════╝  ╚═════╝  ╚═════╝    ╚═╝   ╚═╝  ╚═╝

YOUTH PLUS ENTERPRISES
Innovation • Skills • Enterprise

`);
