/**
 * Project: π - Custom Interactions
 */

// 1. Particle Background (Dust Particles)
const initParticles = () => {
    const hero = document.querySelector('.hero');
    const particleCount = 60;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'dust-particle';
        
        // Random placement
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 3;
        const delay = Math.random() * 10;
        const duration = 10 + Math.random() * 20;

        Object.assign(particle.style, {
            position: 'absolute',
            left: `${x}%`,
            top: `${y}%`,
            width: `${size}px`,
            height: `${size}px`,
            background: 'rgba(255, 0, 0, 0.4)',
            borderRadius: '50%',
            pointerEvents: 'none',
            opacity: '0',
            animation: `floatAround ${duration}s infinite linear ${delay}s`
        });

        hero.appendChild(particle);
    }
};

// Keyframes for the particles injected via JS
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes floatAround {
    0% { transform: translateY(0) translateX(0); opacity: 0; }
    20% { opacity: 0.6; }
    80% { opacity: 0.6; }
    100% { transform: translateY(-200px) translateX(50px); opacity: 0; }
}`;
document.head.appendChild(styleSheet);

// 2. Reveal Sections on Scroll (Intersection Observer)
const revealOnScroll = () => {
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.add('reveal-init');
        observer.observe(section);
    });
};

// Add reveal CSS logic via JS
const revealStyles = document.createElement("style");
revealStyles.innerText = `
.reveal-init {
    opacity: 0;
    transform: translateY(40px);
    transition: all 1s ease-out;
}
.is-visible {
    opacity: 1;
    transform: translateY(0);
}`;
document.head.appendChild(revealStyles);

// 3. Smooth Scroll for Nav Links
const enableSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
};

// 4. Chapter Completion Progress Tracker
const updateProgress = () => {
    const progressEl = document.getElementById('rift-progress');
    const cards = document.querySelectorAll('.chapter-card[href*="chapter"]');
    if (!progressEl || !cards.length) return;

    let solved = 0;
    cards.forEach((card, idx) => {
        const ch = idx + 1;
        try {
            if (localStorage.getItem(`projectpi_ch${ch}_solved`) === '1') {
                solved++;
                card.classList.add('is-solved');
            }
        } catch (e) {}
    });
    progressEl.textContent = `${solved} / 7 Sutras Decoded`;
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    revealOnScroll();
    enableSmoothScroll();
    updateProgress();
});