
// Display a welcome message in the console
console.log("Welcome to my portfolio!");

// Select all navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// Add click functionality to navigation links
navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigation clicked:", link.textContent);

    });

});
