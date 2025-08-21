// Mobile menu toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    menuToggle.setAttribute('aria-label', 'Toggle menu');
    
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    
    if (nav) {
        // Insert the menu toggle button before the nav
        header.insertBefore(menuToggle, nav);
        
        // Toggle menu function
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100, // Adjust for fixed header
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (nav && nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            }
        });
    });
    
    // Add active class to current page in navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage.includes('recipe') && linkHref.includes('recipe')) ||
            (currentPage.includes('order') && linkHref.includes('order'))) {
            link.classList.add('active');
        }
    });
});

// Form validation for order form
function validateForm() {
    const form = document.getElementById('orderForm');
    if (!form) return true; // Skip if form doesn't exist
    
    const name = form.querySelector('input[name="name"]');
    const email = form.querySelector('input[name="email"]');
    const phone = form.querySelector('input[name="phone"]');
    const quantity = form.querySelector('select[name="quantity"]');
    const date = form.querySelector('input[name="date"]');
    const message = form.querySelector('textarea[name="message"]');
    
    let isValid = true;
    
    // Reset error messages
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    
    // Validate name
    if (!name.value.trim()) {
        showError(name, 'Please enter your name');
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone (basic validation)
    if (phone && phone.value.trim() && !/^[0-9\-\+\(\)\s]{10,20}$/.test(phone.value)) {
        showError(phone, 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Validate quantity
    if (quantity && quantity.value === '') {
        showError(quantity, 'Please select a quantity');
        isValid = false;
    }
    
    // Validate date (if future date is required)
    if (date && date.value) {
        const selectedDate = new Date(date.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showError(date, 'Please select a future date');
            isValid = false;
        }
    }
    
    return isValid;
}

function showError(input, message) {
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    error.style.color = '#ff4444';
    error.style.fontSize = '0.8rem';
    error.style.marginTop = '0.25rem';
    
    input.parentNode.insertBefore(error, input.nextSibling);
    input.classList.add('error');
    
    // Remove error class when user starts typing
    input.addEventListener('input', function() {
        input.classList.remove('error');
        if (error.parentNode) {
            error.parentNode.removeChild(error);
        }
    }, { once: true });
}
