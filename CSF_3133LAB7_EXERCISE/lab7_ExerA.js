
let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("slide");
    

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    

    if (slides.length > 0) {
        slides[slideIndex - 1].style.display = "block";
    }
    

    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();



let progress = 0;
const progressBar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const statusMsg = document.getElementById("status-msg");


joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        progressBar.style.width = progress + "%";
        progressBar.textContent = progress + "%";
    }

    // Disable button and display message when full
    if (progress === 100) {
        statusMsg.textContent = "Registration full!";
        joinBtn.disabled = true;
    }
});


resetBtn.addEventListener("click", function () {
    progress = 0;
    progressBar.style.width = "0%";
    progressBar.textContent = "0%";
    statusMsg.textContent = "";
    joinBtn.disabled = false;
});



const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Select the answer div immediately following the clicked button
        const panel = this.nextElementSibling;
        
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});
