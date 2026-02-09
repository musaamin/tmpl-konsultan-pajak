// Contact Form Handler
document.addEventListener('alpine:init', () => {
    Alpine.data('contactForm', () => ({
        form: {
            name: '',
            phone: '',
            email: '',
            service: '',
            message: ''
        },
        loading: false,
        
        submitForm() {
            this.loading = true;
            
            // Validate phone number
            if (!this.form.phone) {
                alert('Nomor WhatsApp wajib diisi!');
                this.loading = false;
                return;
            }
            
            // Format phone number
            let phone = this.form.phone.replace(/\D/g, '');
            if (phone.startsWith('0')) {
                phone = '62' + phone.substring(1);
            } else if (!phone.startsWith('62')) {
                phone = '62' + phone;
            }
            
            // Build WhatsApp message
            let message = `*Konsultasi Pajak - Mitra Pajak Indonesia*\n\n`;
            message += `*Nama:* ${this.form.name}\n`;
            message += `*No. WhatsApp:* ${this.form.phone}\n`;
            
            if (this.form.email) {
                message += `*Email:* ${this.form.email}\n`;
            }
            
            if (this.form.service) {
                message += `*Layanan yang Dibutuhkan:* ${this.form.service}\n`;
            }
            
            message += `\n*Pesan:*\n${this.form.message}\n\n`;
            message += `---\nTerima kasih.`;
            
            // Encode message for URL
            const encodedMessage = encodeURIComponent(message);
            
            // WhatsApp API URL
            const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
            
            // Simulate loading delay
            setTimeout(() => {
                this.loading = false;
                
                // Open WhatsApp
                window.open(whatsappUrl, '_blank');
                
                // Reset form
                this.form = {
                    name: '',
                    phone: '',
                    email: '',
                    service: '',
                    message: ''
                };
            }, 500);
        }
    }));
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Height of fixed navbar
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
        navbar.classList.remove('navbar-transparent');
    } else {
        navbar.classList.add('navbar-transparent');
        navbar.classList.remove('navbar-scrolled');
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements with animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .team-card');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
});

// Form validation helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[0-9]{10,15}$/;
    return re.test(phone.replace(/\D/g, ''));
}
