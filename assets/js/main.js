/*=============== PORTFOLIO CONFIG ===============*/
const PORTFOLIO_CONFIG = {
    // Update this single URL whenever you want to change where all Resume buttons point.
    // Using a Google Drive folder link keeps your portfolio automatically in sync
    // whenever you upload or replace your resume PDF inside that folder.
    resumeUrl: 'https://drive.google.com/drive/folders/1FccEjbNf_xjcAntE-fnyRbZNDmqkwO38?usp=sharing'
};

/* Apply dynamic resume URL to all elements marked with data-resume-link */
document.querySelectorAll('[data-resume-link]').forEach((link) => {
    link.href = PORTFOLIO_CONFIG.resumeUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
});

/*=============== SHOW / HIDE SIDEBAR ===============*/
const navMenu = document.getElementById('sidebar'),
    navToggle = document.getElementById('nav__toggle'),
    navClose = document.getElementById('nav__close'),
    navBackdrop = document.getElementById('sidebar-backdrop');

function setSidebarOpen(isOpen) {
    if (!navMenu) return;
    navMenu.classList.toggle('show-sidebar', isOpen);
    if (navBackdrop) {
        navBackdrop.classList.toggle('show-backdrop', isOpen);
    }
    if (navToggle) {
        navToggle.setAttribute('aria-expanded', String(isOpen));
    }
}

if (navToggle && navMenu) {
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navMenu.classList.contains('show-sidebar');
        setSidebarOpen(!isOpen);
    });
}

if (navClose) {
    navClose.addEventListener('click', (e) => {
        e.stopPropagation();
        setSidebarOpen(false);
    });
}

if (navBackdrop) {
    navBackdrop.addEventListener('click', () => setSidebarOpen(false));
}

/* Close mobile sidebar after clicking any nav link */
document.querySelectorAll('.nav_link').forEach((link) => {
    link.addEventListener('click', () => {
        setSidebarOpen(false);
    });
});

/*=============== SKILLS TABS ===============*/
const tabs = document.querySelectorAll('[data-target]'),
    tabContent = document.querySelectorAll('[data-content]');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const target = document.querySelector(tab.dataset.target);
        if (!target) return;

        tabContent.forEach((content) => {
            content.classList.remove('skills__active');
        });
        target.classList.add('skills__active');

        tabs.forEach((t) => {
            t.classList.remove('skills__active');
        });
        tab.classList.add('skills__active');
    });
});

/*=============== SMOOTH PROJECT FILTER (REPLACES MIXITUP) ===============*/
const filterButtons = document.querySelectorAll('.work__item');
const workCards = Array.from(document.querySelectorAll('.work__card'));
let filterTimer = null;
let filterToken = 0;

function matchesFilter(card, filter) {
    if (!filter || filter === 'all') return true;
    const className = filter.startsWith('.') ? filter.slice(1) : filter;
    return card.classList.contains(className);
}

function applyProjectFilter(filter) {
    const token = ++filterToken;
    if (filterTimer) {
        clearTimeout(filterTimer);
        filterTimer = null;
    }

    // Step 1: Smoothly fade out currently visible cards
    workCards.forEach((card) => {
        card.classList.add('is-filtering-out');
        card.classList.remove('is-filtering-in');
    });

    // Step 2: After fade-out completes, swap visible set and fade in smoothly
    filterTimer = setTimeout(() => {
        if (token !== filterToken) return;

        let visibleIndex = 0;
        workCards.forEach((card) => {
            const shouldShow = matchesFilter(card, filter);
            card.classList.remove('is-filtering-in');

            if (shouldShow) {
                card.classList.remove('is-hidden');
                card.classList.add('is-filtering-out');
                card.style.transitionDelay = `${Math.min(visibleIndex * 35, 240)}ms`;
                visibleIndex += 1;
            } else {
                card.classList.add('is-hidden');
                card.classList.remove('is-filtering-out');
                card.style.transitionDelay = '0ms';
            }
        });

        // Force reflow so cards animate smoothly from fade-out state into view
        void document.querySelector('.work__container')?.offsetHeight;

        requestAnimationFrame(() => {
            if (token !== filterToken) return;
            workCards.forEach((card) => {
                if (!card.classList.contains('is-hidden')) {
                    card.classList.remove('is-filtering-out');
                    card.classList.add('is-filtering-in');
                }
            });

            // Clean up inline transition delays after animation finishes
            setTimeout(() => {
                if (token !== filterToken) return;
                workCards.forEach((card) => {
                    card.style.transitionDelay = '0ms';
                    card.classList.remove('is-filtering-in');
                });
            }, 600);
        });
    }, 180);
}

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        filterButtons.forEach((b) => b.classList.remove('active__work'));
        btn.classList.add('active__work');
        applyProjectFilter(filter);
    });
});

/*===== Work Popup =====*/
const popup = document.querySelector('.portfolio__popup');
const popupClose = document.querySelector('.portfolio__popup-close');

document.addEventListener('click', (e) => {
    const btn = e.target.closest('.Work__button');
    if (btn) {
        const card = btn.closest('.work__card');
        if (card) {
            portfolioItemDetails(card);
            togglePortfolioPopup(true);
        }
    }
});

function togglePortfolioPopup(forceState) {
    if (!popup) return;
    if (typeof forceState === 'boolean') {
        popup.classList.toggle('open', forceState);
    } else {
        popup.classList.toggle('open');
    }
}

if (popupClose) {
    popupClose.addEventListener('click', () => togglePortfolioPopup(false));
}

if (popup) {
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            togglePortfolioPopup(false);
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (popup && popup.classList.contains('open')) {
            togglePortfolioPopup(false);
        }
        setSidebarOpen(false);
    }
});

function portfolioItemDetails(portfolioItem) {
    document.querySelector('.pp__thumbnail img').src = portfolioItem.querySelector('.work__img').src;
    document.querySelector('.pp__thumbnail img').alt = portfolioItem.querySelector('.work__title').textContent;
    document.querySelector('.portfolio__popup-subtitle span').textContent = portfolioItem.querySelector('.work__title').textContent;
    document.querySelector('.portfolio__popup-body').innerHTML = portfolioItem.querySelector('.portfolio__item-details').innerHTML;
}

/*=============== INPUT ANIMATION ===============*/
const inputs = document.querySelectorAll('.input');

function focusFunc() {
    let parent = this.parentNode;
    parent.classList.add('focus');
}

function blurFunc() {
    let parent = this.parentNode;
    if (this.value === '') {
        parent.classList.remove('focus');
    }
}

inputs.forEach((input) => {
    input.addEventListener('focus', focusFunc);
    input.addEventListener('blur', blurFunc);
});

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = Array.from(document.querySelectorAll('section[id]'));
const navLinks = Array.from(document.querySelectorAll('.nav__menu a.nav_link'));

window.addEventListener('scroll', navHighlighter, { passive: true });
window.addEventListener('load', navHighlighter);

function navHighlighter() {
    const scrollY = window.scrollY || window.pageYOffset;
    const atBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
    let currentId = sections[0]?.id || '';

    if (atBottom && sections.length > 0) {
        currentId = sections[sections.length - 1].id;
    } else {
        sections.forEach((section) => {
            const top = section.offsetTop - 140;
            const height = section.offsetHeight;
            if (scrollY >= top && scrollY < top + height) {
                currentId = section.id;
            }
        });
    }

    navLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        link.classList.toggle('active-link', href === `#${currentId}`);
    });
}

/*=============== COPY PHONE NUMBER ===============*/
const copyContent = async () => {
    const numberEl = document.getElementById('number');
    const feedbackEl = document.getElementById('copy-feedback');
    if (!numberEl) return;

    try {
        await navigator.clipboard.writeText(numberEl.textContent.trim());
        if (feedbackEl) {
            const original = feedbackEl.textContent;
            feedbackEl.textContent = 'Copied!';
            setTimeout(() => {
                feedbackEl.textContent = original;
            }, 1800);
        }
    } catch (err) {
        console.error('Failed to copy: ', err);
    }
};
