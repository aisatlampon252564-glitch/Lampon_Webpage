
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("show");

            const isOpen = navbar.classList.contains("show");
            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("show");
        });
    }

    // SCROLL PROGRESS
    const progressBar = document.getElementById("scrollProgress");

    function updateProgress() {
        if (!progressBar) return;

        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollHeight > 0
            ? (window.scrollY / scrollHeight) * 100
            : 0;

        progressBar.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateProgress);
    updateProgress();

    // FOOTER YEAR
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // EMAILJS CONTACT FORM
    const contactForm = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");
    const submitButton = document.getElementById("submitButton");

    if (contactForm) {
        contactForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            if (!contactForm.reportValidity()) return;

            // Replace these with your EmailJS details
            const PUBLIC_KEY = "YOUR_PUBLIC_KEY";
            const SERVICE_ID = "YOUR_SERVICE_ID";
            const TEMPLATE_ID = "YOUR_TEMPLATE_ID";

            if (
                PUBLIC_KEY === "YOUR_PUBLIC_KEY" ||
                SERVICE_ID === "YOUR_SERVICE_ID" ||
                TEMPLATE_ID === "YOUR_TEMPLATE_ID"
            ) {
                feedback.textContent =
                    "Please configure your EmailJS details first.";
                return;
            }

            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
            feedback.textContent = "Sending your message. Please wait...";

            try {
                await emailjs.sendForm(
                    SERVICE_ID,
                    TEMPLATE_ID,
                    contactForm,
                    { publicKey: PUBLIC_KEY }
                );

                // Redirect only after successful sending
                window.location.href = "thankyou.html";

            } catch (error) {
                console.error("Email sending error:", error);

                feedback.textContent =
                    "Sorry, your message could not be sent. Please try again.";

                submitButton.disabled = false;
                submitButton.innerHTML =
                    'Send Message <span>↗</span>';
            }
        });
    }

});
