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

/*=============== SHOW SIDEBAR ===============*/
const navMenu = document.getElementById('sidebar'),
    navToggle = document.getElementById('nav__toggle'),
    navClose = document.getElementById('nav__close');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-sidebar');
    });
}

if (navClose && navMenu) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-sidebar');
    });
}

/* Close mobile sidebar after clicking any nav link */
document.querySelectorAll('.nav_link').forEach((link) => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.classList.remove('show-sidebar');
        }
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

/*=============== MIXITUP FILTER PORTFOLIO ===============*/
let mixerPortfolio = mixitup('.work__container', {
    selectors: {
        target: '.work__card'
    },
    animation: {
        duration: 400
    }
});

/*===== Link Active Work =====*/
const linkWork = document.querySelectorAll('.work__item');

function activeWork() {
    linkWork.forEach((l) => l.classList.remove('active__work'));
    this.classList.add('active__work');
}
linkWork.forEach((l) => l.addEventListener('click', activeWork));

/*===== Work Popup =====*/
const popup = document.querySelector('.portfolio__popup');
const popupClose = document.querySelector('.portfolio__popup-close');

document.addEventListener('click', (e) => {
    const btn = e.target.closest('.Work__button');
    if (btn) {
        const card = btn.closest('.work__card');
        if (card) {
            portfolioItemDetails(card);
            togglePortfolioPopup();
        }
    }
});

function togglePortfolioPopup() {
    if (popup) {
        popup.classList.toggle('open');
    }
}

if (popupClose) {
    popupClose.addEventListener('click', togglePortfolioPopup);
}

if (popup) {
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            togglePortfolioPopup();
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup && popup.classList.contains('open')) {
        togglePortfolioPopup();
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
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', navHighlighter);

function navHighlighter() {
    let scrollY = window.pageYOffset;
    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 80;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav__menu a[href*="${sectionId}"]`);

        if (!navLink) return;

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink.classList.add('active-link');
        } else {
            navLink.classList.remove('active-link');
        }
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
