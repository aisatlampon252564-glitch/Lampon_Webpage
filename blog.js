document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // MOBILE NAVIGATION
    // =========================

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("active");

            const isOpen = navbar.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        // Close menu after clicking a navigation link
        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    // =========================
    // SCROLL PROGRESS BAR
    // =========================

    const scrollProgress = document.getElementById("scrollProgress");

    function updateScrollProgress() {
        if (!scrollProgress) return;

        const scrollTop = window.scrollY;
        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        scrollProgress.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateScrollProgress);
    updateScrollProgress();


    // =========================
    // FOOTER YEAR
    // =========================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =========================
    // SCROLL REVEAL ANIMATION
    // =========================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }


    // =========================
    // BLOG SEARCH AND FILTER
    // =========================

    const searchInput = document.getElementById("blogSearch");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const blogCards = document.querySelectorAll(".blog-card");
    const noResults = document.getElementById("noResults");

    let selectedCategory = "all";

    function filterBlogs() {

        const searchText = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;

        blogCards.forEach(function (card) {

            const category = card.dataset.category;
            const cardText = card.textContent.toLowerCase();

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const matchesSearch = cardText.includes(searchText);

            if (matchesCategory && matchesSearch) {
                card.classList.remove("hidden");
                visibleCount++;
            } else {
                card.classList.add("hidden");
            }

        });

        if (noResults) {
            noResults.style.display =
                visibleCount === 0 ? "block" : "none";
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterBlogs);
    }

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.filter;

            filterBlogs();
        });

    });


    // =========================
    // READ MORE MODAL
    // =========================

    const blogModal = document.getElementById("blogModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalClose = document.getElementById("modalClose");
    const modalDone = document.getElementById("modalDone");

    const readMoreButtons = document.querySelectorAll(".read-more");

    function openModal(title, description) {

        if (!blogModal) return;

        modalTitle.textContent = title;
        modalDescription.textContent = description;

        blogModal.classList.add("show");
        blogModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
    }

    function closeModal() {

        if (!blogModal) return;

        blogModal.classList.remove("show");
        blogModal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";
    }

    readMoreButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const title = button.dataset.title;
            const description = button.dataset.description;

            openModal(title, description);

        });

    });

    if (modalClose) {
        modalClose.addEventListener("click", closeModal);
    }

    if (modalDone) {
        modalDone.addEventListener("click", closeModal);
    }

    if (blogModal) {

        blogModal.addEventListener("click", function (event) {
            if (event.target === blogModal) {
                closeModal();
            }
        });

    }

    // Close modal using Escape key
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeModal();
        }

    });

});