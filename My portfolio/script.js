// Enable JavaScript-based styling
document.body.classList.add("js-enabled");


// Scroll Reveal Animation
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


// Active Navbar Link
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {

                navLinks.forEach((link) => {
                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {
                        link.classList.add("active");
                    }
                });

            }
        });
    },
    {
        rootMargin: "-25% 0px -65% 0px"
    }
);

sections.forEach((section) => {
    sectionObserver.observe(section);
});


// Close Mobile Navbar After Clicking
const navbarCollapse = document.querySelector("#navbarMenu");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {

        if (navbarCollapse.classList.contains("show")) {
            bootstrap.Collapse
                .getOrCreateInstance(navbarCollapse)
                .hide();
        }

    });
});


// Back To Top Button
const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});