// ===================================
// CLASE PRINCIPAL DE NAVEGACIÓN
// ===================================
class Navigation {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.logo = document.getElementById('logo');
        this.sections = document.querySelectorAll('section[id]');
        this.init();
    }

    init() {
        this.setupSmoothScroll();
        this.setupLogoClick();
        this.setupScrollSpy();
        this.setBackgroundImages();
    }

    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('data-section');
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Manejar también el botón "Cotiza aquí"
        const btnCotiza = document.querySelector('.btn-cotiza');
        if (btnCotiza) {
            btnCotiza.addEventListener('click', (e) => {
                e.preventDefault();
                const contactSection = document.getElementById('contacto');
                if (contactSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = contactSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        }

        // Manejar los botones de CTA que van a contacto
        const ctaButtons = document.querySelectorAll('a[href="#contacto"]');
        ctaButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const contactSection = document.getElementById('contacto');
                if (contactSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = contactSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    setupLogoClick() {
        if (this.logo) {
            this.logo.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    setupScrollSpy() {
        window.addEventListener('scroll', () => {
            let current = '';
            const headerHeight = document.querySelector('.header').offsetHeight;
            
            this.sections.forEach(section => {
                const sectionTop = section.offsetTop - headerHeight - 100;
                const sectionHeight = section.offsetHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === current) {
                    link.classList.add('active');
                }
            });
        });
    }

    setBackgroundImages() {
        // Establecer imágenes de fondo para las secciones
        const sections = document.querySelectorAll('[data-background]');
        sections.forEach(section => {
            const bgImage = section.getAttribute('data-background');
            section.style.backgroundImage = `url('IMG/${bgImage}')`;
        });
    }
}

// ===================================
// CLASE PARA EL FORMULARIO DE CONTACTO
// ===================================
class ContactForm {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.init();
    }

    init() {
        if (this.form) {
            this.setupFormSubmit();
            this.setupFormValidation();
        }
    }

    setupFormSubmit() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (this.validateForm()) {
                this.submitForm();
            }
        });
    }

    setupFormValidation() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    this.validateField(input);
                }
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;

        // Remover mensaje de error previo
        this.removeError(field);

        if (field.hasAttribute('required') && value === '') {
            isValid = false;
            this.showError(field, 'Este campo es requerido');
        } else if (field.type === 'email' && value !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                this.showError(field, 'Por favor ingresa un correo electrónico válido');
            }
        }

        return isValid;
    }

    validateForm() {
        const inputs = this.form.querySelectorAll('input, select, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    showError(field, message) {
        field.classList.add('error');
        field.style.borderColor = '#e74c3c';
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '14px';
        errorDiv.style.marginTop = '5px';
        errorDiv.textContent = message;
        
        field.parentElement.appendChild(errorDiv);
    }

    removeError(field) {
        field.classList.remove('error');
        field.style.borderColor = '';
        
        const errorMessage = field.parentElement.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    submitForm() {
        const formData = new FormData(this.form);
        const data = {};
        
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // Crear el contenido del correo
        const mailtoLink = this.createMailtoLink(data);
        
        // Abrir cliente de correo
        window.location.href = mailtoLink;
        
        // Mostrar mensaje de éxito
        this.showSuccessMessage();
        
        // Limpiar formulario
        this.form.reset();
    }

    createMailtoLink(data) {
        const email = 'info@gestionydesarrolloempresarial.com';
        const subject = encodeURIComponent(`Solicitud de contacto - ${data.empresa}`);
        const body = encodeURIComponent(`
Solicitud de Contacto

Empresa: ${data.empresa}
Nombre del contacto: ${data.nombre}
Correo electrónico: ${data.email}
Servicio de interés: ${data.servicio}

Mensaje:
${data.mensaje}
        `);
        
        return `mailto:${email}?subject=${subject}&body=${body}`;
    }

    showSuccessMessage() {
        // Crear mensaje de éxito
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            position: fixed;
            top: 120px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #27ae60;
            color: white;
            padding: 20px 40px;
            border-radius: 8px;
            z-index: 9999;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            animation: slideDown 0.3s ease;
        `;
        successDiv.textContent = '¡Mensaje enviado! Nos pondremos en contacto contigo pronto.';
        
        document.body.appendChild(successDiv);
        
        // Remover después de 4 segundos
        setTimeout(() => {
            successDiv.style.animation = 'slideUp 0.3s ease';
            setTimeout(() => {
                successDiv.remove();
            }, 300);
        }, 4000);
    }
}

// ===================================
// CLASE PARA ANIMACIONES
// ===================================
class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.observeElements();
        this.setupParallax();
    }

    observeElements() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        // Observar tarjetas y elementos
        const elements = document.querySelectorAll(
            '.enfoque-item, .servicio-card, .proceso-step, .servicio-detalle, .nosotros-block'
        );
        
        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    setupParallax() {
        const sections = document.querySelectorAll('[data-background]');
        
        window.addEventListener('scroll', () => {
            sections.forEach(section => {
                const scrollPosition = window.pageYOffset;
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPosition >= sectionTop - window.innerHeight && 
                    scrollPosition <= sectionTop + sectionHeight) {
                    const parallaxSpeed = 0.5;
                    const yPos = (scrollPosition - sectionTop) * parallaxSpeed;
                    section.style.backgroundPosition = `center ${yPos}px`;
                }
            });
        });
    }
}

// ===================================
// CLASE PARA INTERACCIONES DE UI
// ===================================
class UIInteractions {
    constructor() {
        this.init();
    }

    init() {
        this.setupServiceCards();
        this.setupHeaderScroll();
    }

    setupServiceCards() {
        const serviceCards = document.querySelectorAll('.servicio-card');
        
        serviceCards.forEach(card => {
            card.addEventListener('click', () => {
                const serviciosSection = document.getElementById('servicios');
                if (serviciosSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = serviciosSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    setupHeaderScroll() {
        const header = document.querySelector('.header');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
            } else {
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }

            lastScroll = currentScroll;
        });
    }
}

// ===================================
// CLASE PRINCIPAL DE LA APLICACIÓN
// ===================================
class GDEWebsite {
    constructor() {
        this.navigation = null;
        this.contactForm = null;
        this.animations = null;
        this.uiInteractions = null;
        this.init();
    }

    init() {
        // Esperar a que el DOM esté completamente cargado
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.initializeComponents();
            });
        } else {
            this.initializeComponents();
        }
    }

    initializeComponents() {
        // Inicializar todas las clases
        this.navigation = new Navigation();
        this.mobileMenu = new MobileMenu();
        this.contactForm = new ContactForm('contactForm');
        this.ModalCotiza = new ModalCotiza();
        this.animations = new Animations();
        this.uiInteractions = new UIInteractions();
        
        // Agregar estilos de animación
        this.addAnimationStyles();
        
        console.log('GDE Website initialized successfully');
    }

    addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideDown {
                from {
                    transform: translate(-50%, -100%);
                    opacity: 0;
                }
                to {
                    transform: translate(-50%, 0);
                    opacity: 1;
                }
            }

            @keyframes slideUp {
                from {
                    transform: translate(-50%, 0);
                    opacity: 1;
                }
                to {
                    transform: translate(-50%, -100%);
                    opacity: 0;
                }
            }

            .fade-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// ===================================
// CLASE PARA EL MODAL DE COTIZACIÓN
// ===================================
class ModalCotiza {
    constructor() {
        this.modal = document.getElementById('modalCotiza');
        this.triggers = document.querySelectorAll('.btn-cotiza, a[href="#cotiza"]');
        this.closeBtn = document.querySelector('.modal-close');
        this.form = document.getElementById('cotizaForm');
        this.init();
    }

    init() {
        if (!this.modal) return;
        
        this.setupTriggers();
        this.setupClose();
        this.setupFormSubmit();
    }

    setupTriggers() {
        this.triggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModal();
            });
        });
    }

    setupClose() {
        // Cerrar con el botón X
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => {
                this.closeModal();
            });
        }

        // Cerrar al hacer clic fuera del modal
        window.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModal();
            }
        });

        // Cerrar con tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeModal();
            }
        });
    }

    setupFormSubmit() {
        if (!this.form) return;

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (this.validateForm()) {
                this.submitForm();
            }
        });

        // Validación en tiempo real
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    this.validateField(input);
                }
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;

        this.removeError(field);

        if (field.hasAttribute('required') && value === '') {
            isValid = false;
            this.showError(field, 'Este campo es requerido');
        } else if (field.type === 'email' && value !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                this.showError(field, 'Ingresa un correo electrónico válido');
            }
        }

        return isValid;
    }

    validateForm() {
        const inputs = this.form.querySelectorAll('input[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    showError(field, message) {
        field.classList.add('error');
        field.style.borderColor = '#e74c3c';
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '13px';
        errorDiv.style.marginTop = '5px';
        errorDiv.textContent = message;
        
        field.parentElement.appendChild(errorDiv);
    }

    removeError(field) {
        field.classList.remove('error');
        field.style.borderColor = '';
        
        const errorMessage = field.parentElement.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    submitForm() {
        const formData = new FormData(this.form);
        const data = {};
        
        formData.forEach((value, key) => {
            data[key] = value;
        });

        const mailtoLink = this.createMailtoLink(data);
        window.location.href = mailtoLink;
        
        this.showSuccessMessage();
        this.form.reset();
        
        setTimeout(() => {
            this.closeModal();
        }, 2000);
    }

    createMailtoLink(data) {
        const email = 'info@gestionydesarrolloempresarial.com';
        const subject = encodeURIComponent(`Solicitud de cotización - ${data.empresa}`);
        const body = encodeURIComponent(`
Solicitud de Cotización

Empresa: ${data.empresa}
Nombre: ${data.nombre}
Correo electrónico: ${data.email}
Teléfono: ${data.telefono || 'No proporcionado'}
Servicio de interés: ${data.servicio}

Mensaje:
${data.mensaje || 'Sin mensaje adicional'}
        `);
        
        return `mailto:${email}?subject=${subject}&body=${body}`;
    }

    showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            position: fixed;
            top: 120px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #27ae60;
            color: white;
            padding: 20px 40px;
            border-radius: 8px;
            z-index: 99999;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            animation: slideDown 0.3s ease;
        `;
        successDiv.textContent = '¡Solicitud enviada! Nos contactaremos pronto.';
        
        document.body.appendChild(successDiv);
        
        setTimeout(() => {
            successDiv.style.animation = 'slideUp 0.3s ease';
            setTimeout(() => {
                successDiv.remove();
            }, 300);
        }, 3000);
    }

    openModal() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Limpiar errores
        const errors = this.modal.querySelectorAll('.error-message');
        errors.forEach(error => error.remove());
        
        const fields = this.modal.querySelectorAll('.error');
        fields.forEach(field => {
            field.classList.remove('error');
            field.style.borderColor = '';
        });
    }

}
// ===================================
// CLASE PARA EL MENÚ HAMBURGUESA
// ===================================
class MobileMenu {
    constructor() {
        this.menuToggle = document.getElementById('menuToggle');
        this.navList = document.querySelector('.nav-list');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        if (!this.menuToggle) return;
        
        this.setupToggle();
        this.setupLinkClicks();
    }

    setupToggle() {
        this.menuToggle.addEventListener('click', () => {
            this.toggleMenu();
        });
    }

    setupLinkClicks() {
        // Cerrar menú al hacer clic en un link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    this.closeMenu();
                }
            });
        });

        // Cerrar menú al hacer clic en "Cotiza aquí"
        const btnCotiza = document.querySelector('.btn-cotiza');
        if (btnCotiza) {
            btnCotiza.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    this.closeMenu();
                }
            });
        }
    }

    toggleMenu() {
        this.menuToggle.classList.toggle('active');
        this.navList.classList.toggle('active');
        
        // Prevenir scroll cuando el menú está abierto
        if (this.navList.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    closeMenu() {
        this.menuToggle.classList.remove('active');
        this.navList.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===================================
// INICIALIZAR LA APLICACIÓN
// ===================================
const gdeWebsite = new GDEWebsite();
