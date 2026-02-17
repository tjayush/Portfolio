document.addEventListener("DOMContentLoaded", function() {
    // Get current page URL
    let currentLocation = window.location.pathname.split("/").pop();
    
    // Default to index.html if empty (e.g. root domain)
    if (currentLocation === "") {
        currentLocation = "index.html";
    }

    // Find the navigation links
    const navLinks = document.querySelectorAll("nav a");

    // Add 'active' class to the current page link
    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentLocation) {
            link.classList.add("active");
        }
    });
});