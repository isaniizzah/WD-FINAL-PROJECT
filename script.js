// TYPING ANIMATION

const typedText = document.getElementById("typedText");

const words = [
    "baking.",
    "sharing.",
    "happening.",
    "made."
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typedText.textContent =
            currentWord.substring(0, letterIndex + 1);

        letterIndex++;

        if (letterIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1300);
            return;
        }

    } else {

        typedText.textContent =
            currentWord.substring(0, letterIndex - 1);

        letterIndex--;

        if (letterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

    }

    setTimeout(typeEffect, deleting ? 65 : 120);
}

typeEffect();


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {

    navigation.classList.toggle("show");

});

const navLinks = document.querySelectorAll(".navigation a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("show");

    });

});


// PRODUCT SLIDER

const productTrack = document.getElementById("productTrack");

const nextProduct = document.getElementById("nextProduct");
const prevProduct = document.getElementById("prevProduct");

nextProduct.addEventListener("click", function () {

    productTrack.scrollBy({
        left: 300,
        behavior: "smooth"
    });

});

prevProduct.addEventListener("click", function () {

    productTrack.scrollBy({
        left: -300,
        behavior: "smooth"
    });

});


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


// BULK ENQUIRY FORM

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const customerEmail =
        document.getElementById("customerEmail").value.trim();

    const customerMessage =
        document.getElementById("customerMessage").value.trim();

    if (
        customerName === "" ||
        customerPhone === "" ||
        customerEmail === ""
    ) {

        alert("Please complete all the required fields.");

        return;

    }

    const subject = encodeURIComponent(
        "Noura Bulk Order Enquiry"
    );

    const body = encodeURIComponent(
        "Hello Noura,\n\n" +
        "Name: " + customerName + "\n" +
        "Phone: " + customerPhone + "\n" +
        "Email: " + customerEmail + "\n\n" +
        "Enquiry: " + customerMessage
    );

    const emailLink =
        "mailto:isaniizzah@gmail.com?subject=" +
        subject + "&body=" + body;

    window.location.href = emailLink;

});


// CURRENT YEAR IN FOOTER

const footerYear = new Date().getFullYear();

const footerText = document.querySelector(".footer-bottom span");

if (footerText) {

    footerText.textContent =
        "© " + footerYear + " NOURA. ALL THINGS SWEET.";

}