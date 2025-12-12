// ===== Three.js 3D Background =====
function init3DBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create floating geometric shapes
    const geometries = [];
    const materials = [];
    const meshes = [];

    // Icosahedrons
    for (let i = 0; i < 15; i++) {
        const geometry = new THREE.IcosahedronGeometry(Math.random() * 0.5 + 0.2, 0);
        const material = new THREE.MeshBasicMaterial({
            color: Math.random() > 0.5 ? 0xC9A227 : 0x00D4FF,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });
        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.x = (Math.random() - 0.5) * 20;
        mesh.position.y = (Math.random() - 0.5) * 20;
        mesh.position.z = (Math.random() - 0.5) * 20;

        mesh.userData = {
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.02,
                y: (Math.random() - 0.5) * 0.02,
                z: (Math.random() - 0.5) * 0.02
            },
            floatSpeed: Math.random() * 0.5 + 0.5,
            floatAmplitude: Math.random() * 2 + 1,
            originalY: mesh.position.y
        };

        geometries.push(geometry);
        materials.push(material);
        meshes.push(mesh);
        scene.add(mesh);
    }

    // Torus knots
    for (let i = 0; i < 5; i++) {
        const geometry = new THREE.TorusKnotGeometry(0.3, 0.1, 64, 8);
        const material = new THREE.MeshBasicMaterial({
            color: 0x8B5CF6,
            wireframe: true,
            transparent: true,
            opacity: 0.2
        });
        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.x = (Math.random() - 0.5) * 15;
        mesh.position.y = (Math.random() - 0.5) * 15;
        mesh.position.z = (Math.random() - 0.5) * 15;

        mesh.userData = {
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.01,
                y: (Math.random() - 0.5) * 0.01,
                z: (Math.random() - 0.5) * 0.01
            },
            floatSpeed: Math.random() * 0.3 + 0.3,
            floatAmplitude: Math.random() * 1.5 + 0.5,
            originalY: mesh.position.y
        };

        geometries.push(geometry);
        materials.push(material);
        meshes.push(mesh);
        scene.add(mesh);
    }

    // Octahedrons
    for (let i = 0; i < 10; i++) {
        const geometry = new THREE.OctahedronGeometry(Math.random() * 0.4 + 0.2, 0);
        const material = new THREE.MeshBasicMaterial({
            color: 0xC9A227,
            wireframe: true,
            transparent: true,
            opacity: 0.25
        });
        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.x = (Math.random() - 0.5) * 18;
        mesh.position.y = (Math.random() - 0.5) * 18;
        mesh.position.z = (Math.random() - 0.5) * 18;

        mesh.userData = {
            rotationSpeed: {
                x: (Math.random() - 0.5) * 0.015,
                y: (Math.random() - 0.5) * 0.015,
                z: (Math.random() - 0.5) * 0.015
            },
            floatSpeed: Math.random() * 0.4 + 0.4,
            floatAmplitude: Math.random() * 1.5 + 1,
            originalY: mesh.position.y
        };

        geometries.push(geometry);
        materials.push(material);
        meshes.push(mesh);
        scene.add(mesh);
    }

    // Particles
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 500;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 50;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
        color: 0xC9A227,
        size: 0.05,
        transparent: true,
        opacity: 0.6
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    camera.position.z = 8;

    // Mouse movement effect
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    document.addEventListener('mousemove', (e) => {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Animation loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();

        // Smooth mouse follow
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        // Animate meshes
        meshes.forEach(mesh => {
            mesh.rotation.x += mesh.userData.rotationSpeed.x;
            mesh.rotation.y += mesh.userData.rotationSpeed.y;
            mesh.rotation.z += mesh.userData.rotationSpeed.z;

            mesh.position.y = mesh.userData.originalY +
                Math.sin(elapsedTime * mesh.userData.floatSpeed) * mesh.userData.floatAmplitude;
        });

        // Rotate particles
        particles.rotation.y = elapsedTime * 0.05;
        particles.rotation.x = elapsedTime * 0.02;

        // Camera follows mouse
        camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
        camera.position.y += (-mouseY * 2 - camera.position.y) * 0.02;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// ===== Particles Animation =====
function createParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;

    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
});

// ===== Mobile Menu Toggle =====
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
});

// ===== Typewriter Effect =====
const typewriterElement = document.getElementById('typewriter');
const words = ['Full Stack Developer', 'Python Expert', 'AI Enthusiast', 'Cyber Security Graduate'];
let wordIndex = 0, charIndex = 0, isDeleting = false;

function typeWriter() {
    if (!typewriterElement) return;

    const currentWord = words[wordIndex];
    if (isDeleting) {
        typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    let typeSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }
    setTimeout(typeWriter, typeSpeed);
}

// ===== Counter Animation =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000, step = target / (duration / 16);
        let current = 0;
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        updateCounter();
    });
}

// ===== Skills Animation =====
function animateSkills() {
    const skillCards = document.querySelectorAll('.skill-card-3d');
    const skillSection = document.querySelector('.skills');

    if (!skillSection) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('visible');
                        const progress = card.querySelector('.skill-progress-3d');
                        if (progress) {
                            const progressValue = progress.getAttribute('data-progress');
                            progress.style.width = progressValue + '%';
                        }
                    }, index * 150);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    observer.observe(skillSection);
}

// ===== Stats Animation on Scroll =====
function initStatsAnimation() {
    const statsSection = document.querySelector('.stats-3d');
    let animated = false;

    if (!statsSection) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

// ===== 3D Tilt Effect =====
function initTiltEffect() {
    const tiltElements = document.querySelectorAll('[data-tilt]');

    tiltElements.forEach(element => {
        const maxTilt = element.dataset.tiltMax ? parseFloat(element.dataset.tiltMax) : 10;
        const scale = element.dataset.tiltScale ? parseFloat(element.dataset.tiltScale) : 1;
        const glare = element.dataset.tiltGlare !== undefined;

        // Create glare element if needed
        if (glare) {
            const glareEl = document.createElement('div');
            glareEl.className = 'tilt-glare';
            glareEl.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                background: linear-gradient(
                    135deg,
                    rgba(255, 255, 255, 0) 0%,
                    rgba(255, 255, 255, 0.1) 50%,
                    rgba(255, 255, 255, 0) 100%
                );
                opacity: 0;
                transition: opacity 0.3s ease;
                border-radius: inherit;
            `;
            element.style.position = 'relative';
            element.style.overflow = 'hidden';
            element.appendChild(glareEl);
        }

        element.addEventListener('mouseenter', () => {
            element.style.transition = 'transform 0.1s ease';
            if (glare) {
                const glareEl = element.querySelector('.tilt-glare');
                if (glareEl) glareEl.style.opacity = '1';
            }
        });

        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;

            const rotateX = (mouseY / (rect.height / 2)) * -maxTilt;
            const rotateY = (mouseX / (rect.width / 2)) * maxTilt;

            element.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale3d(${scale}, ${scale}, ${scale})
                translateZ(20px)
            `;

            // Update glare position
            if (glare) {
                const glareEl = element.querySelector('.tilt-glare');
                if (glareEl) {
                    const glareAngle = Math.atan2(mouseY, mouseX) * (180 / Math.PI) + 90;
                    glareEl.style.background = `
                        linear-gradient(
                            ${glareAngle}deg,
                            rgba(255, 255, 255, 0) 0%,
                            rgba(255, 255, 255, 0.15) 50%,
                            rgba(255, 255, 255, 0) 100%
                        )
                    `;
                }
            }
        });

        element.addEventListener('mouseleave', () => {
            element.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1) translateZ(0)';

            if (glare) {
                const glareEl = element.querySelector('.tilt-glare');
                if (glareEl) glareEl.style.opacity = '0';
            }
        });
    });
}

// ===== Form Handling =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn-submit');
        const originalContent = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Terkirim!';
            btn.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
            setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.style.background = '';
                btn.disabled = false;
                contactForm.reset();
            }, 2000);
        }, 1500);
    });
}

// ===== Smooth Scroll for Safari =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ===== Parallax Effect on Scroll =====
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        // Hero visual parallax
        const heroVisual = document.querySelector('.hero-visual');
        if (heroVisual && scrolled < window.innerHeight) {
            heroVisual.style.transform = `translateY(${scrolled * 0.3}px)`;
        }

        // Section parallax
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrolled > sectionTop - window.innerHeight && scrolled < sectionTop + sectionHeight) {
                const parallaxValue = (scrolled - sectionTop + window.innerHeight) * 0.1;
                section.style.backgroundPositionY = `${parallaxValue}px`;
            }
        });
    });
}

// ===== Scroll Reveal Animation =====
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.card-3d, .timeline-item, .project-card-3d, .skill-card-3d');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) translateZ(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px) translateZ(-30px)';
        element.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(element);
    });
}

// ===== Mouse Glow Effect =====
function initMouseGlow() {
    const glow = document.createElement('div');
    glow.className = 'mouse-glow';
    glow.style.cssText = `
        position: fixed;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(201, 162, 39, 0.15) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: -1;
        transform: translate(-50%, -50%);
        transition: opacity 0.3s ease;
        opacity: 0;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
        glow.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        glow.style.opacity = '0';
    });
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    init3DBackground();
    createParticles();
    typeWriter();
    animateSkills();
    initStatsAnimation();
    initTiltEffect();
    initParallax();
    initScrollReveal();
    initMouseGlow();
});
