// ==========================================
// 1. TEMA CLARO / OSCURO (THEME TOGGLE)
// ==========================================
const themeToggleBtn = document.getElementById('themeToggleBtn');
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'light') {
    document.body.classList.add('light-mode');
    if (themeToggleBtn) themeToggleBtn.textContent = '☀️';
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        let theme = 'dark';
        if (document.body.classList.contains('light-mode')) {
            theme = 'light';
            themeToggleBtn.textContent = '☀️';
        } else {
            themeToggleBtn.textContent = '🌙';
        }
        
        localStorage.setItem('theme', theme);
    });
}

// ==========================================
// 2. BOTÓN SCROLL TO TOP
// ==========================================
const scrollTopBtn = document.getElementById('scrollTopBtn');

if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================
// 3. FORMULARIO DE CONTACTO
// ==========================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const btnSend = document.getElementById('btnSend');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (btnSend) {
            btnSend.disabled = true;
            btnSend.textContent = 'Enviando...';
        }

        const formData = new FormData(contactForm);

        try {
            const response = await fetch('send_mail.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (formSuccess) {
                formSuccess.style.display = 'block';
                formSuccess.textContent = result.message;

                if (response.ok) {
                    formSuccess.style.color = '#38bdf8';
                    formSuccess.style.borderColor = '#38bdf8';
                    contactForm.reset();
                } else {
                    formSuccess.style.color = '#ef4444';
                    formSuccess.style.borderColor = '#ef4444';
                }
            }
        } catch (error) {
            if (formSuccess) {
                formSuccess.style.display = 'block';
                formSuccess.style.color = '#ef4444';
                formSuccess.style.borderColor = '#ef4444';
                formSuccess.textContent = 'Error al procesar la solicitud.';
            }
        } finally {
            if (btnSend) {
                btnSend.disabled = false;
                btnSend.textContent = 'Send Message';
            }
        }
    });
}

// ==========================================
// 4. SISTEMA DE TRADUCCIÓN (IDIOMA)
// ==========================================
let currentLang = 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'es' : 'en';

    // Cambia el texto del indicador del botón
    const langText = document.getElementById('lang-text');
    if (langText) {
        langText.innerText = currentLang === 'en' ? 'ES' : 'EN';
    }

    // Busca y traduce todos los elementos con data-es y data-en
    const elements = document.querySelectorAll('[data-es][data-en]');
    elements.forEach(el => {
        const translation = el.getAttribute(`data-${currentLang}`);
        if (translation) {
            el.innerText = translation;
        }
    });
}


function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const themeIcon = document.getElementById('theme-icon');
    
    if (document.body.classList.contains('light-theme')) {
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    }
}

// Cargar preferencia guardada al recargar la página
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-theme');
        const themeIcon = document.getElementById('theme-icon');
        if (themeIcon) themeIcon.textContent = '☀️';
    }
});