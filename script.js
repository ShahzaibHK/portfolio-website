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
    document.querySelectorAll('.project-card, .skill-group, .stat-card:not(.feature-card), .edu-card, .cert-card, .timeline-content').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const k = r.width > 500 ? 4 : 10;
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transition = 'transform .1s linear, box-shadow .3s';
            card.style.transform = `perspective(900px) rotateY(${x * k}deg) rotateX(${-y * k}deg) translateY(-8px)`;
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
    if (!canvas || reduceMotion || window.THREE) return;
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

// --- Netlify Contact Form (AJAX submit) ---
const contactForm = document.querySelector('form[name="contact"]');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const btnText = btn.querySelector('.btn-text');
        const originalHTML = btnText.innerHTML;
        btnText.textContent = 'Sending...';
        btn.disabled = true;

        try {
            const res = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(new FormData(contactForm)).toString()
            });
            if (res.ok) {
                btnText.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
                contactForm.reset();
            } else {
                btnText.textContent = 'Failed — Try Again';
            }
        } catch {
            btnText.textContent = 'Failed — Try Again';
        } finally {
            setTimeout(() => {
                btnText.innerHTML = originalHTML;
                btn.disabled = false;
            }, 3500);
        }
    });
}

/* =========================================================
   3D LAYER: WebGL hero scene + tilting code window
   ========================================================= */
(function hero3D() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || !window.THREE) return;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); }
    catch (e) { canvas.style.display = 'none'; return; }

    const hero = canvas.parentElement, anchor = hero.querySelector('.hero-visual');
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 9;
    const rig = new THREE.Group();
    scene.add(rig);

    const BLUE = 0x3b82f6, PURPLE = 0x8b5cf6, CYAN = 0x22d3ee;
    scene.add(new THREE.AmbientLight(0x6366f1, 0.7));
    const l1 = new THREE.PointLight(0x60a5fa, 2.2, 40); l1.position.set(5, 5, 6);
    const l2 = new THREE.PointLight(0xa78bfa, 1.6, 40); l2.position.set(-5, -3, 4);
    scene.add(l1, l2);

    // Core: solid faceted crystal wrapped in a wireframe shell, two orbit rings
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1),
        new THREE.MeshStandardMaterial({ color: 0x111a33, metalness: 0.7, roughness: 0.25, flatShading: true }));
    const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(2.15, 1),
        new THREE.MeshBasicMaterial({ color: BLUE, wireframe: true, transparent: true, opacity: 0.5 }));
    const rings = [2.9, 3.5].map((r, i) => {
        const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.016, 8, 140),
            new THREE.MeshBasicMaterial({ color: i ? CYAN : PURPLE, transparent: true, opacity: 0.75 }));
        m.rotation.set(1.2 + i * 0.5, i * 0.7, 0);
        return m;
    });
    rig.add(core, shell, ...rings);

    // Orbiting code "blocks"
    const pivots = [];
    for (let i = 0; i < 8; i++) {
        const pivot = new THREE.Group();
        pivot.rotation.set(Math.random() * 3, Math.random() * 3, 0);
        const s = 0.2 + Math.random() * 0.22, col = i % 2 ? PURPLE : BLUE;
        const cube = new THREE.Mesh(new THREE.BoxGeometry(s, s, s),
            new THREE.MeshStandardMaterial({ color: col, metalness: 0.5, roughness: 0.3, emissive: col, emissiveIntensity: 0.4 }));
        cube.position.x = 3.1 + Math.random() * 1.1;
        pivot.add(cube);
        pivot.userData.speed = 0.003 + Math.random() * 0.006;
        rig.add(pivot); pivots.push(pivot);
    }

    // Depth particles
    const N = 450, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - .5) * 26; pos[i * 3 + 1] = (Math.random() - .5) * 14; pos[i * 3 + 2] = (Math.random() - .5) * 12; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.045, transparent: true, opacity: 0.8 }));
    scene.add(stars);

    // Place the object behind the code window
    function resize() {
        const w = hero.clientWidth, h = hero.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h; camera.updateProjectionMatrix();
        const hh = Math.tan(22.5 * Math.PI / 180) * camera.position.z, hw = hh * camera.aspect;
        const hr = hero.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
        const cx = (ar.left + ar.width / 2 - hr.left) / w, cy = (ar.top + ar.height / 2 - hr.top) / h;
        rig.position.set((cx * 2 - 1) * hw, -(cy * 2 - 1) * hh, 0);
        rig.scale.setScalar(Math.max(0.55, Math.min(1, w / 1000)));
        if (reduceMotion) renderer.render(scene, camera);
    }
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('load', resize);

    let mx = 0, my = 0, running = true, looping = false;
    hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        mx = (e.clientX - r.left) / r.width - 0.5;
        my = (e.clientY - r.top) / r.height - 0.5;
    });

    function loop() {
        if (!running) { looping = false; return; }
        core.rotation.x += 0.004; core.rotation.y += 0.006;
        shell.rotation.x -= 0.003; shell.rotation.y -= 0.004;
        rings[0].rotation.z += 0.004; rings[1].rotation.z -= 0.003;
        pivots.forEach(p => { p.rotation.y += p.userData.speed; p.children[0].rotation.x += 0.02; });
        stars.rotation.y += 0.0005;
        stars.position.y = scrollY * 0.004;                       // scroll parallax
        rig.rotation.y += (mx * 0.9 - rig.rotation.y) * 0.05;     // mouse parallax
        rig.rotation.x += (my * 0.6 - rig.rotation.x) * 0.05;
        renderer.render(scene, camera);
        requestAnimationFrame(loop);
    }
    function start() { if (!looping && !reduceMotion) { looping = true; loop(); } }
    new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) start(); }).observe(hero);
    start();
})();

// --- Code window follows the mouse in 3D ---
(function tiltCodeWindow() {
    const hero = document.querySelector('.hero'), win = document.querySelector('.code-window');
    if (!hero || !win || !finePointer || reduceMotion) return;
    hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        win.style.setProperty('--ry', (-12 + x * 16) + 'deg');
        win.style.setProperty('--rx', (5 - y * 12) + 'deg');
    });
    hero.addEventListener('mouseleave', () => { win.style.removeProperty('--ry'); win.style.removeProperty('--rx'); });
})();
