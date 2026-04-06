document.addEventListener('DOMContentLoaded', function() {
    // 1. Price Range Display Update
    const priceRange = document.getElementById('priceRange');
    // Assuming you add a span with id="priceValue" in your HTML
    const priceValueDisplay = document.getElementById('priceValue');

    if (priceRange && priceValueDisplay) {
        priceRange.addEventListener('input', function() {
            priceValueDisplay.textContent = `$${this.value}`;
        });
    }

    // 2. Heart/Wishlist Toggle
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-regular')) {
                icon.classList.replace('fa-regular', 'fa-solid');
                icon.style.color = '#e11d48'; // Heart red
            } else {
                icon.classList.replace('fa-solid', 'fa-regular');
                icon.style.color = ''; 
            }
        });
    });

    // 3. Simple Sort Logic Simulation
    const sortSelect = document.querySelector('.form-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            console.log("Sorting products by: " + this.value);
            // In a real app, you'd trigger a page reload with ?sort=value
        });
    }
});
