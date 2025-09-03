// Login Animations and Interactions

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initPasswordToggle();
    initFormValidation();
    initFormAnimations();
    initLoadingStates();
    initAlertAnimations();
    initBackgroundEffects();
});

// Password Toggle Functionality
function initPasswordToggle() {
    const toggleBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    
    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = toggleBtn.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
            
            // Add animation
            icon.style.transform = 'scale(0.8)';
            setTimeout(() => {
                icon.style.transform = 'scale(1)';
            }, 150);
        });
    }
}

// Form Validation and Visual Feedback
function initFormValidation() {
    const form = document.getElementById('loginForm');
    const inputs = form.querySelectorAll('input[required]');
    
    inputs.forEach(input => {
        // Real-time validation
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
        
        // Floating label animation
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', handleFormSubmit);
}

function validateField(e) {
    const field = e.target;
    const container = field.parentElement;
    const fieldName = field.name;
    
    // Remove existing error states
    container.classList.remove('error');
    removeFieldError(container);
    
    let isValid = true;
    let errorMessage = '';
    
    // Email validation
    if (fieldName === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'Por favor ingresa un email válido';
        }
    }
    
    // Password validation
    if (fieldName === 'password' && field.value) {
        if (field.value.length < 6) {
            isValid = false;
            errorMessage = 'La contraseña debe tener al menos 6 caracteres';
        }
    }
    
    // Required field validation
    if (field.hasAttribute('required') && !field.value.trim()) {
        isValid = false;
        errorMessage = 'Este campo es obligatorio';
    }
    
    if (!isValid) {
        showFieldError(container, errorMessage);
        field.classList.add('error');
        
        // Shake animation
        container.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            container.style.animation = '';
        }, 500);
    }
    
    return isValid;
}

function clearFieldError(e) {
    const field = e.target;
    const container = field.parentElement;
    
    if (field.classList.contains('error')) {
        field.classList.remove('error');
        container.classList.remove('error');
        removeFieldError(container);
    }
}

function showFieldError(container, message) {
    removeFieldError(container);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    container.appendChild(errorDiv);
    container.classList.add('error');
    
    // Animate error message
    setTimeout(() => {
        errorDiv.style.opacity = '1';
        errorDiv.style.transform = 'translateY(0)';
    }, 10);
}

function removeFieldError(container) {
    const existingError = container.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Form Animations
function initFormAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    
    // Stagger animation for form groups
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            group.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });
    
    // Parallax effect on scroll (for mobile)
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const shapes = document.querySelectorAll('.shape');
        
        shapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Loading States
function initLoadingStates() {
    const loginBtn = document.getElementById('loginBtn');
    const form = document.getElementById('loginForm');
    
    if (!loginBtn || !form) return;
    
    form.addEventListener('submit', function() {
        // Add loading state
        loginBtn.classList.add('loading');
        loginBtn.disabled = true;
        
        // Create ripple effect
        createRippleEffect(loginBtn);
    });
}

function handleFormSubmit(e) {
    const form = e.target;
    const inputs = form.querySelectorAll('input[required]');
    let isFormValid = true;
    
    // Validate all fields
    inputs.forEach(input => {
        const fieldValid = validateField({ target: input });
        if (!fieldValid) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        e.preventDefault();
        
        // Remove loading state if form is invalid
        const loginBtn = document.getElementById('loginBtn');
        loginBtn.classList.remove('loading');
        loginBtn.disabled = false;
        
        // Show general error
        showFormError('Por favor corrige los errores antes de continuar');
        return false;
    }
    
    return true;
}

function createRippleEffect(button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (rect.width / 2 - size / 2) + 'px';
    ripple.style.top = (rect.height / 2 - size / 2) + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Alert Animations
function initAlertAnimations() {
    const alerts = document.querySelectorAll('.alert');
    
    alerts.forEach(alert => {
        // Auto-hide error alerts after 5 seconds
        if (alert.classList.contains('alert-error')) {
            setTimeout(() => {
                hideAlert(alert);
            }, 5000);
        }
        
        // Add close button functionality
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.className = 'alert-close';
        closeBtn.addEventListener('click', () => hideAlert(alert));
        alert.appendChild(closeBtn);
    });
}

function hideAlert(alert) {
    alert.style.animation = 'slideOutUp 0.4s ease-in-out forwards';
    setTimeout(() => {
        if (alert.parentNode) {
            alert.parentNode.removeChild(alert);
        }
    }, 400);
}

function showFormError(message) {
    // Remove existing form errors
    const existingError = document.querySelector('.form-error');
    if (existingError) {
        existingError.remove();
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'alert alert-error form-error';
    errorDiv.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <span>${message}</span>
    `;
    
    const form = document.getElementById('loginForm');
    form.insertBefore(errorDiv, form.firstChild);
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
        hideAlert(errorDiv);
    }, 4000);
}

// Background Effects
function initBackgroundEffects() {
    createFloatingElements();
    initMouseFollowEffect();
    initTiltEffect();
}

function createFloatingElements() {
    const container = document.querySelector('.floating-particles');
    if (!container) return;
    
    // Add more dynamic particles
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (8 + Math.random() * 4) + 's';
        container.appendChild(particle);
    }
}

function initMouseFollowEffect() {
    const loginCard = document.querySelector('.login-card');
    if (!loginCard) return;
    
    document.addEventListener('mousemove', function(e) {
        const rect = loginCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Create subtle glow effect following mouse
        const glow = document.createElement('div');
        glow.className = 'mouse-glow';
        glow.style.left = x + 'px';
        glow.style.top = y + 'px';
        
        loginCard.appendChild(glow);
        
        setTimeout(() => {
            glow.remove();
        }, 1000);
    });
}

function initTiltEffect() {
    const loginCard = document.querySelector('.login-card');
    if (!loginCard) return;
    
    loginCard.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    
    loginCard.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Intersection Observer for animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    const animatedElements = document.querySelectorAll('.form-group, .login-header, .login-footer');
    animatedElements.forEach(el => observer.observe(el));
}

// Performance optimizations
function initPerformanceOptimizations() {
    // Preload critical fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap';
    fontLink.as = 'style';
    document.head.appendChild(fontLink);
    
    // Optimize animations for low-end devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.body.classList.add('reduced-motion');
    }
    
    // Respect user's motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.body.classList.add('reduced-motion');
    }
}

// Initialize performance optimizations
initPerformanceOptimizations();

// Keyboard navigation improvements
document.addEventListener('keydown', function(e) {
    // Enter key on form fields
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        const form = e.target.closest('form');
        const inputs = Array.from(form.querySelectorAll('input'));
        const currentIndex = inputs.indexOf(e.target);
        
        if (currentIndex < inputs.length - 1) {
            inputs[currentIndex + 1].focus();
        } else {
            form.querySelector('button[type="submit"]').click();
        }
    }
    
    // Escape key to clear focus
    if (e.key === 'Escape') {
        document.activeElement.blur();
    }
});

// Custom CSS animations and styles will be injected
const additionalStyles = `
    /* Additional CSS for JavaScript interactions */
    .field-error {
        color: var(--error-color);
        font-size: 0.85rem;
        margin-top: 0.5rem;
        opacity: 0;
        transform: translateY(-10px);
        transition: all 0.3s ease;
        position: absolute;
        bottom: -25px;
        left: 0;
    }
    
    .input-container.error input {
        border-color: var(--error-color);
        animation: shake 0.5s ease-in-out;
    }
    
    .alert-close {
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        padding: 0.25rem;
        margin-left: auto;
        border-radius: 50%;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background-color 0.2s ease;
    }
    
    .alert-close:hover {
        background: rgba(0, 0, 0, 0.1);
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    .mouse-glow {
        position: absolute;
        width: 100px;
        height: 100px;
        background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
        pointer-events: none;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        animation: glow-fade 1s ease-out forwards;
    }
    
    .reduced-motion * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes glow-fade {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.5);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1.5);
        }
    }
    
    @keyframes slideOutUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    /* Focus styles for accessibility */
    .btn-login:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
    }
    
    .input-container input:focus-visible {
        outline: none;
    }
    
    .toggle-password:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
    }
    
    /* Loading state styles */
    .login-card.loading::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.8);
        backdrop-filter: blur(2px);
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);