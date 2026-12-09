
document.addEventListener("DOMContentLoaded", function () {


    // 1. AUTOMATIC SLIDESHOW

    let slideIndex = 0;

    function showSlides() {

        let slides = document.getElementsByClassName("slide");

        // Hide all slides
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        // Increase slide index
        slideIndex++;

        // Return to first slide
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        // Display current slide
        slides[slideIndex - 1].style.display = "block";

        // Change slide every 3 seconds
        setTimeout(showSlides, 3000);
    }

    showSlides();


    // 2. PROGRESS BAR

    const progressBars = document.getElementsByClassName("progress-bar");
    const increaseButton = document.getElementById("increase-progress");

    let progress = 80;

    increaseButton.addEventListener("click", function () {

        if (progress < 100) {
            progress += 10;

            if (progress > 100) {
                progress = 100;
            }

            progressBars[0].style.width = progress + "%";
            progressBars[0].textContent = progress + "%";

        } else {
            alert("Progress is complete!");
        }

    });


    // 3. COLLAPSIBLE SECTION

    const collapsibleButtons =
        document.getElementsByClassName("collapsible");

    for (let i = 0; i < collapsibleButtons.length; i++) {

        collapsibleButtons[i].addEventListener("click", function () {

            const content = this.nextElementSibling;

            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }

        });

    }


    // 4. CONTACT FORM

    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Thank you! Your message has been received.");

        contactForm.reset();

    });

});
