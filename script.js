// Mobile Navigation Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileToggle.querySelector('i').classList.toggle('fa-bars');
    mobileToggle.querySelector('i').classList.toggle('fa-times');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.querySelector('i').classList.remove('fa-times');
        mobileToggle.querySelector('i').classList.add('fa-bars');
    });
});

// Header scroll effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Update active nav link based on scroll position
    const sections = document.querySelectorAll('section');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Appointment Form Submission
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('appointment-name').value;
        const phone = document.getElementById('appointment-phone').value;
        const service = document.getElementById('appointment-service').value;
        const date = document.getElementById('appointment-date').value;
        
        // Show confirmation with animation
        const submitButton = bookingForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            // Format date for display
            const formattedDate = new Date(date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            // Show success message
            alert(`✅ Appointment Request Received!\n\nThank you ${name}!\n\nWe have received your booking request for:\n• Service: ${service}\n• Date: ${formattedDate}\n• Phone: ${phone}\n\nWe will call you within 1 hour to confirm your appointment.\n\nClinic: Olea Aesthetic & Dental\nLocation: Fortune Towers, JLT\nPhone: +971 58 168 3121`);
            
            // Reset form
            bookingForm.reset();
            
            // Reset button
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            
            // Reset date to tomorrow
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            const tomorrowFormatted = tomorrow.toISOString().split('T')[0];
            document.getElementById('appointment-date').value = tomorrowFormatted;
        }, 1500);
    });
}

// Set minimum date for appointment (tomorrow)
const dateInput = document.getElementById('appointment-date');
if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowFormatted = tomorrow.toISOString().split('T')[0];
    
    dateInput.setAttribute('min', tomorrowFormatted);
    dateInput.value = tomorrowFormatted;
}

// Set current year in footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#') return;
        
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Scroll to target
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements to animate
document.querySelectorAll('.service-card, .tech-feature, .testimonial-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Add loading animation to hero section
    const heroElements = document.querySelectorAll('.hero-text, .hero-image');
    heroElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Set up service cards hover effect
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Initialize Google Maps iframe resize on window resize
    window.addEventListener('resize', function() {
        const mapIframe = document.querySelector('iframe');
        if (mapIframe) {
            // Trigger a small delay for smooth resize
            setTimeout(() => {
                mapIframe.style.height = '450px';
            }, 100);
        }
    });
});

// Call button animation
const callButton = document.querySelector('.call-button');
if (callButton) {
    callButton.addEventListener('mouseenter', function() {
        this.querySelector('i').style.transform = 'rotate(15deg)';
    });
    
    callButton.addEventListener('mouseleave', function() {
        this.querySelector('i').style.transform = 'rotate(0deg)';
    });
}

// WhatsApp float button animation
const whatsappFloat = document.querySelector('.whatsapp-float');
if (whatsappFloat) {
    setInterval(() => {
        whatsappFloat.style.transform = 'scale(1.05)';
        setTimeout(() => {
            whatsappFloat.style.transform = 'scale(1)';
        }, 300);
    }, 5000);
}