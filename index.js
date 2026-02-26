// --- KODE PARALLAX ASLI (TIDAK DIUBAH) ---
let bg = document.getElementById("bg");
let moon = document.getElementById("moon");
let mountain = document.getElementById("mountain");
let road = document.getElementById("road");
let text = document.getElementById("text");

window.addEventListener("scroll", function () {
    var value = window.scrollY; // Get scroll position
    // Calculate new positions based on scroll value
    bg.style.top = value * 0.5 + "px"; // Moves at 50% speed
    moon.style.left = -value * 0.5 + "px"; // Moves left at 50% speed
    mountain.style.top = -value * 0.15 + "px"; // Moves up slowly (15% speed)
    road.style.top = value * 0.15 + "px"; // Moves down slowly (15% speed)
    text.style.top = value * 1 + "px"; // Moves at 100% speed

    // --- LOGIKA NAVBAR ---
    const navbar = document.getElementById('main-nav');
    const heroHeight = document.querySelector('.parallax-container').offsetHeight;
    
    if (value > heroHeight - 100) {
        navbar.style.transform = 'translateY(-100%)';
        navbar.style.opacity = '0';
    } else {
        navbar.style.transform = 'translateY(0)';
        navbar.style.opacity = '1';
    }
});
// --- AKHIR KODE PARALLAX ASLI ---

// 1. Fireflies (Kunang-kunang)
const particlesContainer = document.getElementById('particles');
if (particlesContainer) {
    for (let i = 0; i < 40; i++) {
        const firefly = document.createElement('div');
        firefly.classList.add('firefly');
        firefly.style.left = Math.random() * 100 + '%';
        firefly.style.top = Math.random() * 100 + '%';
        firefly.style.animationDuration = (Math.random() * 10 + 7) + 's';
        firefly.style.animationDelay = (Math.random() * 5) + 's';
        particlesContainer.appendChild(firefly);
    }
}

// 4. FAQ Accordion Logic
const faqBtns = document.querySelectorAll('.faq-btn');

faqBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const content = btn.nextElementSibling;
        const icon = btn.querySelector('i');
        
        // Toggle Active Class for Content
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
            icon.style.transform = 'rotate(0deg)';
        } else {
            // Close other open accordions
            document.querySelectorAll('.faq-content').forEach(c => c.style.maxHeight = null);
            document.querySelectorAll('.faq-btn i').forEach(i => i.style.transform = 'rotate(0deg)');
            
            content.style.maxHeight = content.scrollHeight + "px";
            icon.style.transform = 'rotate(45deg)';
        }
    });
});

// 5. Scroll Reveal Animation (Intersection Observer)
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// 4. Accordion Logic
const accordionHeaders = document.querySelectorAll('.accordion-header');
accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all items
        document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
        
        // Open if not active
        if (!isActive) item.classList.add('active');
    });
});

// 5. Gallery Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const galleryImages = document.querySelectorAll('.gallery-item img');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        if(lightbox && lightboxImg) {
            lightbox.style.display = 'flex';
            lightboxImg.src = img.src;
        }
    });
});

const closeBtn = document.querySelector('.close-lightbox');
if(closeBtn) {
    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });
}

if(lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) lightbox.style.display = 'none';
    });
}
