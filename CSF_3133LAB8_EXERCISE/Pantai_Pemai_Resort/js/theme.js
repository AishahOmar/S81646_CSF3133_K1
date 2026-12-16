
/* =========================================
   PANTAI PERMAI RESORT
   CUSTOM JAVASCRIPT
========================================= */


/* 1. AUTOMATIC FOOTER YEAR */

const yearElement = document.getElementById("currentYear");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* 2. CLOSE MOBILE NAVBAR AFTER CLICKING A LINK */

const navbarMenu = document.getElementById("mainNavbar");

const navbarLinks = document.querySelectorAll(
    "#mainNavbar .nav-link"
);

navbarLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarMenu && navbarMenu.classList.contains("show")) {

            bootstrap.Collapse
                .getOrCreateInstance(navbarMenu)
                .hide();

        }

    });

});


/* 3. HIGHLIGHT NAVIGATION LINK WHEN SCROLLING */

const pageSections = document.querySelectorAll(
    "header[id], main section[id]"
);

const pageNavLinks = document.querySelectorAll(
    "#mainNavbar .nav-link"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    pageNavLinks.forEach(function (link) {

                        link.classList.remove("active");

                        link.removeAttribute("aria-current");

                        if (
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        ) {

                            link.classList.add("active");

                            link.setAttribute(
                                "aria-current",
                                "page"
                            );

                        }

                    });

                }

            });

        },

        {
            rootMargin: "-35% 0px -55% 0px"
        }

    );


    pageSections.forEach(function (section) {

        sectionObserver.observe(section);

    });

}


/* 4. BOOKING FORM VALIDATION */

const bookingForm = document.getElementById("bookingForm");

const successMessage = document.getElementById("formSuccess");


if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        event.stopPropagation();


        /* Check form validity */

        if (!bookingForm.checkValidity()) {

            bookingForm.classList.add("was-validated");

            successMessage.classList.add("d-none");

            return;

        }


        /* Display success message */

        bookingForm.classList.add("was-validated");

        successMessage.classList.remove("d-none");


        /* Show Bootstrap toast */

        const toastElement = document.getElementById("bookingToast");

        if (toastElement) {

            bootstrap.Toast
                .getOrCreateInstance(toastElement)
                .show();

        }


        /* Reset form */

        bookingForm.reset();

        bookingForm.classList.remove("was-validated");

    });

}


/* 5. PREVENT PAST CHECK-IN DATES */

const checkInInput = document.getElementById("checkIn");

if (checkInInput) {

    const today = new Date();

    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    )
        .toISOString()
        .split("T")[0];

    checkInInput.min = localDate;

}
