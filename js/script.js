// ==================================
// 1. TYPING ANIMATION
// ==================================

const typingText = document.getElementById("typing-text");

const roles = [
    "Software Developer",
    "AI Enthusiast",
    "QA Tester",
    "Web Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 95);
}

typeEffect();


// ==================================
// 2. MOBILE NAVIGATION & SCROLL HEADER
// ==================================

const header = document.getElementById("header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 20);
    }
});

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}


// ==================================
// 3. ACTIVE NAVIGATION OBSERVER
// ==================================

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navigationLinks.forEach(link => link.classList.remove("active"));

            const activeLink = document.querySelector(
                `.nav-links a[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }
        }
    });
}, {
    threshold: 0.25
});

sections.forEach(section => observer.observe(section));


// ==================================
// 4. 3D PROFILE TILT & MOUSE SPOTLIGHT
// ==================================

const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const profileImage = document.getElementById("profile-tilt");
const spotlight = document.getElementById("mouse-spotlight");

if (isFinePointer) {
    window.addEventListener("mousemove", (e) => {
        if (spotlight) {
            spotlight.style.opacity = "1";
            spotlight.style.left = `${e.clientX}px`;
            spotlight.style.top = `${e.clientY}px`;
        }
    });

    if (profileImage) {
        profileImage.addEventListener("mousemove", (event) => {
            const rect = profileImage.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 14;
            const rotateX = (0.5 - (y / rect.height)) * 14;

            profileImage.style.transform =
                `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        profileImage.addEventListener("mouseleave", () => {
            profileImage.style.transform =
                "perspective(950px) rotateX(0deg) rotateY(0deg)";
        });
    }

    // Subtle magnetic pull on CTA buttons
    document.querySelectorAll(".magnetic").forEach(btn => {
        btn.addEventListener("mousemove", (e) => {
            const rect = btn.getBoundingClientRect();
            const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
            const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
            btn.style.transform = `translate(${dx}px, ${dy}px)`;
        });

        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "translate(0px, 0px)";
        });
    });
}


// ==================================
// 5. AMBIENT FLOATING PARTICLES
// ==================================

const canvas = document.getElementById("particle-canvas");
if (canvas) {
    const ctx = canvas.getContext("2d");
    let particles = [];
    const particleCount = 38;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticles() {
        particles = Array.from({ length: particleCount }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.8 + 0.6,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            color: Math.random() > 0.5 ? "rgba(167, 139, 250, 0.35)" : "rgba(96, 165, 250, 0.3)"
        }));
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
        });

        requestAnimationFrame(animateParticles);
    }

    resizeCanvas();
    createParticles();
    animateParticles();

    window.addEventListener("resize", () => {
        resizeCanvas();
        createParticles();
    });
}

// ==================================
// 6. SCROLL REVEAL & STAGGER OBSERVER
// ==================================

const revealElements = document.querySelectorAll(".reveal, .reveal-stagger");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14 }
    );

    revealElements.forEach(el => revealObserver.observe(el));
} else {
    revealElements.forEach(el => el.classList.add("visible"));
}


// ==================================
// 7. INTERACTIVE CARD SPOTLIGHT
// ==================================

document.querySelectorAll(".info-card, .timeline-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
});


// ==================================
// 8. EXPERIENCE TIMELINE SCROLL FILL
// ==================================

const timeline = document.getElementById("experience-timeline");
const timelineProgress = document.getElementById("timeline-progress");

function updateTimelineProgress() {
    if (!timeline || !timelineProgress) return;

    const rect = timeline.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const startPoint = windowHeight * 0.75;

    const scrolled = startPoint - rect.top;
    const percentage = Math.min(Math.max((scrolled / rect.height) * 100, 0), 100);

    timelineProgress.style.height = `${percentage}%`;
}

window.addEventListener("scroll", updateTimelineProgress, { passive: true });
updateTimelineProgress();


// ==================================
// 9. NEURAL NETWORK CANVAS (ABOUT BG)
// ==================================

const neuralCanvas = document.getElementById("neural-canvas");

if (neuralCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const nCtx = neuralCanvas.getContext("2d");
    let nodes = [];
    let pulses = [];
    const mouse = { x: null, y: null };

    function setupNeuralCanvas() {
        const section = neuralCanvas.parentElement;
        neuralCanvas.width = section.offsetWidth;
        neuralCanvas.height = section.offsetHeight;

        const nodeCount = Math.min(Math.floor((neuralCanvas.width * neuralCanvas.height) / 26000), 36);
        nodes = Array.from({ length: nodeCount }, () => ({
            x: Math.random() * neuralCanvas.width,
            y: Math.random() * neuralCanvas.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            radius: Math.random() * 2 + 1.5
        }));
    }

    neuralCanvas.parentElement.addEventListener("mousemove", (e) => {
        const rect = neuralCanvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    neuralCanvas.parentElement.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });

    function drawNeuralNetwork() {
        nCtx.clearRect(0, 0, neuralCanvas.width, neuralCanvas.height);
        const maxDist = 155;

        // Update & draw nodes
        nodes.forEach((node, i) => {
            node.x += node.vx;
            node.y += node.vy;

            if (node.x < 0 || node.x > neuralCanvas.width) node.vx *= -1;
            if (node.y < 0 || node.y > neuralCanvas.height) node.vy *= -1;

            // Connect nearby nodes (synapses)
            for (let j = i + 1; j < nodes.length; j++) {
                const other = nodes[j];
                const dx = node.x - other.x;
                const dy = node.y - other.y;
                const dist = Math.hypot(dx, dy);

                if (dist < maxDist) {
                    const alpha = (1 - dist / maxDist) * 0.25;
                    nCtx.beginPath();
                    nCtx.moveTo(node.x, node.y);
                    nCtx.lineTo(other.x, other.y);
                    nCtx.strokeStyle = `rgba(167, 139, 250, ${alpha})`;
                    nCtx.lineWidth = 1;
                    nCtx.stroke();

                    // Randomly fire a synaptic signal pulse along active connections
                    if (pulses.length < 10 && Math.random() < 0.0008) {
                        pulses.push({ from: node, to: other, progress: 0 });
                    }
                }
            }

            // Connect cursor to nearby neural nodes
            if (mouse.x !== null) {
                const mDist = Math.hypot(node.x - mouse.x, node.y - mouse.y);
                if (mDist < 180) {
                    nCtx.beginPath();
                    nCtx.moveTo(node.x, node.y);
                    nCtx.lineTo(mouse.x, mouse.y);
                    nCtx.strokeStyle = `rgba(96, 165, 250, ${(1 - mDist / 180) * 0.45})`;
                    nCtx.lineWidth = 1.1;
                    nCtx.stroke();
                }
            }

            // Draw neuron node
            nCtx.beginPath();
            nCtx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            nCtx.fillStyle = "rgba(167, 139, 250, 0.55)";
            nCtx.fill();
        });

        // Animate traveling synaptic pulses
        pulses = pulses.filter(p => {
            p.progress += 0.025;
            if (p.progress >= 1) return false;

            const px = p.from.x + (p.to.x - p.from.x) * p.progress;
            const py = p.from.y + (p.to.y - p.from.y) * p.progress;

            nCtx.beginPath();
            nCtx.arc(px, py, 2.4, 0, Math.PI * 2);
            nCtx.fillStyle = "#60a5fa";
            nCtx.shadowBlur = 8;
            nCtx.shadowColor = "#60a5fa";
            nCtx.fill();
            nCtx.shadowBlur = 0;

            return true;
        });

        requestAnimationFrame(drawNeuralNetwork);
    }

    setupNeuralCanvas();
    drawNeuralNetwork();

    window.addEventListener("resize", setupNeuralCanvas);
}

// ==================================
// 10. SKILLS STAGGER REVEAL & SPOTLIGHT
// ==================================

const skillRevealElements = document.querySelectorAll(".skills-section .reveal-stagger");

if ("IntersectionObserver" in window) {
    const skillObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transitionDelay = entry.target.style.getPropertyValue("--skill-delay") || "0s";
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    skillRevealElements.forEach(el => skillObserver.observe(el));
} else {
    skillRevealElements.forEach(el => el.classList.add("visible"));
}

// Spotlight follow on skill cards
document.querySelectorAll(".skill-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
});// ==================================
// 11. PROJECTS STAGGER, FILTERS & TILT
// ==================================

// Staggered entrance reveal for project cards
const projectRevealCards = document.querySelectorAll(".projects-section .reveal-stagger");

if ("IntersectionObserver" in window) {
    const projectObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transitionDelay =
                        entry.target.style.getPropertyValue("--proj-delay") || "0s";
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    projectRevealCards.forEach(card => projectObserver.observe(card));
} else {
    projectRevealCards.forEach(card => card.classList.add("visible"));
}

// Sliding filter glider + animated category filtering
const filterContainer = document.getElementById("project-filters");
const filterGlider = document.getElementById("filter-glider");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

function moveFilterGlider(activeBtn) {
    if (!filterGlider || !activeBtn || window.innerWidth <= 780) return;
    filterGlider.style.width = `${activeBtn.offsetWidth}px`;
    filterGlider.style.transform = `translateX(${activeBtn.offsetLeft - 6}px)`;
}

const initialActiveFilter = document.querySelector(".filter-btn.active");
if (initialActiveFilter) {
    moveFilterGlider(initialActiveFilter);
    window.addEventListener("resize", () => {
        const current = document.querySelector(".filter-btn.active");
        if (current) moveFilterGlider(current);
    });
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        moveFilterGlider(button);

        const selectedFilter = button.dataset.filter;

        projectCards.forEach(card => {
            const categories = card.dataset.category.split(" ");
            const matches =
                selectedFilter === "all" ||
                categories.includes(selectedFilter);

            card.style.transitionDelay = "0s";

            if (matches) {
                card.classList.remove("is-hidden");
                requestAnimationFrame(() => {
                    card.classList.remove("is-filtering-out");
                });
            } else {
                card.classList.add("is-filtering-out");
                setTimeout(() => {
                    if (card.classList.contains("is-filtering-out")) {
                        card.classList.add("is-hidden");
                    }
                }, 260);
            }
        });
    });
});

// Subtle 3D tilt on project cards (desktop pointers)
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    projectCards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            card.style.transform =
                `perspective(1000px) translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}
// ==================================
// 12. CONTACT INTERACTIONS, COUNTER & FOOTER YEAR
// ==================================

// Staggered reveal for contact cards
const contactRevealItems = document.querySelectorAll(".contact-section .reveal-stagger");

if ("IntersectionObserver" in window) {
    const contactObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transitionDelay =
                        entry.target.style.getPropertyValue("--contact-delay") || "0s";
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    contactRevealItems.forEach(item => contactObserver.observe(item));
} else {
    contactRevealItems.forEach(item => item.classList.add("visible"));
}

// Spotlight follow on contact cards
document.querySelectorAll(".contact-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
});

// Live message character counter
const messageInput = document.getElementById("contact-message");
const messageCounter = document.getElementById("message-counter");

if (messageInput && messageCounter) {
    messageInput.addEventListener("input", () => {
        const len = messageInput.value.length;
        messageCounter.textContent = `${len} ${len === 1 ? "char" : "chars"}`;
        messageCounter.style.color = len > 0 ? "var(--purple)" : "var(--muted)";
    });
}

// Contact form mailto handler
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

// Replace this with your real professional email address.
const recipientEmail = "chowdhuryrwittika@gmail.com";

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subject = document.getElementById("contact-subject").value.trim();
        const message = document.getElementById("contact-message").value.trim();

        const emailSubject = encodeURIComponent(subject);
        const emailBody = encodeURIComponent(
            `Hello Rwittika,\n\n${message}\n\nRegards,\n${name}\nEmail: ${email}`
        );

        if (recipientEmail === "chowdhuryrwittika@gmail.com") {
            formStatus.style.color = "#fde68a";
            formStatus.textContent =
                "Please configure your professional email address in the website code first.";
            return;
        }

        const mailtoLink =
            `mailto:${recipientEmail}?subject=${emailSubject}&body=${emailBody}`;

        formStatus.style.color = "#86efac";
        formStatus.textContent =
            "Opening your email application...";

        window.location.href = mailtoLink;
    });
}

/// Automatic copyright year
const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ==================================
// 13. FOOTER ENTRANCE & SMOOTH TOP
// ==================================

const footerRevealItems = document.querySelectorAll(".reveal-footer");

if ("IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transitionDelay =
                        entry.target.style.getPropertyValue("--footer-delay") || "0s";
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    footerRevealItems.forEach(item => footerObserver.observe(item));
} else {
    footerRevealItems.forEach(item => item.classList.add("visible"));
}

const backToTopBtn = document.getElementById("back-to-top");
if (backToTopBtn) {
    backToTopBtn.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
