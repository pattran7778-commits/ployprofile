/* ============================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   Main interactivity and animations
   ============================================ */

// ============================================
// DOM ELEMENTS
// ============================================
const loadingScreen = document.getElementById('loadingScreen');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const backToTopBtn = document.getElementById('backToTop');
const modal = document.getElementById('projectModal');
const closeBtn = document.querySelector('.close');
const projectCards = document.querySelectorAll('.project-card');
const popButtons = document.querySelectorAll('.pop-btn');

// ============================================
// LOADING SCREEN
// ============================================
// Hide loading screen after 2 seconds
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
    }, 2000);
});

// ============================================
// SMOOTH SCROLLING & NAVIGATION
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Close mobile menu if open
            if (navLinks && navLinks.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
            
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (navLinks) navLinks.classList.remove('active');
    });
});

// ============================================
// BACK TO TOP BUTTON
// ============================================
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// PROJECT MODAL - DETAILS
// ============================================
const projectDetails = {
    1: {
        title: "Video Marketing Campaign",
        description: "Created and edited multiple promotional videos for social media marketing campaigns. Worked with various video editing techniques to enhance visual storytelling and engagement.",
        details: "<strong>Tools Used:</strong> CapCut, Video Editing Software<br><strong>Tasks:</strong> Video Shooting, Editing, Effects, Transitions, Color Correction<br><strong>Result:</strong> High-engagement social media content with thousands of views"
    },
    2: {
        title: "Graphic Design & Infographics",
        description: "Designed professional graphics and infographics for marketing materials. Created visually appealing designs for posters, advertisements, and promotional materials.",
        details: "<strong>Tools Used:</strong> Canva, Adobe Design Software<br><strong>Tasks:</strong> Layout Design, Typography, Color Theory, Brand Guidelines<br><strong>Result:</strong> Cohesive brand visual identity across all platforms"
    },
    3: {
        title: "Product Photography",
        description: "Produced professional product photos and event photography for various clients. Edited and enhanced images for marketing and promotional purposes.",
        details: "<strong>Tools Used:</strong> Camera, Photoshop<br><strong>Tasks:</strong> Photography, Image Editing, Color Correction, Retouching<br><strong>Result:</strong> High-quality marketing assets for e-commerce and social media"
    },
    4: {
        title: "Event Live Stream",
        description: "Coordinated and produced live streaming events with technical support. Managed camera angles, transitions, and real-time operations for smooth broadcasts.",
        details: "<strong>Tools Used:</strong> Live Streaming Software, Camera Equipment<br><strong>Tasks:</strong> Production, Technical Support, Real-time Management<br><strong>Result:</strong> Successful live event broadcast reaching hundreds of viewers"
    },
    5: {
        title: "Brand Identity Design",
        description: "Created comprehensive brand identity including logos, color schemes, and visual guidelines. Ensured consistency across all brand touchpoints.",
        details: "<strong>Tools Used:</strong> Adobe Illustrator, Design Software<br><strong>Tasks:</strong> Logo Design, Vector Creation, Brand Guidelines Development<br><strong>Result:</strong> Professional, cohesive brand identity ready for market"
    },
    6: {
        title: "Multimedia Content",
        description: "Produced various multimedia projects combining video, graphics, and creative content for different platforms. Each project tailored to specific audience needs.",
        details: "<strong>Tools Used:</strong> Multiple Tools (CapCut, Canva, Photoshop)<br><strong>Tasks:</strong> Creative Direction, Content Creation, Post-Production<br><strong>Result:</strong> Diverse creative portfolio showcasing versatility"
    }
};

// Project Card Click Handler
projectCards.forEach(card => {
    card.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        const details = projectDetails[projectId];
        
        if (details) {
            document.getElementById('modalTitle').textContent = details.title;
            document.getElementById('modalDescription').textContent = details.description;
            document.getElementById('modalDetails').innerHTML = details.details;
            
            modal.style.display = 'block';
        }
    });
});

// Modal Close Handler
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        modal.style.display = 'none';
    }
});

// ============================================
// INTERSECTION OBSERVER - FADE IN ON SCROLL
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll(
    '.about-card, .experience-card, .gallery-item, .timeline-item, ' +
    '.contact-card, .achievement-card, .language-card, .attribute-item'
).forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================================
// SKILL BARS ANIMATION
// ============================================
const skillBars = document.querySelectorAll('.skill-bar-fill');

const observerSkills = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fillWidth 1.5s ease forwards';
            observerSkills.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

skillBars.forEach(bar => observerSkills.observe(bar));

// ============================================
// POP BUTTON ANIMATIONS
// ============================================
popButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'bounce 0.6s ease';
        }, 10);
    });
});

// Add bounce animation
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        25% { transform: translateY(-10px); }
        50% { transform: translateY(0); }
        75% { transform: translateY(-5px); }
    }
`;
document.head.appendChild(style);

// ============================================
// PARALLAX EFFECT FOR DECORATIONS
// ============================================
window.addEventListener('scroll', () => {
    const decorations = document.querySelectorAll('.star, .sticker');
    decorations.forEach((el, index) => {
        const scrollY = window.pageYOffset;
        const speed = 0.5 + (index * 0.1);
        el.style.transform = `translateY(${scrollY * speed}px)`;
    });
});

// ============================================
// DYNAMIC YEAR IN FOOTER
// ============================================
const currentYear = new Date().getFullYear();
document.querySelectorAll('footer p').forEach(el => {
    if (el.textContent.includes('2024-2026')) {
        el.textContent = el.textContent.replace('2024-2026', `2024-${currentYear}`);
    }
});

// ============================================
// FORM VALIDATION HELPER (for future contact form)
// ============================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ============================================
// RIPPLE EFFECT ON CONTACT LINKS
// ============================================
document.querySelectorAll('.contact-card[href]').forEach(link => {
    link.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        pointer-events: none;
        animation: rippleAnimate 0.6s ease-out;
        transform: scale(0);
    }
    
    @keyframes rippleAnimate {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ============================================
// SMOOTH PAGE LOAD
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎉 Welcome to Ploy Creative Portfolio!');
    console.log('📸 Click on project cards to see details');
    console.log('💌 Feel free to reach out via contact section');
});

// ============================================
// SCROLL INDICATOR
// ============================================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const isVisible = sectionTop < window.innerHeight * 0.5;
        
        if (isVisible && !section.classList.contains('revealed')) {
            section.classList.add('revealed');
        }
    });
});

// ============================================
// PREVENT CONTEXT MENU ON IMAGES (Optional)
// ============================================
document.querySelectorAll('.gallery-image, .profile-image').forEach(el => {
    el.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });
});

// ============================================
// ACCESSIBILITY ENHANCEMENT
// ============================================
// Add keyboard navigation for modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
    }
});

// ============================================
// INIT LOG
// ============================================
console.log(`
╔══════════════════════════════════════╗
║   Ploy Creative Portfolio            ║
║   ✨ Vintage + Modern Design ✨     ║
║   Contact: ploy.pattranit7@gmail.com║
║   Phone: 096-220-3313               ║
╚══════════════════════════════════════╝
`);
