// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg', 'bg-bgDark/95');
            navbar.classList.remove('bg-bgDark/80');
        } else {
            navbar.classList.remove('shadow-lg', 'bg-bgDark/95');
            navbar.classList.add('bg-bgDark/80');
        }
    });



    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuIcon = mobileMenuBtn ? mobileMenuBtn.querySelector('i') : null;

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.contains('pointer-events-auto');

            if (isOpen) {
                // Close menu
                mobileMenu.classList.remove('translate-x-0', 'opacity-100', 'pointer-events-auto');
                mobileMenu.classList.add('translate-x-full', 'opacity-0', 'pointer-events-none');
                mobileMenuIcon.classList.remove('fa-xmark');
                mobileMenuIcon.classList.add('fa-bars');
            } else {
                // Open menu
                mobileMenu.classList.remove('translate-x-full', 'opacity-0', 'pointer-events-none');
                mobileMenu.classList.add('translate-x-0', 'opacity-100', 'pointer-events-auto');
                mobileMenuIcon.classList.remove('fa-bars');
                mobileMenuIcon.classList.add('fa-xmark');
            }
        });

        // Close mobile menu on link click
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('translate-x-0', 'opacity-100', 'pointer-events-auto');
                mobileMenu.classList.add('translate-x-full', 'opacity-0', 'pointer-events-none');
                mobileMenuIcon.classList.remove('fa-xmark');
                mobileMenuIcon.classList.add('fa-bars');
            });
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Admin Dashboard Dynamic Content Loading ---
    const applyAdminSettings = () => {
        const settingsRaw = localStorage.getItem('portfolioSettings');
        if (!settingsRaw) return; // No custom settings

        const settings = JSON.parse(settingsRaw);

        // 1. Primary Color
        if (settings.primaryColor) {
            document.documentElement.style.setProperty('--tw-color-primary', settings.primaryColor);
            // We need to inject a tiny style tag to override tailwind classes globally for this simple setup
            const style = document.createElement('style');
            style.innerHTML = `
                .bg-primary { background-color: ${settings.primaryColor} !important; }
                .text-primary { color: ${settings.primaryColor} !important; }
                .border-primary { border-color: ${settings.primaryColor} !important; }
                .from-primary { --tw-gradient-from: ${settings.primaryColor} var(--tw-gradient-from-position) !important; }
                .group-hover\\:bg-primary:hover { background-color: ${settings.primaryColor} !important; }
                .group-hover\\:text-primary:hover { color: ${settings.primaryColor} !important; }
                .hover\\:text-primary:hover { color: ${settings.primaryColor} !important; }
                .peer-checked\\:border-primary:checked ~ div { border-color: ${settings.primaryColor} !important; }
                ::selection { background-color: ${settings.primaryColor} !important; color: white !important; }
            `;
            document.head.appendChild(style);
        }

        // 2. Texts
        if (settings.heroName) {
            const el = document.getElementById('navLogoName');
            if (el) el.textContent = settings.heroName;
            // Also try to find the 'kazi RAJIT' small text above hero
            const subTitle = document.querySelector('h3.text-primary');
            if (subTitle) subTitle.textContent = settings.heroName;
        }

        if (settings.heroHeading) {
            const el = document.getElementById('heroMainHeading');
            if (el) el.textContent = settings.heroHeading;
        }

        if (settings.heroDesc) {
            const el = document.getElementById('heroBioText');
            if (el) el.textContent = settings.heroDesc;
        }

        if (settings.aboutHeading) {
            const el = document.getElementById('aboutHeadingText');
            if (el) el.textContent = settings.aboutHeading;
        }

        if (settings.aboutDesc) {
            const el = document.getElementById('aboutBioText');
            if (el) el.textContent = settings.aboutDesc;
        }

        // 3. Typed.js Roles
        if (settings.heroRoles) {
            const rolesArray = settings.heroRoles.split(',').map(r => r.trim()).filter(r => r);
            if (rolesArray.length > 0) {
                window.customHeroRoles = rolesArray;
            }
        }

        // 4. Image & Frame Style
        const imgEl = document.getElementById('heroImageEl');
        const frameEl = document.getElementById('heroImageFrame');
        const aboutImgEl = document.getElementById('aboutImageEl');

        if (imgEl && settings.heroImage) {
            imgEl.src = settings.heroImage;
        }

        if (aboutImgEl && settings.aboutImage) {
            aboutImgEl.src = settings.aboutImage;
        }

        if (frameEl && settings.frameStyle) {
            // Reset base classes for frame
            frameEl.className = 'relative z-10 w-full max-w-sm aspect-[4/5] overflow-hidden flex items-end justify-center group transition-all duration-500';

            // Remove glass reflection div if it exists by default
            const reflection = frameEl.querySelector('.bg-gradient-to-br');

            switch (settings.frameStyle) {
                case 'glassmorphism':
                    frameEl.classList.add('bg-white/5', 'backdrop-blur-md', 'rounded-[2.5rem]', 'border', 'border-white/10', 'shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]');
                    if (reflection) reflection.style.display = 'block';
                    break;
                case 'solid':
                    frameEl.classList.add('bg-[#1A1A1A]', 'rounded-[2rem]', 'border-4', 'border-gray-800', 'shadow-2xl', 'overflow-hidden');
                    if (reflection) reflection.style.display = 'none';
                    if (imgEl) {
                        imgEl.style.maskImage = 'none'; // remove fade at bottom for solid
                        imgEl.style.webkitMaskImage = 'none';
                        imgEl.className = 'w-full h-full object-cover relative z-10 transform transition-transform duration-700 group-hover:scale-105';
                    }
                    break;
                case 'neon':
                    frameEl.classList.add('bg-transparent', 'rounded-3xl', 'border', 'border-primary', 'shadow-[0_0_30px_rgba(59,130,246,0.5)]', 'overflow-hidden');
                    if (reflection) reflection.style.display = 'none';
                    if (imgEl) {
                        imgEl.style.maskImage = 'none';
                        imgEl.style.webkitMaskImage = 'none';
                        // Override default classes so image fills the container fully
                        imgEl.className = 'w-full h-full object-cover relative z-10 transform transition-transform duration-700 group-hover:scale-105';
                    }
                    break;
                case 'invisible':
                    // No background, no border
                    frameEl.classList.add('rounded-3xl');
                    if (reflection) reflection.style.display = 'none';
                    if (imgEl) imgEl.style.maskImage = 'none';
                    if (imgEl) imgEl.style.webkitMaskImage = 'none';
                    break;
            }
        }
    };

    // Run the apply function
    applyAdminSettings();

    // Typewriter effect using Typed.js
    const typedTextSpan = document.getElementById('typed-text');
    if (typedTextSpan) {
        let typedStrings = ['DESIGNER', 'DEVELOPER', 'FREELANCER'];
        if (window.customHeroRoles && window.customHeroRoles.length > 0) {
            typedStrings = window.customHeroRoles;
        }

        // Ensure any previous instance is destroyed if ran multiple times
        if (window.typedInstance) {
            window.typedInstance.destroy();
        }

        typedTextSpan.innerHTML = '';

        window.typedInstance = new Typed('#typed-text', {
            strings: typedStrings,
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 1500,
            loop: true,
            showCursor: false // Custom HTML cursor is used instead
        });

        // Initialize for mobile element if it exists
        const typedTextMobileSpan = document.getElementById('typed-text-mobile');
        if (typedTextMobileSpan) {
            if (window.typedInstanceMobile) {
                window.typedInstanceMobile.destroy();
            }
            typedTextMobileSpan.innerHTML = '';
            window.typedInstanceMobile = new Typed('#typed-text-mobile', {
                strings: typedStrings,
                typeSpeed: 100,
                backSpeed: 50,
                backDelay: 1500,
                loop: true,
                showCursor: false
            });
        }
    }

    // Initialize Swiper for Projects
    const swiper = new Swiper('.projects-swiper', {
        slidesPerView: 1,
        spaceBetween: 24,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        }
    });

    // Contact Form Submission Logic
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const message = document.getElementById('contactMessage').value.trim();

            if (!name || !email || !message) return;

            const newMessage = {
                id: Date.now().toString(),
                name,
                email,
                message,
                date: new Date().toISOString()
            };

            const existingMessages = JSON.parse(localStorage.getItem('portfolioMessages')) || [];
            existingMessages.unshift(newMessage);

            localStorage.setItem('portfolioMessages', JSON.stringify(existingMessages));

            const submitBtn = document.getElementById('contactSubmitBtn');
            const submitText = document.getElementById('contactSubmitText');
            const originalText = submitText.textContent;

            submitText.textContent = 'Message Sent!';
            submitBtn.classList.remove('bg-[#A855F7]', 'hover:bg-[#9333EA]');
            submitBtn.classList.add('bg-green-500', 'hover:bg-green-600');

            contactForm.reset();

            setTimeout(() => {
                submitText.textContent = originalText;
                submitBtn.classList.remove('bg-green-500', 'hover:bg-green-600');
                submitBtn.classList.add('bg-[#A855F7]', 'hover:bg-[#9333EA]');
            }, 3000);
        });
    }

});
