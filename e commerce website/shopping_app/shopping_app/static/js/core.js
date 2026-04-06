// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log("NexusShop JS Loaded");

    // Example: Add to Cart functionality
    const addToCartButtons = document.querySelectorAll('.btn-outline-primary');
    const cartBadge = document.querySelector('.badge');

    let cartCount = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Simple Animation/Feedback
            cartCount++;
            cartBadge.innerText = cartCount;
            
            // Visual feedback on button
            const originalIcon = this.innerHTML;
            this.innerHTML = '<i class="fa-solid fa-check"></i>';
            this.classList.replace('btn-outline-primary', 'btn-success');
            
            setTimeout(() => {
                this.innerHTML = originalIcon;
                this.classList.replace('btn-success', 'btn-outline-primary');
            }, 1000);
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.padding = "0.5rem 0";
        } else {
            navbar.style.padding = "1rem 0";
        }
    });
});