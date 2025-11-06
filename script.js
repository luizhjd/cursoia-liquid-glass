// ===================================
// NAVEGAÇÃO MOBILE
// ===================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ===================================
// HEADER STICKY COM SOMBRA NO SCROLL
// ===================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
    }
});

// ===================================
// FAQ ACCORDION
// ===================================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Fechar todos os outros itens
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Abrir o item clicado (se não estava ativo)
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ===================================
// SMOOTH SCROLL PARA ÂNCORAS
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Ignorar links vazios ou apenas "#"
        if (href === '#' || href === '') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            const headerHeight = header.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// ANIMAÇÃO DE ENTRADA DOS ELEMENTOS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elementos para animar
const animatedElements = document.querySelectorAll('.problem-card, .product-card, .differential-item, .faq-item');

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// TRACKING DE EVENTOS (Placeholder)
// ===================================
function trackEvent(eventName, eventData = {}) {
    console.log('Event tracked:', eventName, eventData);
    
    // Aqui você pode integrar com Google Analytics, Facebook Pixel, etc.
    // Exemplo com Google Analytics (gtag):
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', eventName, eventData);
    // }
}

// Rastrear cliques nos CTAs
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const buttonText = e.target.textContent.trim();
        trackEvent('cta_click', {
            button_text: buttonText,
            button_location: e.target.closest('section')?.className || 'unknown'
        });
    });
});

// ===================================
// FORMULÁRIO DE CAPTURA (Placeholder)
// ===================================
// Se você adicionar um formulário de captura de leads, pode usar este código:
/*
const leadForm = document.getElementById('lead-form');

if (leadForm) {
    leadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(leadForm);
        const data = Object.fromEntries(formData);
        
        try {
            // Enviar para seu backend ou serviço de email marketing
            const response = await fetch('/api/leads', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                alert('Obrigado! Em breve entraremos em contato.');
                leadForm.reset();
                trackEvent('lead_captured', data);
            } else {
                alert('Erro ao enviar. Tente novamente.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Erro ao enviar. Tente novamente.');
        }
    });
}
*/

// ===================================
// PREVENÇÃO DE SCROLL HORIZONTAL
// ===================================
document.body.style.overflowX = 'hidden';

// ===================================
// LOG DE INICIALIZAÇÃO
// ===================================
console.log('Landing Page carregada com sucesso! 🚀');
console.log('Curso Prático de IA na Saúde');
