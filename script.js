const navToggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.navigation');
const navLinks = document.querySelectorAll('.navigation a');
const filterButtons = document.querySelectorAll('.filter-button');
const galleryCards = document.querySelectorAll('.gallery-card');
const modal = document.querySelector('.image-modal');
const modalImage = document.querySelector('.image-modal img');
const modalCaption = document.querySelector('.image-modal p');
const modalClose = document.querySelector('.image-modal__close');

if (navToggle && navigation) {
    navToggle.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navigation.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((item) => item.classList.remove('is-active'));
        button.classList.add('is-active');

        galleryCards.forEach((card) => {
            const category = card.dataset.category;
            card.classList.toggle('is-hidden', filter !== 'all' && category !== filter);
        });
    });
});

galleryCards.forEach((card) => {
    card.addEventListener('click', () => {
        const image = card.querySelector('img');
        modalImage.src = image.src;
        modalImage.alt = image.alt;
        if (modalCaption) {
            modalCaption.textContent = '';
        }
        modal.classList.remove('is-zoomed');
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
    });
});

function closeModal() {
    modal.classList.remove('is-open');
    modal.classList.remove('is-zoomed');
    modal.setAttribute('aria-hidden', 'true');
    modalImage.src = '';
}

if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

if (modal) {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
}

if (modalImage && modal) {
    modalImage.addEventListener('click', (event) => {
        event.stopPropagation();
        modal.classList.toggle('is-zoomed');
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
    }
});

const sections = [...document.querySelectorAll('main section[id]')];

function updateActiveLink() {
    const current = sections
        .map((section) => ({ id: section.id, offset: Math.abs(section.getBoundingClientRect().top - 100) }))
        .sort((a, b) => a.offset - b.offset)[0];

    if (!current) return;

    navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${current.id}`);
    });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

const internalAnchors = document.querySelectorAll('a[href^="#"]');

internalAnchors.forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
        const targetId = anchor.getAttribute('href');

        if (!targetId || targetId === '#') {
            return;
        }

        event.preventDefault();

        if (navigation && navToggle) {
            navigation.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
        }

        if (targetId === '#top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (history.replaceState) {
                history.replaceState(null, '', window.location.pathname);
            }
            return;
        }

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const topbarHeight = document.querySelector('.topbar')?.offsetHeight || 0;
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - topbarHeight - 12;

            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            history.replaceState(null, '', targetId);
        }
    });
});
