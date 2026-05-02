function toggleMenu() {
  const nav = document.querySelector('nav[role="navigation"]');
  // Toggle the 'show' class instead of using inline styles
  nav.classList.toggle('show');
}

// Make toggleMenu global
window.toggleMenu = toggleMenu;

// Attach event listener when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }
});

// Also try immediate attachment in case DOMContentLoaded already fired
const hamburger = document.querySelector('.hamburger');
if (hamburger) {
  hamburger.addEventListener('click', toggleMenu);
}

function filterProjects(category) {
    const projectCards = document.querySelectorAll('.project-card');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // active buttons
    filterButtons.forEach(btn => {
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // filter projects
    projectCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// Event listeners for filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        filterProjects(btn.dataset.filter);
    });
});

// Lightbox functionality
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxTriggers = document.querySelectorAll('.lightbox-trigger');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentImageIndex = 0;

function openLightbox(index) {
    currentImageIndex = index;
    lightboxImage.src = lightboxTriggers[index].src;
    lightbox.classList.add('active');
}

function closeLightbox() {
    lightbox.classList.remove('active');
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % lightboxTriggers.length;
    lightboxImage.src = lightboxTriggers[currentImageIndex].src;
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + lightboxTriggers.length) % lightboxTriggers.length;
    lightboxImage.src = lightboxTriggers[currentImageIndex].src;
}

// Event listeners
lightboxTriggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => openLightbox(index));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrevImage);
lightboxNext.addEventListener('click', showNextImage);

// close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// close lightbox with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// Navigate with arrow keys
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
});

// Form validation
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');

// Validation functions
function validateName(name) {
    if (name.trim() === '') {
        return 'Name is required';
    }
    if (name.trim().length < 2) {
        return 'Name must be at least 2 characters';
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        return 'Name can only contain letters and spaces';
    }
    return '';
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.trim() === '') {
        return 'Email is required';
    }
    if (!emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return '';
}

function validateMessage(message) {
    if (message.trim() === '') {
        return 'Message is required';
    }
    if (message.trim().length < 10) {
        return 'Message must be at least 10 characters';
    }
    return '';
}

function showError(input, errorElement, message) {
    if (message) {
        input.classList.add('invalid');
        input.classList.remove('valid');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    } else {
        input.classList.remove('invalid');
        input.classList.add('valid');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

// Real-time validation
nameInput.addEventListener('blur', () => {
    const error = validateName(nameInput.value);
    showError(nameInput, nameError, error);
});

nameInput.addEventListener('input', () => {
    const error = validateName(nameInput.value);
    showError(nameInput, nameError, error);
});

emailInput.addEventListener('blur', () => {
    const error = validateEmail(emailInput.value);
    showError(emailInput, emailError, error);
});

emailInput.addEventListener('input', () => {
    const error = validateEmail(emailInput.value);
    showError(emailInput, emailError, error);
});

messageInput.addEventListener('blur', () => {
    const error = validateMessage(messageInput.value);
    showError(messageInput, messageError, error);
});

messageInput.addEventListener('input', () => {
    const error = validateMessage(messageInput.value);
    showError(messageInput, messageError, error);
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    const nameValidation = validateName(nameInput.value);
    const emailValidation = validateEmail(emailInput.value);
    const messageValidation = validateMessage(messageInput.value);
    
    showError(nameInput, nameError, nameValidation);
    showError(emailInput, emailError, emailValidation);
    showError(messageInput, messageError, messageValidation);
    
    // If all valid, submit
    if (!nameValidation && !emailValidation && !messageValidation) {
        alert('Form submitted successfully!\nName: ' + nameInput.value + '\nEmail: ' + emailInput.value);
        contactForm.reset();
        nameInput.classList.remove('valid');
        emailInput.classList.remove('valid');
        messageInput.classList.remove('valid');
    }
});

// testing pages