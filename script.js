// --- Mobile Menu Toggle ---
const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });
}

// --- Sticky Navbar ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Active Link Highlight ---
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links li a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// --- Typing Animation (Hero Section) ---
const textArray = ["Software Engineer", "Full Stack Developer", "Odoo Expert"];
const typingTextElement = document.getElementById('typing-text');
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentText = textArray[textIndex];

    if (isDeleting) {
        typingTextElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = 100;
    if (isDeleting) typeSpeed /= 2;

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 500; // Pause before typing new word
    }

    setTimeout(type, typeSpeed);
}

// Start typing animation
if (typingTextElement) {
    setTimeout(type, 1000);
}

// --- Scroll Reveal Animations using Intersection Observer ---
const revealElements = document.querySelectorAll('.scroll-reveal');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: stop observing once revealed
            // observer.unobserve(entry.target);
        }
    });
}, {
    root: null,
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => revealObserver.observe(el));

// --- Magnetic Button Effect ---
const magneticButtons = document.querySelectorAll('.magnetic');

magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', function (e) {
        const position = btn.getBoundingClientRect();
        // Use clientX/clientY to be relative to the viewport like getBoundingClientRect
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;

        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
        btn.style.transition = 'none'; // Remove CSS transition lag while moving
    });

    btn.addEventListener('mouseout', function (e) {
        btn.style.transform = `translate(0px, 0px)`;
        btn.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)'; // Smooth spring back
    });
});

// --- Smooth Scrolling for Anchor Links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Offset for sticky header
                behavior: 'smooth'
            });
        }
    });
});

/* =========================================================
   PREMIUM MOTION LAYER
   ========================================================= */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover)').matches;

// --- Scroll progress bar + timeline fill ---
const progressBar = document.querySelector('.scroll-progress');
const timeline = document.querySelector('.timeline-container');
function onScrollFx() {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progressBar && max > 0) progressBar.style.transform = `scaleX(${scrollY / max})`;
    if (timeline) {
        const r = timeline.getBoundingClientRect();
        const pct = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
        timeline.querySelector('.timeline-line').style.setProperty('--progress', pct * 100 + '%');
    }
}
window.addEventListener('scroll', onScrollFx, { passive: true });
onScrollFx();

// --- Cursor spotlight + panel spotlight ---
const glow = document.querySelector('.cursor-glow');
if (glow && finePointer && !reduceMotion) {
    window.addEventListener('mousemove', e => {
        glow.style.opacity = 1;
        glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
}
document.querySelectorAll('.glass-panel').forEach(p => {
    p.addEventListener('mousemove', e => {
        const r = p.getBoundingClientRect();
        p.style.setProperty('--mx', e.clientX - r.left + 'px');
        p.style.setProperty('--my', e.clientY - r.top + 'px');
    });
});

// --- Stagger index for skill items ---
document.querySelectorAll('.skill-items').forEach(list =>
    [...list.children].forEach((el, i) => el.style.setProperty('--i', i)));

// --- Animated stat counters ---
const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target, end = +el.dataset.count, suffix = el.dataset.suffix || '';
        counterObserver.unobserve(el);
        if (reduceMotion) { el.textContent = end + suffix; return; }
        const start = performance.now(), dur = 1600;
        (function tick(now) {
            const t = Math.min(1, (now - start) / dur);
            el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3))) + suffix;
            if (t < 1) requestAnimationFrame(tick);
        })(start);
    });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// --- 3D tilt on project cards ---
if (finePointer && !reduceMotion) {
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transition = 'transform .1s linear, box-shadow .3s';
            card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-8px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1), box-shadow .3s';
            card.style.transform = '';
        });
    });
}

// --- Hero particle network ---
(function heroParticles() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext('2d');
    let w, h, dots = [], mouse = { x: -999, y: -999 }, running = true;

    function resize() {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        w = canvas.clientWidth; h = canvas.clientHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.min(70, Math.floor(w * h / 14000));
        dots = Array.from({ length: n }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
        }));
    }
    resize();
    window.addEventListener('resize', resize);
    canvas.parentElement.addEventListener('mousemove', e => {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) draw(); }).observe(canvas);

    function draw() {
        if (!running) return;
        ctx.clearRect(0, 0, w, h);
        dots.forEach((a, i) => {
            a.x += a.vx; a.y += a.vy;
            if (a.x < 0 || a.x > w) a.vx *= -1;
            if (a.y < 0 || a.y > h) a.vy *= -1;
            const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
            if (dm < 140) { a.x += (a.x - mouse.x) * 0.02; a.y += (a.y - mouse.y) * 0.02; }
            ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, 6.283);
            ctx.fillStyle = 'rgba(147,197,253,.8)'; ctx.fill();
            for (let j = i + 1; j < dots.length; j++) {
                const b = dots[j], d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < 130) {
                    ctx.strokeStyle = `rgba(139,92,246,${(1 - d / 130) * 0.45})`;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                }
            }
        });
        requestAnimationFrame(draw);
    }
    draw();
})();

/* --- Engineer theme: git-style commits + repo paths --- */
document.querySelectorAll('.timeline-item .timeline-content').forEach((box, i) => {
    const hashes = ['3f9a2c1', 'b81d04e', 'a7c55f9'];
    const line = document.createElement('div');
    line.className = 'commit-line';
    line.innerHTML = `commit ${hashes[i] || 'c0ffee1'}` + (i === 0 ? ' <span class="head">(HEAD → <span class="br">main</span>)</span>' : '');
    box.prepend(line);
});
document.querySelectorAll('.project-card .project-info').forEach(info => {
    const slug = info.querySelector('h3').textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const path = document.createElement('div');
    path.className = 'repo-path';
    path.textContent = `~/projects/${slug}`;
    info.prepend(path);
});
