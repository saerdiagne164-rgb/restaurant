
/* ==================================================
   NIAM NIAM - JAVASCRIPT GLOBAL
================================================== */


/* 1. ATTENDRE LE CHARGEMENT DE LA PAGE */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Bienvenue sur NIAM NIAM !");


    /* =====================================
       2. MENU RESPONSIVE
    ===================================== */

    const header = document.querySelector(".header");
    const navbar = document.querySelector(".navbar");

    if (header && navbar) {

        const menuButton = document.createElement("button");

        menuButton.className = "menu-toggle";
        menuButton.type = "button";
        menuButton.innerHTML = "☰";
        menuButton.setAttribute("aria-label", "Ouvrir le menu");
        menuButton.setAttribute("aria-expanded", "false");

        header.insertBefore(menuButton, navbar);

        menuButton.addEventListener("click", function () {

            const isOpen = navbar.classList.toggle("is-open");

            menuButton.innerHTML = isOpen ? "✕" : "☰";

            menuButton.setAttribute(
                "aria-expanded",
                isOpen
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Fermer le menu" : "Ouvrir le menu"
            );

        });


        // Fermer le menu après un clic sur un lien

        const navLinks = navbar.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("is-open");

                menuButton.innerHTML = "☰";

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    /* =====================================
       3. ANIMATION AU DEFILEMENT
    ===================================== */

    const elements = document.querySelectorAll(
        ".card, .menu-card, .value-card, " +
        ".about-presentation, .about-history, " +
        ".contact-form-box, .contact-info-box, " +
        ".about-specialties"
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

        elements.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    /* =====================================
       4. FORMULAIRE DE CONTACT
    ===================================== */

    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {

        const submitButton = contactForm.querySelector(
            ".contact-button"
        );

        const feedback = document.createElement("p");

        feedback.className = "form-feedback";
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-live", "polite");

        contactForm.appendChild(feedback);


        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            feedback.textContent = "";
            feedback.className = "form-feedback";


            // Vérifier les champs

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                feedback.textContent =
                    "Veuillez remplir correctement tous les champs.";

                feedback.classList.add("error");

                return;

            }


            // Récupérer les informations

            const nom = document.querySelector("#nom").value.trim();

            const telephone = document.querySelector("#telephone").value.trim();

            const email = document.querySelector("#email").value.trim();

            const sujet = document.querySelector("#sujet").value.trim();

            const message = document.querySelector("#message").value.trim();


            // Vérifier les informations

            if (
                !nom ||
                !telephone ||
                !email ||
                !sujet ||
                !message
            ) {

                feedback.textContent =
                    "Tous les champs sont obligatoires.";

                feedback.classList.add("error");

                return;

            }


            // Afficher les données dans la console

            console.log("Nouveau message de contact :");

            console.log("Nom :", nom);
            console.log("Téléphone :", telephone);
            console.log("E-mail :", email);
            console.log("Sujet :", sujet);
            console.log("Message :", message);


            // Informer le visiteur

            feedback.textContent =
                "Formulaire vérifié ! Pour envoyer réellement votre message, le formulaire doit être connecté à un serveur.";

            feedback.classList.add("success");

        });

    }


    /* =====================================
       5. ANNEE AUTOMATIQUE DU FOOTER
    ===================================== */

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {

        element.textContent = new Date().getFullYear();

    });


    /* =====================================
       6. FERMETURE DU MENU AVEC ECHAP
    ===================================== */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            const navbar = document.querySelector(".navbar");
            const menuButton = document.querySelector(".menu-toggle");

            if (navbar && menuButton) {

                navbar.classList.remove("is-open");

                menuButton.innerHTML = "☰";

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }

    });

});
