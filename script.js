document.addEventListener('DOMContentLoaded', () => {
    // Anti-gravity Snow Effect
    const canvas = document.getElementById('snow-canvas');
    const ctx = canvas.getContext('2d');

    let width, height;
    let particles = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    function createParticle() {
        return {
            x: Math.random() * width,
            y: height + Math.random() * 20, // Start slightly below screen
            vx: (Math.random() - 0.5) * 0.5, // Slow horizontal drift
            vy: -(Math.random() * 0.5 + 0.2), // Slow upward movement (anti-gravity)
            size: Math.random() * 2 + 1,
            opacity: Math.random() * 0.3 + 0.1 // Subtle opacity
        };
    }

    function initParticles() {
        resize();
        particles = [];
        const particleCount = width < 768 ? 30 : 60; // Fewer particles on mobile
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                ...createParticle(),
                y: Math.random() * height // Start randomly on screen initially
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'; // White snow

        particles.forEach((p, index) => {
            ctx.beginPath();
            ctx.globalAlpha = p.opacity;
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            // Update position
            p.x += p.vx;
            p.y += p.vy;

            // Horizontal oscillation
            p.x += Math.sin(p.y * 0.01) * 0.1;

            // Reset if off screen (top)
            if (p.y < -10) {
                particles[index] = createParticle();
            }
        });

        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => {
        resize();
        initParticles(); // Re-init to adjust count/positions
    });

    initParticles();
    draw();

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add fade-in animation class to sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
});
