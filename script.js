
// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function() {
    menu.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".menu a").forEach(function(link) {
    link.addEventListener("click", function() {
        menu.classList.remove("active");
    });
});

// Show More Services

const showMore = document.getElementById("showMore");

showMore.addEventListener("click", function() {

    const extraServices = document.querySelectorAll(".extra-service");

    const isHidden = extraServices[0].style.display !== "block";

    extraServices.forEach(function(service) {
        service.style.display = isHidden ? "block" : "none";
    });

    showMore.textContent = isHidden ? "Show Less" : "Show More";
});

// Contact Form - Send message through WhatsApp

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const phone = "923261522725";

    const text = `Hello Akmal!

Name: ${name}
Email: ${email}
Subject: ${subject}
Message: ${message}`;

    const whatsappURL =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(text);

    window.open(whatsappURL, "_blank");

});
