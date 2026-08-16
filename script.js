// ================= IMAGE VIEWER =================

const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");

function openImage(imagePath) {

    modalImage.src = imagePath;

    modal.classList.add("active");

    document.body.style.overflow = "hidden";
}


function closeImage() {

    modal.classList.remove("active");

    modalImage.src = "";

    document.body.style.overflow = "";
}


// Prevent modal from closing when clicking the image
modalImage.addEventListener("click", function(event) {
    event.stopPropagation();
});


// ================= NAVBAR =================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// ================= ESC KEY =================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeImage();
    }

});


// ================= REVEAL ANIMATION =================

const revealElements = document.querySelectorAll(
    ".section-heading, .experience-card, .skill-card, .project-card, .certificate-card, .info-card"
);

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.1
    }
);


revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity .7s ease, transform .7s ease";

    observer.observe(element);

});