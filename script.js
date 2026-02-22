// script.js

// Interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form validation
    const form = document.getElementById('myForm');
    form.addEventListener('submit', function(e) {
        const input = document.getElementById('myInput');
        if (!input.value) {
            e.preventDefault();
            alert('Input cannot be empty!');
        }
    });

    // Dynamic content
    const dynamicContentButton = document.getElementById('loadContent');
    dynamicContentButton.addEventListener('click', function() {
        const contentDiv = document.getElementById('content');
        contentDiv.innerHTML = '<p>New dynamic content loaded!</p>';
    });
});
