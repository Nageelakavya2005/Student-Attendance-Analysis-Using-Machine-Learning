/**
 * Main JavaScript File
 * Handles animations, interactions, and dynamic elements
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Theme Toggle Logic ---
    const themeToggleBtn = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        body.classList.add('dark-theme');
        updateThemeIcon('dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        const isDark = body.classList.contains('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeIcon(isDark ? 'dark' : 'light');
    });

    function updateThemeIcon(theme) {
        const icon = themeToggleBtn.querySelector('i');
        if (theme === 'dark') {
            icon.classList.remove('fa-circle-half-stroke');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-circle-half-stroke');
        }
    }

    // --- 2. Navbar Scroll Effect ---
    const navbar = document.querySelector('.floating-navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 3. Parallax Mouse Effect for Hero ---
    const heroRight = document.querySelector('.hero-right');
    const parallaxLayers = document.querySelectorAll('.parallax-layer');

    if (heroRight && parallaxLayers.length > 0) {
        heroRight.addEventListener('mousemove', (e) => {
            const rect = heroRight.getBoundingClientRect();
            // Calculate mouse position relative to the center of the container (-1 to 1)
            const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
            const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

            parallaxLayers.forEach(layer => {
                const speed = parseFloat(layer.getAttribute('data-speed')) || 0.05;
                // Reverse direction for depth effect
                const xOffset = -x * 50 * speed;
                const yOffset = -y * 50 * speed;
                
                // Add rotation effect based on mouse position
                const rotateY = x * 10 * speed;
                const rotateX = -y * 10 * speed;

                // Combine transform values based on element class
                if(layer.classList.contains('dashboard-wrapper')) {
                    layer.style.transform = `rotateY(${-15 + rotateY}deg) rotateX(${5 + rotateX}deg) translate(${xOffset}px, ${yOffset}px)`;
                } else if(layer.classList.contains('student-wrapper')) {
                    layer.style.transform = `translate(${xOffset * 2}px, ${yOffset * 2}px)`;
                }
            });
        });

        heroRight.addEventListener('mouseleave', () => {
            // Reset to original positions
            parallaxLayers.forEach(layer => {
                if(layer.classList.contains('dashboard-wrapper')) {
                    layer.style.transform = `rotateY(-15deg) rotateX(5deg) translate(0, 0)`;
                } else if(layer.classList.contains('student-wrapper')) {
                    layer.style.transform = `translate(0, 0)`;
                }
            });
        });
    }

    // --- 4. Counter Animation ---
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                
                // Calculate increment
                const inc = target / speed;

                if (count < target) {
                    // Add increment and format based on whether it's a decimal
                    if(target % 1 !== 0) {
                        counter.innerText = (count + inc).toFixed(1);
                    } else {
                        counter.innerText = Math.ceil(count + inc);
                    }
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Use Intersection Observer to trigger counter animation when visible
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }

    // --- 5. GSAP Scroll Animations ---
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Section Initial Animations
        const tl = gsap.timeline();
        
        tl.fromTo('.hero-badge', 
            { y: 30, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
        )
        .fromTo('.hero-title',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
            "-=0.4"
        )
        .fromTo('.hero-description',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
            "-=0.6"
        )
        .fromTo('.hero-buttons a',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' },
            "-=0.6"
        )
        .fromTo('.dashboard-composition',
            { x: 50, opacity: 0, scale: 0.9 },
            { x: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' },
            "-=1"
        );

        // Scroll reveal animations for elements with .fade-up class
        const fadeElements = document.querySelectorAll('.fade-up:not(.hero-badge):not(.hero-title):not(.hero-description):not(.hero-buttons)');
        
        fadeElements.forEach((el) => {
            const delay = el.getAttribute('data-delay') || 0;
            
            gsap.fromTo(el,
                { y: 50, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%", // Trigger when top of element hits 85% of viewport
                        toggleActions: "play none none none"
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    delay: parseFloat(delay),
                    ease: "power3.out"
                }
            );
        });
    }

    // --- 6. Background Particles (Simple Implementation) ---
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let particlesArray = [];
        const numberOfParticles = 50;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                this.color = 'rgba(124, 58, 237, 0.2)'; // Light purple
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                // Wrap around edges
                if (this.x > canvas.width) this.x = 0;
                else if (this.x < 0) this.x = canvas.width;
                
                if (this.y > canvas.height) this.y = 0;
                else if (this.y < 0) this.y = canvas.height;
            }
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            requestAnimationFrame(animateParticles);
        }

        initParticles();
        animateParticles();

        // Handle Resize
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });
    }

    // --- 7. Custom Select Dropdowns ---
    function initCustomSelects() {
        const selects = document.querySelectorAll('select');
        selects.forEach(select => {
            if(select.nextElementSibling && select.nextElementSibling.classList.contains('custom-select-container')) return;
            
            // Hide the actual select
            select.style.display = 'none';
            
            // Container
            const container = document.createElement('div');
            container.className = 'custom-select-container';
            container.style.position = 'relative';
            container.style.width = '100%';
            
            // Trigger (looks like the input)
            const trigger = document.createElement('div');
            trigger.className = 'custom-select-trigger';
            trigger.style.cssText = select.style.cssText; // Copy inline styles
            trigger.style.display = 'flex';
            trigger.style.justifyContent = 'space-between';
            trigger.style.alignItems = 'center';
            trigger.style.userSelect = 'none';
            
            let selectedText = select.options.length > 0 ? select.options[select.selectedIndex].text : '';
            trigger.innerHTML = `<span>${selectedText}</span> <i class="fa-solid fa-chevron-down" style="font-size: 12px; transition: transform 0.3s ease;"></i>`;
            
            // Dropdown menu
            const optionsContainer = document.createElement('div');
            optionsContainer.className = 'custom-select-options';
            optionsContainer.style.position = 'absolute';
            optionsContainer.style.top = 'calc(100% + 8px)';
            optionsContainer.style.left = '0';
            optionsContainer.style.width = '100%';
            optionsContainer.style.background = 'var(--bg-surface)';
            optionsContainer.style.backdropFilter = 'blur(12px)';
            optionsContainer.style.borderRadius = '14px';
            optionsContainer.style.border = '1px solid var(--glass-border)';
            optionsContainer.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
            optionsContainer.style.zIndex = '100';
            optionsContainer.style.opacity = '0';
            optionsContainer.style.visibility = 'hidden';
            optionsContainer.style.transform = 'translateY(-10px)';
            optionsContainer.style.transition = 'all 0.3s ease';
            optionsContainer.style.overflow = 'hidden';
            
            Array.from(select.options).forEach((option, index) => {
                const optDiv = document.createElement('div');
                optDiv.className = 'custom-select-option';
                optDiv.style.padding = '12px 20px';
                optDiv.style.cursor = 'pointer';
                optDiv.style.transition = 'background 0.2s ease, color 0.2s ease';
                optDiv.style.color = 'var(--text-main)';
                optDiv.innerText = option.text;
                
                if(index === select.selectedIndex) {
                    optDiv.style.background = 'var(--primary)';
                    optDiv.style.color = 'white';
                }
                
                optDiv.addEventListener('mouseenter', () => {
                    if(index !== select.selectedIndex) optDiv.style.background = 'rgba(79, 70, 229, 0.1)';
                });
                optDiv.addEventListener('mouseleave', () => {
                    if(index !== select.selectedIndex) optDiv.style.background = 'transparent';
                });
                
                optDiv.addEventListener('click', (e) => {
                    e.stopPropagation();
                    select.selectedIndex = index;
                    trigger.querySelector('span').innerText = option.text;
                    
                    Array.from(optionsContainer.children).forEach(child => {
                        child.style.background = 'transparent';
                        child.style.color = 'var(--text-main)';
                    });
                    optDiv.style.background = 'var(--primary)';
                    optDiv.style.color = 'white';
                    
                    closeDropdown();
                    select.dispatchEvent(new Event('change'));
                });
                optionsContainer.appendChild(optDiv);
            });
            
            container.appendChild(trigger);
            container.appendChild(optionsContainer);
            select.parentNode.insertBefore(container, select.nextSibling);
            
            let isOpen = false;
            function toggleDropdown() {
                isOpen = !isOpen;
                if(isOpen) {
                    optionsContainer.style.opacity = '1';
                    optionsContainer.style.visibility = 'visible';
                    optionsContainer.style.transform = 'translateY(0)';
                    trigger.querySelector('i').style.transform = 'rotate(180deg)';
                    trigger.style.borderColor = 'var(--primary)';
                } else {
                    closeDropdown();
                }
            }
            function closeDropdown() {
                isOpen = false;
                optionsContainer.style.opacity = '0';
                optionsContainer.style.visibility = 'hidden';
                optionsContainer.style.transform = 'translateY(-10px)';
                trigger.querySelector('i').style.transform = 'rotate(0deg)';
                trigger.style.borderColor = 'rgba(255,255,255,0.6)';
            }
            
            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                // Close other open dropdowns
                document.querySelectorAll('.custom-select-options').forEach(optMenu => {
                    if(optMenu !== optionsContainer && optMenu.style.opacity === '1') {
                        optMenu.style.opacity = '0';
                        optMenu.style.visibility = 'hidden';
                        optMenu.style.transform = 'translateY(-10px)';
                        const trg = optMenu.previousElementSibling;
                        trg.querySelector('i').style.transform = 'rotate(0deg)';
                        trg.style.borderColor = 'rgba(255,255,255,0.6)';
                    }
                });
                toggleDropdown();
            });
            
            document.addEventListener('click', () => {
                if(isOpen) closeDropdown();
            });
        });
    }
    
    initCustomSelects();
});
