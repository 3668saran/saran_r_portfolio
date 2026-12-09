document.addEventListener("DOMContentLoaded", function () {

    // CURRENT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // MOBILE MENU
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {

        menuButton.addEventListener("click", function () {

            navLinks.classList.toggle("open");

            const isOpen = navLinks.classList.contains("open");

            menuButton.textContent = isOpen ? "✕" : "☰";
            menuButton.setAttribute("aria-expanded", isOpen);

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");
                menuButton.textContent = "☰";
                menuButton.setAttribute("aria-expanded", "false");

            });

        });

    }


    // INTERACTIVE SKILL CARDS
    const skills = document.querySelectorAll(".skill");

    const skillTitle = document.getElementById("skill-title");
    const skillDescription = document.getElementById("skill-description");

    skills.forEach(function (skill) {

        skill.addEventListener("click", function () {

            skills.forEach(function (item) {
                item.classList.remove("active");
            });

            skill.classList.add("active");

            skillTitle.textContent = skill.dataset.title;

            skillDescription.textContent =
                skill.dataset.description;

        });

    });


    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".section, .project-card, .timeline-item, .about-grid"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }

});
