/**
 * ROMANTIC PROPOSAL WEBSITE — MAIN JAVASCRIPT
 * Phase 1: Foundation Core Logic
 */

(function() {
    'use strict';

    // ============================================
    // STATE MANAGEMENT
    // ============================================
    const state = {
        currentSection: 'hero',
        isInitialized: false,
        reducedMotion: false,
        musicPlaying: false
    };

    // ============================================
    // DOM ELEMENTS CACHE
    // ============================================
    const elements = {};

    function cacheElements() {
        elements.mainWrapper = document.getElementById('mainWrapper');
        elements.heroSection = document.getElementById('heroSection');
        elements.heroContent = document.getElementById('heroContent');
        elements.particlesContainer = document.getElementById('particles');
        elements.musicControl = document.getElementById('musicControl');
        elements.musicBtn = document.getElementById('musicBtn');
        elements.lightbox = document.getElementById('lightbox');
        elements.lightboxOverlay = document.getElementById('lightboxOverlay');
        elements.lightboxClose = document.getElementById('lightboxClose');
        elements.lightboxPrev = document.getElementById('lightboxPrev');
        elements.lightboxNext = document.getElementById('lightboxNext');
        elements.lightboxImage = document.getElementById('lightboxImage');
        elements.lightboxCaption = document.getElementById('lightboxCaption');
        elements.lightboxDate = document.getElementById('lightboxDate');

        // Phase 2: Intro elements
        elements.introSequence = document.getElementById('introSequence');
        elements.introLine1 = document.getElementById('introLine1');
        elements.introLine2 = document.getElementById('introLine2');
        elements.introLine3 = document.getElementById('introLine3');
        elements.introName = document.getElementById('introName');
        elements.introButtonWrapper = document.getElementById('introButtonWrapper');
        elements.enterStoryBtn = document.getElementById('enterStoryBtn');

        // Phase 3: Memory bar elements
        elements.memoriesSection = document.getElementById('memoriesSection');
        elements.memoryBar = document.getElementById('memoryBar');
        elements.scrollLeftIndicator = document.getElementById('scrollLeftIndicator');
        elements.scrollRightIndicator = document.getElementById('scrollRightIndicator');
        elements.memoryBarHint = document.getElementById('memoryBarHint');
        elements.memoriesSubtitle1 = document.getElementById('memoriesSubtitle1');
        elements.memoriesSubtitle2 = document.getElementById('memoriesSubtitle2');
        elements.memoriesContinueBtn = document.getElementById('memoriesContinueBtn');

        // Phase 4: Story elements
        elements.storySection = document.getElementById('storySection');
        elements.storyCards = document.getElementById('storyCards');
        elements.storyContinueBtn = document.getElementById('storyContinueBtn');

        // Phase 5: Why You elements
        elements.whyYouSection = document.getElementById('whyYouSection');
        elements.whyYouReasons = document.getElementById('whyYouReasons');
        elements.whyYouFinal = document.getElementById('whyYouFinal');
        elements.whyContinueBtn = document.getElementById('whyContinueBtn');

        // Phase 6: Heart elements
        elements.heartSection = document.getElementById('heartSection');
        elements.heartBtn = document.getElementById('heartBtn');
        elements.heartGlow = document.getElementById('heartGlow');
        elements.heartParticles = document.getElementById('heartParticles');
        elements.heartMessages = document.getElementById('heartMessages');
        elements.heartHint = document.getElementById('heartHint');
        elements.heartContinueBtn = document.getElementById('heartContinueBtn');

        // Section elements (for later phases)
        elements.letterSection = document.getElementById('letterSection');
        elements.promiseSection = document.getElementById('promiseSection');
        elements.proposalSection = document.getElementById('proposalSection');
        elements.yesNoSection = document.getElementById('yesNoSection');
        elements.celebrationSection = document.getElementById('celebrationSection');
        elements.finalSection = document.getElementById('finalSection');

        // Phase 7: Letter elements
        elements.letterContainer = document.getElementById('letterContainer');
        elements.letterPaper = document.getElementById('letterPaper');
        elements.letterText = document.getElementById('letterText');
        elements.letterFinal = document.getElementById('letterFinal');
        elements.letterContinueBtn = document.getElementById('letterContinueBtn');

        // Phase 8: Promise elements
        elements.promisesList = document.getElementById('promisesList');
        elements.promiseFinal = document.getElementById('promiseFinal');
        elements.promiseContinueBtn = document.getElementById('promiseContinueBtn');

        // Phase 9: Proposal elements
        elements.proposalSequence = document.getElementById('proposalSequence');
        elements.proposalLine1 = document.getElementById('proposalLine1');
        elements.proposalLine2 = document.getElementById('proposalLine2');
        elements.proposalLine3 = document.getElementById('proposalLine3');
        elements.proposalLine4 = document.getElementById('proposalLine4');
        elements.proposalRing = document.getElementById('proposalRing');
        elements.proposalLine5 = document.getElementById('proposalLine5');
        elements.proposalLine6 = document.getElementById('proposalLine6');
        elements.proposalSubtext = document.getElementById('proposalSubtext');
        elements.proposalContinueBtn = document.getElementById('proposalContinueBtn');

        // Phase 10: Yes/No elements
        elements.yesNoContainer = document.getElementById('yesNoContainer');
        elements.yesBtn = document.getElementById('yesBtn');
        elements.noBtn = document.getElementById('noBtn');
        elements.noMessage = document.getElementById('noMessage');

        // Phase 11: Celebration elements
        elements.celebrationContent = document.getElementById('celebrationContent');
        elements.celebrationHearts = document.getElementById('celebrationHearts');
        elements.celebrationConfetti = document.getElementById('celebrationConfetti');
        elements.celebrationFireworks = document.getElementById('celebrationFireworks');
        elements.celebrationMain = document.getElementById('celebrationMain');
        elements.celebrationSub = document.getElementById('celebrationSub');
        elements.celebrationFinal = document.getElementById('celebrationFinal');
        elements.celebrationContinueBtn = document.getElementById('celebrationContinueBtn');

        // Phase 12: Final elements
        elements.finalContent = document.getElementById('finalContent');
        elements.finalLetter = document.getElementById('finalLetter');

        // Phase 14: Easter Egg elements
        elements.easterEggHeart = document.getElementById('easterEggHeart');
        elements.easterEggModal = document.getElementById('easterEggModal');
        elements.easterEggOverlay = document.getElementById('easterEggOverlay');
        elements.easterEggMessage = document.getElementById('easterEggMessage');
        elements.easterEggClose = document.getElementById('easterEggClose');
    }

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    function $(selector, context = document) {
        return context.querySelector(selector);
    }

    function $$(selector, context = document) {
        return Array.from(context.querySelectorAll(selector));
    }

    function createElement(tag, attributes = {}, children = []) {
        const el = document.createElement(tag);
        Object.entries(attributes).forEach(([key, value]) => {
            if (key === 'class') {
                el.className = value;
            } else if (key === 'style') {
                Object.assign(el.style, value);
            } else if (key.startsWith('on') && typeof value === 'function') {
                el.addEventListener(key.slice(2).toLowerCase(), value);
            } else if (key === 'dataset') {
                Object.entries(value).forEach(([k, v]) => el.dataset[k] = v);
            } else {
                el.setAttribute(key, value);
            }
        });
        children.forEach(child => {
            if (typeof child === 'string') {
                el.appendChild(document.createTextNode(child));
            } else if (child instanceof Node) {
                el.appendChild(child);
            }
        });
        return el;
    }

    function debounce(fn, delay) {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn(...args), delay);
        };
    }

    function throttle(fn, limit) {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                fn(...args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // ============================================
    // PARTICLE SYSTEM
    // ============================================
    function createParticles() {
        if (state.reducedMotion) return;

        const count = CONFIG.animation.particleCount;
        const container = elements.particlesContainer;
        if (!container) return;

        container.innerHTML = '';

        for (let i = 0; i < count; i++) {
            const particle = createElement('div', {
                class: 'particle',
                style: {
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 8}s`,
                    animationDuration: `${6 + Math.random() * 4}s`
                }
            });
            container.appendChild(particle);
        }
    }

    function createFloatingHearts() {
        if (state.reducedMotion) return;

        const count = CONFIG.animation.heartCount;
        const container = elements.particlesContainer;
        if (!container) return;

        const hearts = ['💖', '💕', '💗', '💓', '💞', '❤️', '💟'];

        for (let i = 0; i < count; i++) {
            const heart = createElement('div', {
                class: 'floating-heart',
                style: {
                    left: `${Math.random() * 100}%`,
                    bottom: '-50px',
                    fontSize: `${1 + Math.random() * 1.5}rem`,
                    animationDelay: `${Math.random() * 15}s`,
                    animationDuration: `${12 + Math.random() * 8}s`
                }
            }, [hearts[Math.floor(Math.random() * hearts.length)]]);
            container.appendChild(heart);
        }
    }

    // ============================================
    // MUSIC CONTROL
    // ============================================
    let audioContext = null;
    let audioElement = null;

    function initMusic() {
        if (!CONFIG.music.enabled) {
            if (elements.musicControl) {
                elements.musicControl.style.display = 'none';
            }
            return;
        }

        audioElement = new Audio(CONFIG.music.src);
        audioElement.loop = CONFIG.music.loop;
        audioElement.volume = CONFIG.music.volume;
        audioElement.preload = 'metadata';

        audioElement.addEventListener('play', () => {
            state.musicPlaying = true;
            elements.musicBtn.classList.add('playing');
        });

        audioElement.addEventListener('pause', () => {
            state.musicPlaying = false;
            elements.musicBtn.classList.remove('playing');
        });

        audioElement.addEventListener('error', (e) => {
            console.warn('Music failed to load:', e);
            elements.musicControl.style.display = 'none';
        });

        elements.musicBtn.addEventListener('click', toggleMusic);
    }

    function toggleMusic() {
        if (!audioElement) return;

        if (state.musicPlaying) {
            audioElement.pause();
        } else {
            audioElement.play().catch(err => {
                console.warn('Autoplay blocked:', err);
            });
        }
    }

    // ============================================
    // LIGHTBOX (for Phase 3)
    // ============================================
    let currentLightboxIndex = 0;

    function openLightbox(index) {
        const memories = CONFIG.memories;
        if (!memories[index]) return;

        currentLightboxIndex = index;
        updateLightboxContent();
        elements.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        elements.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLightboxContent() {
        const memory = CONFIG.memories[currentLightboxIndex];
        if (!memory) return;

        elements.lightboxImage.src = memory.image;
        elements.lightboxImage.alt = memory.caption;
        elements.lightboxCaption.textContent = memory.caption;
        elements.lightboxDate.textContent = memory.date;
    }

    function navigateLightbox(direction) {
        const maxIndex = CONFIG.memories.length - 1;
        currentLightboxIndex = (currentLightboxIndex + direction + CONFIG.memories.length) % (maxIndex + 1);
        updateLightboxContent();
    }

    function initLightbox() {
        elements.lightboxClose.addEventListener('click', closeLightbox);
        elements.lightboxOverlay.addEventListener('click', closeLightbox);
        elements.lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
        elements.lightboxNext.addEventListener('click', () => navigateLightbox(1));

        document.addEventListener('keydown', (e) => {
            if (!elements.lightbox.classList.contains('active')) return;

            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                navigateLightbox(-1);
            } else if (e.key === 'ArrowRight') {
                navigateLightbox(1);
            }
        });
    }

    // ============================================
    // MEMORY BAR (Phase 3)
    // ============================================
    function initMemoryBar() {
        renderMemoryCards();
        initMemoryBarScroll();
        initMemoryCardClicks();
    }

    function renderMemoryCards() {
        if (!elements.memoryBar) return;

        const memories = CONFIG.memories || [];
        elements.memoryBar.innerHTML = '';

        memories.forEach((memory, index) => {
            const card = createMemoryCard(memory, index);
            elements.memoryBar.appendChild(card);
        });

        // Add entrance animation
        if (!state.reducedMotion) {
            animateMemoryCardsEntrance();
        }
    }

    function createMemoryCard(memory, index) {
        const card = createElement('div', {
            class: 'memory-card',
            role: 'listitem',
            tabindex: '0',
            dataset: { index: index.toString() }
        });

        // Check if image exists (we'll try to load it)
        const hasImage = memory.image && !memory.image.includes('placeholder');

        card.innerHTML = `
            ${hasImage
                ? `<img class="memory-card-image" src="${memory.image}" alt="${escapeHtml(memory.caption)}" loading="lazy">`
                : `<div class="memory-card-placeholder" aria-label="Placeholder for ${escapeHtml(memory.caption)}">Add photo</div>`
            }
            <div class="memory-card-overlay"></div>
            <div class="memory-card-content">
                <p class="memory-card-caption">${escapeHtml(memory.caption)}</p>
                <p class="memory-card-date">${escapeHtml(memory.date)}</p>
            </div>
            <div class="memory-card-expand-hint" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M8 16H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/>
                    <path d="M16 8h6v6"/>
                    <path d="M22 8V4a2 2 0 0 0-2-2h-6"/>
                    <path d="M2 16v6a2 2 0 0 0 2 2h6"/>
                </svg>
            </div>
        `;

        // Handle image error - fallback to placeholder
        if (hasImage) {
            const img = card.querySelector('.memory-card-image');
            img.addEventListener('error', () => {
                img.style.display = 'none';
                const placeholder = createElement('div', {
                    class: 'memory-card-placeholder'
                }, [`Add photo`]);
                card.insertBefore(placeholder, card.firstChild);
            });
        }

        return card;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function animateMemoryCardsEntrance() {
        const cards = elements.memoryBar.querySelectorAll('.memory-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px) scale(0.95)';
            card.style.transition = `opacity ${600}ms ease ${index * 100}ms, transform ${600}ms ease ${index * 100}ms`;

            requestAnimationFrame(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    function initMemoryBarScroll() {
        if (!elements.memoryBar) return;

        const updateScrollIndicators = throttle(() => {
            const { scrollLeft, scrollWidth, clientWidth } = elements.memoryBar;
            const maxScroll = scrollWidth - clientWidth;
            const threshold = 10;

            if (elements.scrollLeftIndicator) {
                elements.scrollLeftIndicator.classList.toggle('visible', scrollLeft > threshold);
            }
            if (elements.scrollRightIndicator) {
                elements.scrollRightIndicator.classList.toggle('visible', scrollLeft < maxScroll - threshold);
            }
        }, 50);

        elements.memoryBar.addEventListener('scroll', updateScrollIndicators);

        // Initial check
        setTimeout(updateScrollIndicators, 100);

        // Scroll indicator clicks
        if (elements.scrollLeftIndicator) {
            elements.scrollLeftIndicator.addEventListener('click', () => {
                elements.memoryBar.scrollBy({ left: -300, behavior: 'smooth' });
            });
        }
        if (elements.scrollRightIndicator) {
            elements.scrollRightIndicator.addEventListener('click', () => {
                elements.memoryBar.scrollBy({ left: 300, behavior: 'smooth' });
            });
        }

        // Keyboard navigation for memory bar
        elements.memoryBar.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                elements.memoryBar.scrollBy({ left: -300, behavior: 'smooth' });
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                elements.memoryBar.scrollBy({ left: 300, behavior: 'smooth' });
            }
        });
    }

    function initMemoryCardClicks() {
        if (!elements.memoryBar) return;

        elements.memoryBar.addEventListener('click', (e) => {
            const card = e.target.closest('.memory-card');
            if (card) {
                const index = parseInt(card.dataset.index, 10);
                if (!isNaN(index)) {
                    openLightbox(index);
                }
            }
        });

        // Keyboard support for memory cards
        elements.memoryBar.addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.memory-card')) {
                e.preventDefault();
                const card = e.target.closest('.memory-card');
                const index = parseInt(card.dataset.index, 10);
                if (!isNaN(index)) {
                    openLightbox(index);
                }
            }
        });
    }

    // ============================================
    // STORY SECTION (Phase 4)
    // ============================================
    function initStorySection() {
        renderStoryCards();
        initStoryContinueBtn();
    }

    function renderStoryCards() {
        if (!elements.storyCards) return;

        const storyCards = CONFIG.storyCards || [];
        elements.storyCards.innerHTML = '';

        storyCards.forEach((card, index) => {
            const cardEl = createStoryCard(card, index);
            elements.storyCards.appendChild(cardEl);
        });

        // Animate entrance
        if (!state.reducedMotion) {
            animateStoryCardsEntrance();
        } else {
            // Show all immediately for reduced motion
            elements.storyCards.querySelectorAll('.story-card').forEach(card => {
                card.classList.add('visible');
            });
            showStoryContinueBtn();
        }
    }

    function createStoryCard(card, index) {
        const cardEl = createElement('div', {
            class: 'story-card',
            role: 'listitem',
            dataset: { index: index.toString() }
        });

        cardEl.innerHTML = `
            <div class="story-card-number">${String(index + 1).padStart(2, '0')}</div>
            <h3 class="story-card-title">${escapeHtml(card.title)}</h3>
            <p class="story-card-text">${escapeHtml(card.text)}</p>
        `;

        return cardEl;
    }

    function animateStoryCardsEntrance() {
        const cards = elements.storyCards.querySelectorAll('.story-card');
        cards.forEach((card, index) => {
            // Cards are already styled with opacity: 0 and transform via CSS
            // The transition-delay is set in CSS, so we just add the visible class
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 200);
        });

        // Show continue button after all cards
        const lastCardDelay = (cards.length - 1) * 200 + 800;
        setTimeout(showStoryContinueBtn, lastCardDelay);
    }

    function showStoryContinueBtn() {
        if (elements.storyContinueBtn) {
            elements.storyContinueBtn.style.display = 'inline-flex';
            elements.storyContinueBtn.classList.add('visible');
        }
    }

    function initStoryContinueBtn() {
        if (elements.storyContinueBtn) {
            elements.storyContinueBtn.addEventListener('click', handleStoryContinue);
            elements.storyContinueBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleStoryContinue();
                }
            });
        }
    }

    function handleStoryContinue() {
        showWhyYouSection();
    }

    // ============================================
    // WHY YOU SECTION (Phase 5)
    // ============================================
    function showWhyYouSection() {
        // Hide story section
        elements.storySection.style.display = 'none';
        elements.storySection.classList.remove('active');

        // Show why you section
        elements.whyYouSection.style.display = 'flex';
        elements.whyYouSection.offsetHeight; // Force reflow
        elements.whyYouSection.classList.add('active');
        state.currentSection = 'whyYou';

        // Initialize why you section
        if (!elements.whyYouReasons.dataset.initialized) {
            initWhyYouSection();
            elements.whyYouReasons.dataset.initialized = 'true';
        }
    }

    function initWhyYouSection() {
        renderWhyYouReasons();
        initWhyContinueBtn();
    }

    function renderWhyYouReasons() {
        if (!elements.whyYouReasons) return;

        const reasons = CONFIG.whyYouReasons || [];
        elements.whyYouReasons.innerHTML = '';

        reasons.forEach((reason, index) => {
            const reasonEl = createWhyYouReason(reason, index);
            elements.whyYouReasons.appendChild(reasonEl);
        });

        // Animate entrance
        if (!state.reducedMotion) {
            animateWhyYouReasonsEntrance();
        } else {
            elements.whyYouReasons.querySelectorAll('.why-you-reason').forEach(reason => {
                reason.classList.add('visible');
            });
            showWhyYouFinal();
        }
    }

    function createWhyYouReason(reason, index) {
        const reasonEl = createElement('div', {
            class: 'why-you-reason',
            role: 'listitem',
            dataset: { index: index.toString() }
        });

        reasonEl.innerHTML = `
            <p class="why-you-reason-text">${escapeHtml(reason)}</p>
        `;

        return reasonEl;
    }

    function animateWhyYouReasonsEntrance() {
        const reasons = elements.whyYouReasons.querySelectorAll('.why-you-reason');
        reasons.forEach((reason, index) => {
            setTimeout(() => {
                reason.classList.add('visible');
            }, index * 200);
        });

        // Show final reveal after all reasons
        const lastReasonDelay = (reasons.length - 1) * 200 + 600;
        setTimeout(showWhyYouFinal, lastReasonDelay);
    }

    function showWhyYouFinal() {
        if (elements.whyYouFinal) {
            elements.whyYouFinal.classList.add('visible');
        }
        // Show continue button
        if (elements.whyContinueBtn) {
            setTimeout(() => {
                elements.whyContinueBtn.classList.add('visible');
                elements.whyContinueBtn.style.display = 'inline-flex';
            }, 400);
        }
    }

    function initWhyContinueBtn() {
        if (elements.whyContinueBtn) {
            elements.whyContinueBtn.addEventListener('click', handleWhyContinue);
            elements.whyContinueBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleWhyContinue();
                }
            });
        }
    }

    function handleWhyContinue() {
        showHeartSection();
    }

    // ============================================
    // HEART SECTION (Phase 6)
    // ============================================
    function showHeartSection() {
        elements.whyYouSection.style.display = 'none';
        elements.whyYouSection.classList.remove('active');

        elements.heartSection.style.display = 'flex';
        elements.heartSection.offsetHeight;
        elements.heartSection.classList.add('active');
        state.currentSection = 'heart';

        if (!elements.heartBtn.dataset.initialized) {
            initHeartSection();
            elements.heartBtn.dataset.initialized = 'true';
        }
    }

    function initHeartSection() {
        initHeartButton();
        initHeartContinueBtn();
    }

    let heartTapCount = 0;
    const heartMessages = CONFIG.heartMessages || [];

    function initHeartButton() {
        if (!elements.heartBtn) return;

        elements.heartBtn.addEventListener('click', handleHeartTap);
        elements.heartBtn.addEventListener('touchstart', handleHeartTouch, { passive: true });
        elements.heartBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleHeartTap();
            }
        });
    }

    function handleHeartTouch() {
        // Ensure touch also triggers tap
    }

    function handleHeartTap() {
        if (heartTapCount >= heartMessages.length) return;

        // Trigger tap animation
        elements.heartBtn.classList.add('tapped');
        setTimeout(() => {
            elements.heartBtn.classList.remove('tapped');
        }, 400);

        // Create burst particles
        createHeartParticles();

        // Show message
        showHeartMessage(heartTapCount);

        heartTapCount++;
        updateHeartHint();

        // Check if complete
        if (heartTapCount === heartMessages.length) {
            setTimeout(() => {
                showHeartComplete();
            }, 800);
        }
    }

    function createHeartParticles() {
        if (state.reducedMotion || !elements.heartParticles) return;

        const hearts = ['💖', '💕', '💗', '💓', '💞', '❤️', '💟', '💝', '💘', '💗'];

        for (let i = 0; i < 12; i++) {
            const particle = createElement('div', {
                class: 'heart-particle',
                style: {
                    '--tx': `${(Math.random() - 0.5) * 400}px`,
                    '--ty': `${(Math.random() - 0.5) * 400 - 100}px`,
                    '--rot': `${Math.random() * 360}deg`,
                    fontSize: `${1 + Math.random() * 1}rem`
                }
            }, [hearts[Math.floor(Math.random() * hearts.length)]]);

            elements.heartParticles.appendChild(particle);

            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }

    function showHeartMessage(index) {
        if (!elements.heartMessages) return;

        const message = createElement('p', {
            class: `heart-message${index === heartMessages.length - 1 ? ' final' : ''}`
        }, [heartMessages[index]]);

        elements.heartMessages.appendChild(message);

        // Force reflow then animate
        requestAnimationFrame(() => {
            message.classList.add('visible');
        });
    }

    function updateHeartHint() {
        if (!elements.heartHint) return;
        const countEl = elements.heartHint.querySelector('.heart-hint-count');
        if (countEl) {
            countEl.textContent = `(${heartTapCount}/${heartMessages.length})`;
        }
    }

    function showHeartComplete() {
        if (elements.heartContinueBtn) {
            elements.heartContinueBtn.classList.add('visible');
            elements.heartContinueBtn.style.display = 'inline-flex';
        }
    }

    function initHeartContinueBtn() {
        if (elements.heartContinueBtn) {
            elements.heartContinueBtn.addEventListener('click', handleHeartContinue);
            elements.heartContinueBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleHeartContinue();
                }
            });
        }
    }

    function handleHeartContinue() {
        showLetterSection();
    }

    // ============================================
    // LETTER SECTION (Phase 7)
    // ============================================
    function showLetterSection() {
        elements.heartSection.style.display = 'none';
        elements.heartSection.classList.remove('active');

        elements.letterSection.style.display = 'flex';
        elements.letterSection.offsetHeight;
        elements.letterSection.classList.add('active');
        state.currentSection = 'letter';

        if (!elements.letterSection.dataset.initialized) {
            initLetterSection();
            elements.letterSection.dataset.initialized = 'true';
        }
    }

    function initLetterSection() {
        renderLetter();
        initLetterContinueBtn();
    }

    function renderLetter() {
        if (!elements.letterText) return;

        const letterText = CONFIG.loveLetter || '';
        elements.letterText.innerHTML = '';

        if (state.reducedMotion) {
            elements.letterText.textContent = letterText;
            showLetterComplete();
            return;
        }

        // Typewriter effect
        let charIndex = 0;
        const typingSpeed = CONFIG.animation.typingSpeed || 50;

        function typeNextChar() {
            if (charIndex < letterText.length) {
                const char = letterText[charIndex];
                if (char === '\n') {
                    elements.letterText.appendChild(document.createElement('br'));
                } else {
                    elements.letterText.appendChild(document.createTextNode(char));
                }
                charIndex++;
                setTimeout(typeNextChar, typingSpeed);
            } else {
                showLetterComplete();
            }
        }

        typeNextChar();
    }

    function showLetterComplete() {
        if (elements.letterFinal) {
            elements.letterFinal.classList.add('visible');
        }
        // Show continue button
        if (elements.letterContinueBtn) {
            setTimeout(() => {
                elements.letterContinueBtn.classList.add('visible');
                elements.letterContinueBtn.style.display = 'inline-flex';
            }, 400);
        }
    }

    function initLetterContinueBtn() {
        if (elements.letterContinueBtn) {
            elements.letterContinueBtn.addEventListener('click', handleLetterContinue);
            elements.letterContinueBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleLetterContinue();
                }
            });
        }
    }

    function handleLetterContinue() {
        showPromiseSection();
    }

    // ============================================
    // PROMISE SECTION (Phase 8)
    // ============================================
    function showPromiseSection() {
        elements.letterSection.style.display = 'none';
        elements.letterSection.classList.remove('active');

        elements.promiseSection.style.display = 'flex';
        elements.promiseSection.offsetHeight;
        elements.promiseSection.classList.add('active');
        state.currentSection = 'promise';

        if (!elements.promiseSection.dataset.initialized) {
            initPromiseSection();
            elements.promiseSection.dataset.initialized = 'true';
        }
    }

    function initPromiseSection() {
        renderPromises();
        initPromiseContinueBtn();
    }

    function renderPromises() {
        if (!elements.promisesList) return;

        const promises = CONFIG.promises || [];
        elements.promisesList.innerHTML = '';

        promises.forEach((promise, index) => {
            const promiseEl = createPromiseItem(promise, index);
            elements.promisesList.appendChild(promiseEl);
        });

        // Animate entrance
        if (!state.reducedMotion) {
            animatePromisesEntrance();
        } else {
            elements.promisesList.querySelectorAll('.promise-item').forEach(item => {
                item.classList.add('visible');
            });
            showPromiseFinal();
        }
    }

    function createPromiseItem(promise, index) {
        const promiseEl = createElement('div', {
            class: 'promise-item',
            role: 'listitem',
            dataset: { index: index.toString() }
        });

        promiseEl.innerHTML = `
            <p class="promise-text">${escapeHtml(promise)}</p>
        `;

        return promiseEl;
    }

    function animatePromisesEntrance() {
        const items = elements.promisesList.querySelectorAll('.promise-item');
        items.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 200);
        });

        // Show final reveal after all promises
        const lastItemDelay = (items.length - 1) * 200 + 600;
        setTimeout(showPromiseFinal, lastItemDelay);
    }

    function showPromiseFinal() {
        if (elements.promiseFinal) {
            elements.promiseFinal.classList.add('visible');
        }
        // Show continue button
        if (elements.promiseContinueBtn) {
            setTimeout(() => {
                elements.promiseContinueBtn.classList.add('visible');
                elements.promiseContinueBtn.style.display = 'inline-flex';
            }, 400);
        }
    }

    function initPromiseContinueBtn() {
        if (elements.promiseContinueBtn) {
            elements.promiseContinueBtn.addEventListener('click', handlePromiseContinue);
            elements.promiseContinueBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePromiseContinue();
                }
            });
        }
    }

    function handlePromiseContinue() {
        showProposalSection();
    }

    // ============================================
    // PROPOSAL SECTION (Phase 9)
    // ============================================
    function showProposalSection() {
        elements.promiseSection.style.display = 'none';
        elements.promiseSection.classList.remove('active');

        elements.proposalSection.style.display = 'flex';
        elements.proposalSection.offsetHeight;
        elements.proposalSection.classList.add('active');
        state.currentSection = 'proposal';

        if (!elements.proposalSection.dataset.initialized) {
            initProposalSection();
            elements.proposalSection.dataset.initialized = 'true';
        }
    }

    function initProposalSection() {
        initProposalSequence();
        initProposalContinueBtn();
    }

    function initProposalSequence() {
        const proposal = CONFIG.proposal || {};
        const lines = [
            { el: elements.proposalLine1, text: proposal.intro || "There's just one thing left to ask…" },
            { el: elements.proposalLine2, text: proposal.loveDeclaration || "I LOVE YOU." },
            { el: elements.proposalLine3, text: proposal.moreThan || "More than yesterday." },
            { el: elements.proposalLine4, text: proposal.lessThan || "Less than tomorrow." },
            { el: elements.proposalLine5, text: proposal.name || "SWEETHEART (JEAN ROSE MANZANO)…" },
            { el: elements.proposalLine6, text: proposal.question || "WILL YOU MARRY ME? 💍" },
            { el: elements.proposalSubtext, text: proposal.subtext || "Will you spend the rest of your life creating memories with me?" }
        ];

        if (state.reducedMotion) {
            lines.forEach(({ el, text }) => {
                if (el) el.textContent = text;
                if (el) el.classList.add('visible');
            });
            if (elements.proposalRing) elements.proposalRing.classList.add('visible');
            showProposalContinueBtn();
            return;
        }

        // Animate lines sequentially
        lines.forEach(({ el, text }, index) => {
            if (!el) return;
            const delay = index * 1200 + 400;
            setTimeout(() => {
                el.textContent = text;
                el.classList.add('visible');
            }, delay);
        });

        // Animate ring
        if (elements.proposalRing) {
            setTimeout(() => {
                elements.proposalRing.classList.add('visible');
            }, lines.length * 1200 + 400);
        }

        // Show continue button
        setTimeout(showProposalContinueBtn, (lines.length + 1) * 1200 + 400);
    }

    function showProposalContinueBtn() {
        if (elements.proposalContinueBtn) {
            elements.proposalContinueBtn.classList.add('visible');
            elements.proposalContinueBtn.style.display = 'inline-flex';
        }
    }

    function initProposalContinueBtn() {
        if (elements.proposalContinueBtn) {
            elements.proposalContinueBtn.addEventListener('click', handleProposalContinue);
            elements.proposalContinueBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleProposalContinue();
                }
            });
        }
    }

    function handleProposalContinue() {
        showYesNoSection();
    }

    // ============================================
    // YES/NO SECTION (Phase 10)
    // ============================================
    let noButtonAttempts = 0;
    let isNoButtonMoving = false;

    function showYesNoSection() {
        elements.proposalSection.style.display = 'none';
        elements.proposalSection.classList.remove('active');

        elements.yesNoSection.style.display = 'flex';
        elements.yesNoSection.offsetHeight;
        elements.yesNoSection.classList.add('active');
        state.currentSection = 'yesNo';

        if (!elements.yesNoSection.dataset.initialized) {
            initYesNoSection();
            elements.yesNoSection.dataset.initialized = 'true';
        }

        // Reset attempt counter on new visit
        noButtonAttempts = 0;
        updateButtonSizes();
    }

    function initYesNoSection() {
        if (!elements.yesBtn || !elements.noBtn) return;

        elements.yesBtn.addEventListener('click', handleYesBtn);
        elements.noBtn.addEventListener('click', handleNoBtn);

        // Keyboard support for Yes/No buttons
        elements.yesBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleYesBtn();
            }
        });
        elements.noBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleNoBtn();
            }
        });

        // Add playful movement for NO button - mouse events
        const buttonGroup = elements.buttonGroup;
        if (buttonGroup) {
            buttonGroup.addEventListener('mousemove', handleMouseMove);
            buttonGroup.addEventListener('touchmove', handleTouchMove, { passive: false });

            // Also handle mouse enter on NO button specifically
            elements.noBtn.addEventListener('mouseenter', handleNoBtnHover);
            elements.noBtn.addEventListener('touchstart', handleNoBtnTouch, { passive: false });
        }
    }

    function handleMouseMove(e) {
        if (state.reducedMotion || isNoButtonMoving) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        checkAndMoveNoButton(mouseX, mouseY, rect.width, rect.height);
    }

    function handleTouchMove(e) {
        if (state.reducedMotion || isNoButtonMoving) return;
        e.preventDefault(); // Prevent scrolling while touching button area
        const touch = e.touches[0];
        const rect = e.currentTarget.getBoundingClientRect();
        const touchX = touch.clientX - rect.left;
        const touchY = touch.clientY - rect.top;
        checkAndMoveNoButton(touchX, touchY, rect.width, rect.height);
    }

    function handleNoBtnHover(e) {
        if (state.reducedMotion || isNoButtonMoving) return;
        const rect = elements.buttonGroup.getBoundingClientRect();
        const btnRect = elements.noBtn.getBoundingClientRect();
        const mouseX = btnRect.left - rect.left + btnRect.width / 2;
        const mouseY = btnRect.top - rect.top + btnRect.height / 2;
        checkAndMoveNoButton(mouseX, mouseY, rect.width, rect.height);
    }

    function handleNoBtnTouch(e) {
        if (state.reducedMotion || isNoButtonMoving) return;
        e.preventDefault();
        const touch = e.touches[0];
        const rect = elements.buttonGroup.getBoundingClientRect();
        const btnRect = elements.noBtn.getBoundingClientRect();
        const touchX = btnRect.left - rect.left + btnRect.width / 2;
        const touchY = btnRect.top - rect.top + btnRect.height / 2;
        checkAndMoveNoButton(touchX, touchY, rect.width, rect.height);
    }

    function checkAndMoveNoButton(pointerX, pointerY, containerWidth, containerHeight) {
        if (!elements.noBtn || !elements.yesBtn || !elements.buttonGroup) return;

        const noBtnRect = elements.noBtn.getBoundingClientRect();
        const groupRect = elements.buttonGroup.getBoundingClientRect();

        // Calculate NO button center relative to button group
        const noBtnCenterX = noBtnRect.left - groupRect.left + noBtnRect.width / 2;
        const noBtnCenterY = noBtnRect.top - groupRect.top + noBtnRect.height / 2;

        // Calculate distance from pointer to NO button center
        const dx = pointerX - noBtnCenterX;
        const dy = pointerY - noBtnCenterY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Move away if pointer is within trigger radius (150px)
        const triggerRadius = 150;
        if (distance < triggerRadius) {
            moveNoButtonAway(dx, dy, groupRect, containerWidth, containerHeight);
        }
    }

    function moveNoButtonAway(dx, dy, groupRect, containerWidth, containerHeight) {
        if (isNoButtonMoving) return;
        isNoButtonMoving = true;

        const noBtn = elements.noBtn;
        const yesBtn = elements.yesBtn;

        // Get current position (stored as CSS left/top or we compute from transform)
        const currentLeft = parseFloat(noBtn.style.left) || 0;
        const currentTop = parseFloat(noBtn.style.top) || 0;

        // Calculate movement direction (opposite to pointer)
        const moveDistance = 80; // How far to move
        const angle = Math.atan2(dy, dx);
        const moveX = -Math.cos(angle) * moveDistance;
        const moveY = -Math.sin(angle) * moveDistance;

        // Calculate new position
        const noBtnRect = noBtn.getBoundingClientRect();
        const yesBtnRect = yesBtn.getBoundingClientRect();
        const groupRectInner = elements.buttonGroup.getBoundingClientRect();

        // Current position relative to button group
        const currentRelX = noBtnRect.left - groupRectInner.left + noBtnRect.width / 2;
        const currentRelY = noBtnRect.top - groupRectInner.top + noBtnRect.height / 2;

        let newRelX = currentRelX + moveX;
        let newRelY = currentRelY + moveY;

        // Constrain to button group bounds (with padding)
        const padding = 40;
        const maxX = containerWidth - padding;
        const minX = padding;
        const maxY = containerHeight - padding;
        const minY = padding;

        newRelX = Math.max(minX, Math.min(maxX, newRelX));
        newRelY = Math.max(minY, Math.min(maxY, newRelY));

        // Also ensure it doesn't overlap with YES button
        const yesBtnCenterX = yesBtnRect.left - groupRectInner.left + yesBtnRect.width / 2;
        const yesBtnCenterY = yesBtnRect.top - groupRectInner.top + yesBtnRect.height / 2;
        const minDistance = (noBtnRect.width + yesBtnRect.width) / 2 + 30;

        const distToYes = Math.sqrt(
            Math.pow(newRelX - yesBtnCenterX, 2) +
            Math.pow(newRelY - yesBtnCenterY, 2)
        );

        if (distToYes < minDistance) {
            // Push further away from YES button
            const angleToYes = Math.atan2(newRelY - yesBtnCenterY, newRelX - yesBtnCenterX);
            newRelX = yesBtnCenterX + Math.cos(angleToYes) * minDistance;
            newRelY = yesBtnCenterY + Math.sin(angleToYes) * minDistance;

            // Re-constrain after push
            newRelX = Math.max(minX, Math.min(maxX, newRelX));
            newRelY = Math.max(minY, Math.min(maxY, newRelY));
        }

        // Convert back to relative coordinates for CSS transform
        const newLeft = newRelX - noBtnRect.width / 2;
        const newTop = newRelY - noBtnRect.height / 2;

        // Animate the move
        noBtn.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        noBtn.style.transform = `translate(${newLeft}px, ${newTop}px)`;

        setTimeout(() => {
            isNoButtonMoving = false;
            noBtn.style.transition = '';
        }, 300);
    }

    function handleYesBtn() {
        // Add click effect
        elements.yesBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            elements.yesBtn.style.transform = '';
        }, 150);

        showCelebrationSection();
    }

    function handleNoBtn() {
        // Add click effect
        elements.noBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            elements.noBtn.style.transform = '';
        }, 150);

        noButtonAttempts++;

        // Show sad message
        if (elements.noMessage) {
            const messages = [
                "Are you sure? 😢",
                "Please say yes... 🥺",
                "I'll ask again until you say yes! 😤",
                "Just kidding... but really, please? 🥺",
                "SweetHeart (Jean Rose)... 🥺",
                "I'm not taking no for an answer! 😤❤️"
            ];
            const messageIndex = Math.min(noButtonAttempts - 1, messages.length - 1);
            elements.noMessage.textContent = messages[messageIndex];
            elements.noMessage.hidden = false;
        }

        // Update button sizes after attempts
        updateButtonSizes();
    }

    function updateButtonSizes() {
        if (!elements.yesBtn || !elements.noBtn) return;

        // After 3 attempts, start making YES bigger and NO smaller
        if (noButtonAttempts >= 3) {
            const scaleFactor = Math.min(1 + (noButtonAttempts - 2) * 0.15, 2);
            const shrinkFactor = Math.max(1 - (noButtonAttempts - 2) * 0.1, 0.5);

            elements.yesBtn.style.transform = `scale(${scaleFactor})`;
            elements.yesBtn.style.zIndex = '10';

            elements.noBtn.style.transform = `scale(${shrinkFactor})`;
            elements.noBtn.style.zIndex = '5';
        }
    }

    // ============================================
    // CELEBRATION SECTION (Phase 11)
    // ============================================
    function showCelebrationSection() {
        elements.yesNoSection.style.display = 'none';
        elements.yesNoSection.classList.remove('active');

        elements.celebrationSection.style.display = 'flex';
        elements.celebrationSection.offsetHeight;
        elements.celebrationSection.classList.add('active');
        state.currentSection = 'celebration';

        if (!elements.celebrationSection.dataset.initialized) {
            initCelebrationSection();
            elements.celebrationSection.dataset.initialized = 'true';
        }
    }

    function initCelebrationSection() {
        createCelebrationHearts();
        createCelebrationConfetti();
        createCelebrationFireworks();
        initCelebrationContinueBtn();
    }

    function createCelebrationHearts() {
        if (state.reducedMotion || !elements.celebrationHearts) return;

        const hearts = ['💖', '💕', '💗', '💓', '💞', '❤️', '💟', '💝', '💘', '💗', '💕', '💖'];

        for (let i = 0; i < 30; i++) {
            const heart = createElement('div', {
                class: 'celebration-heart',
                style: {
                    left: `${Math.random() * 100}%`,
                    top: `${100 + Math.random() * 50}%`,
                    fontSize: `${1.5 + Math.random() * 2}rem`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${4 + Math.random() * 3}s`,
                    '--tx': `${(Math.random() - 0.5) * 300}px`
                }
            }, [hearts[Math.floor(Math.random() * hearts.length)]]);

            elements.celebrationHearts.appendChild(heart);
        }
    }

    function createCelebrationConfetti() {
        if (state.reducedMotion || !elements.celebrationConfetti) return;

        const colors = ['#e8b4c8', '#f5c6d6', '#d48ba8', '#e8c56d', '#fff', '#ffd700'];

        for (let i = 0; i < 100; i++) {
            const confetti = createElement('div', {
                class: 'celebration-confetti-piece',
                style: {
                    left: `${Math.random() * 100}%`,
                    top: `${-20 - Math.random() * 100}%`,
                    background: colors[Math.floor(Math.random() * colors.length)],
                    width: `${4 + Math.random() * 8}px`,
                    height: `${4 + Math.random() * 8}px`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${3 + Math.random() * 2}s`,
                    '--tx': `${(Math.random() - 0.5) * 400}px`,
                    '--rot': `${Math.random() * 720}deg`
                }
            });

            elements.celebrationConfetti.appendChild(confetti);
        }
    }

    function createCelebrationFireworks() {
        if (state.reducedMotion || !elements.celebrationFireworks) return;

        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const firework = createElement('div', {
                    class: 'celebration-firework',
                    style: {
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 40}%`,
                        '--color': ['#e8b4c8', '#f5c6d6', '#d48ba8', '#e8c56d'][Math.floor(Math.random() * 4)]
                    }
                });

                // Create particles for firework
                for (let j = 0; j < 12; j++) {
                    const particle = createElement('div', {
                        class: 'firework-particle',
                        style: {
                            '--angle': `${j * 30}deg`,
                            '--distance': `${80 + Math.random() * 60}px`,
                            '--delay': `${j * 30}ms`
                        }
                    });
                    firework.appendChild(particle);
                }

                elements.celebrationFireworks.appendChild(firework);

                setTimeout(() => {
                    firework.remove();
                }, 2000);
            }, i * 800);
        }
    }

    function initCelebrationContinueBtn() {
        if (elements.celebrationContinueBtn) {
            elements.celebrationContinueBtn.addEventListener('click', handleCelebrationContinue);
            elements.celebrationContinueBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCelebrationContinue();
                }
            });
        }
    }

    function handleCelebrationContinue() {
        showFinalSection();
    }

    // ============================================
    // FINAL SECTION (Phase 12)
    // ============================================
    function showFinalSection() {
        elements.celebrationSection.style.display = 'none';
        elements.celebrationSection.classList.remove('active');

        elements.finalSection.style.display = 'flex';
        elements.finalSection.offsetHeight;
        elements.finalSection.classList.add('active');
        state.currentSection = 'final';

        // Animate final section entrance
        if (!state.reducedMotion) {
            animateFinalSection();
        } else {
            elements.finalContent?.classList.add('visible');
        }
    }

    function animateFinalSection() {
        if (!elements.finalContent) return;

        const content = elements.finalContent;
        const titles = content.querySelectorAll('h1, h2, h3, p');

        titles.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = `opacity 800ms ease ${index * 300}ms, transform 800ms ease ${index * 300}ms`;
        });

        requestAnimationFrame(() => {
            titles.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
        });
    }

    // ============================================
    // EASTER EGG (Phase 14)
    // ============================================
    let easterEggClicks = 0;
    const EASTER_EGG_REQUIRED_CLICKS = 5;

    function initEasterEgg() {
        if (!elements.easterEggHeart) return;

        // Show the hidden heart after a delay
        setTimeout(() => {
            elements.easterEggHeart.classList.add('visible');
        }, 10000); // Show after 10 seconds

        elements.easterEggHeart.addEventListener('click', handleEasterEggClick);
        elements.easterEggHeart.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleEasterEggClick();
            }
        });

        if (elements.easterEggClose) {
            elements.easterEggClose.addEventListener('click', closeEasterEggModal);
        }
        if (elements.easterEggOverlay) {
            elements.easterEggOverlay.addEventListener('click', closeEasterEggModal);
        }

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && elements.easterEggModal?.classList.contains('active')) {
                closeEasterEggModal();
            }
        });
    }

    function handleEasterEggClick() {
        easterEggClicks++;

        // Add click animation
        elements.easterEggHeart.style.transform = 'scale(0.8)';
        setTimeout(() => {
            elements.easterEggHeart.style.transform = '';
        }, 150);

        if (easterEggClicks >= EASTER_EGG_REQUIRED_CLICKS) {
            showEasterEggModal();
            easterEggClicks = 0; // Reset for next time
        }
    }

    function showEasterEggModal() {
        if (!elements.easterEggModal || !elements.easterEggMessage) return;

        const messages = CONFIG.easterEgg?.messages || [
            "Psst… SweetHeart (Jean Rose)…",
            "I love you more than I probably tell you.",
            "Okay, now go back to the proposal. ❤️"
        ];

        // Join messages with double line breaks
        elements.easterEggMessage.textContent = messages.join('\n\n');

        elements.easterEggModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Focus the close button for accessibility
        setTimeout(() => {
            elements.easterEggClose?.focus();
        }, 100);
    }

    function closeEasterEggModal() {
        if (!elements.easterEggModal) return;

        elements.easterEggModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ============================================
    // CINEMATIC INTRO (Phase 2)
    // ============================================
    function initIntro() {
        // Set the name from config
        if (elements.introName) {
            elements.introName.textContent = CONFIG.relationship.herName;
        }

        // Start the intro animation sequence
        startIntroSequence();

        // Button click handler
        if (elements.enterStoryBtn) {
            elements.enterStoryBtn.addEventListener('click', handleEnterStory);
        }
    }

    function startIntroSequence() {
        if (state.reducedMotion) {
            // Show everything immediately for reduced motion
            [elements.introLine1, elements.introLine2, elements.introLine3, elements.introButtonWrapper].forEach(el => {
                if (el) el.classList.add('visible');
            });
            return;
        }

        // Line 1
        setTimeout(() => {
            elements.introLine1?.classList.add('visible');
        }, 200);

        // Line 2
        setTimeout(() => {
            elements.introLine2?.classList.add('visible');
        }, 1000);

        // Line 3
        setTimeout(() => {
            elements.introLine3?.classList.add('visible');
        }, 1800);

        // Button
        setTimeout(() => {
            elements.introButtonWrapper?.classList.add('visible');
        }, 2800);
    }

    function handleEnterStory() {
        // Add click effect
        elements.enterStoryBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            elements.enterStoryBtn.style.transform = '';
        }, 150);

        // Fade out intro, then transition to memories section
        fadeOutIntro(() => {
            showMemoriesSection();
        });
    }

    function showMemoriesSection() {
        // Hide hero section
        elements.heroSection.style.display = 'none';
        elements.heroSection.classList.remove('active');

        // Show memories section
        elements.memoriesSection.style.display = 'flex';
        elements.memoriesSection.offsetHeight; // Force reflow
        elements.memoriesSection.classList.add('active');
        state.currentSection = 'memories';

        // Initialize memory bar if not already done
        if (!elements.memoryBar.dataset.initialized) {
            initMemoryBar();
            elements.memoryBar.dataset.initialized = 'true';
        }

        // Animate section entrance
        animateMemoriesSectionEntrance();

        // Initialize continue button
        initMemoriesContinueBtn();
    }

    function animateMemoriesSectionEntrance() {
        if (state.reducedMotion) return;

        // Animate subtitle 1
        setTimeout(() => {
            elements.memoriesSubtitle1?.classList.add('fade-in');
        }, 100);

        // Animate subtitle 2
        setTimeout(() => {
            elements.memoriesSubtitle2?.classList.add('fade-in');
        }, 400);

        // Animate memory bar hint
        setTimeout(() => {
            elements.memoryBarHint?.classList.add('fade-in');
        }, 800);

        // Animate continue button
        setTimeout(() => {
            elements.memoriesContinueBtn?.classList.add('fade-in');
            elements.memoriesContinueBtn.style.display = 'inline-flex';
        }, 1400);
    }

    function initMemoriesContinueBtn() {
        if (elements.memoriesContinueBtn) {
            elements.memoriesContinueBtn.addEventListener('click', handleMemoriesContinue);
            elements.memoriesContinueBtn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleMemoriesContinue();
                }
            });
        }
    }

    function handleMemoriesContinue() {
        showStorySection();
    }

    function showStorySection() {
        // Hide memories section
        elements.memoriesSection.style.display = 'none';
        elements.memoriesSection.classList.remove('active');

        // Show story section
        elements.storySection.style.display = 'flex';
        elements.storySection.offsetHeight; // Force reflow
        elements.storySection.classList.add('active');
        state.currentSection = 'story';

        // Initialize story section
        if (!elements.storyCards.dataset.initialized) {
            initStorySection();
            elements.storyCards.dataset.initialized = 'true';
        }
    }

    function fadeOutIntro(callback) {
        const introElements = [elements.introLine1, elements.introLine2, elements.introLine3, elements.introButtonWrapper].filter(Boolean);

        introElements.forEach((el, index) => {
            el.style.transition = `opacity ${400}ms ease ${index * 50}ms, transform ${400}ms ease ${index * 50}ms`;
            el.style.opacity = '0';
            el.style.transform = 'translateY(-20px)';
        });

        setTimeout(() => {
            callback?.();
        }, 600);
    }

    // ============================================
    // SECTION NAVIGATION (for future phases)
    // ============================================
    function showSection(sectionId) {
        // Hide all sections
        $$('section[id$="Section"]').forEach(section => {
            section.style.display = 'none';
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = 'flex';
            // Force reflow for animation
            targetSection.offsetHeight;
            targetSection.classList.add('active');
            state.currentSection = sectionId.replace('Section', '').toLowerCase();
        }
    }

    // ============================================
    // ACCESSIBILITY
    // ============================================
    function checkReducedMotion() {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        state.reducedMotion = mediaQuery.matches;

        mediaQuery.addEventListener('change', (e) => {
            state.reducedMotion = e.matches;
            if (state.reducedMotion) {
                // Stop all animations
                document.body.classList.add('reduce-motion');
            } else {
                document.body.classList.remove('reduce-motion');
            }
        });
    }

    // ============================================
    // INITIALIZATION
    // ============================================
    function init() {
        if (state.isInitialized) return;

        cacheElements();
        checkReducedMotion();
        createParticles();
        createFloatingHearts();
        initMusic();
        initLightbox();
        initIntro();
        initEasterEgg();

        // Show hero content with animation
        requestAnimationFrame(() => {
            if (elements.heroContent) {
                elements.heroContent.classList.add('visible');
            }
        });

        state.isInitialized = true;
        console.log('💖 Proposal website initialized for', CONFIG.relationship.herName);
    }

    // ============================================
    // PUBLIC API (for other modules)
    // ============================================
    window.ProposalWebsite = {
        config: CONFIG,
        state,
        elements,
        utils: { $, $$, createElement, debounce, throttle },
        particles: { createParticles, createFloatingHearts },
        music: { toggleMusic },
        lightbox: { openLightbox, closeLightbox },
        navigation: { showSection }
    };

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();