// ========================================
// SCROLL TO TOP BUTTON
// ========================================

const scrollButton = document.createElement("button");

scrollButton.innerHTML = "↑";

scrollButton.id = "scrollTopBtn";

scrollButton.title = "Go to top";

document.body.appendChild(scrollButton);


// Show button when user scrolls

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        scrollButton.classList.add("show");

    } else {

        scrollButton.classList.remove("show");

    }

});


// Scroll to top when button is clicked

scrollButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});