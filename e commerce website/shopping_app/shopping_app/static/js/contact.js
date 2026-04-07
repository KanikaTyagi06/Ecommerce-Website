document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // We prevent default only for demonstration. 
            // In Django, you'll likely want to let the POST happen unless using AJAX.
            console.log("Contact form submitted!");
            
            const btn = this.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';
            
            // Simulating a success response
            setTimeout(() => {
                btn.classList.replace('btn-primary', 'btn-success');
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
                this.reset();
            }, 1500);
        });
    }
});