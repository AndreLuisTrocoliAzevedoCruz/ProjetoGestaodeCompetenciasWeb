// Sistema de Partículas para efeito visual
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.init();
    }

    init() {
        this.createParticles();
        this.animate();
    }

    createParticles() {
        const container = document.createElement('div');
        container.className = 'particles';
        document.querySelector('.login-container').appendChild(container);

        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            // Tamanho aleatório
            const size = Math.random() * 6 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            // Posição aleatória
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;

            // Atraso de animação
            particle.style.animationDelay = `${Math.random() * 6}s`;

            // Opacidade aleatória
            particle.style.opacity = Math.random() * 0.3 + 0.1;

            container.appendChild(particle);
        }
    }

    animate() {
        // Animação é feita via CSS
    }
}

// Sistema de Interações da Página Inicial
class HomePageInteractions {
    constructor() {
        this.init();
    }

    init() {
        this.addHoverEffects();
        this.addClickAnimations();
        this.addKeyboardNavigation();
        this.addLoadingAnimation();
        this.addAccessOptionEffects();
    }

    addHoverEffects() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');

        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                this.createRipple(e);
            });

            button.addEventListener('touchstart', (e) => {
                this.createRipple(e);
            }, { passive: true });
        });
    }

    createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
        circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
        circle.classList.add('ripple');

        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }

        button.appendChild(circle);
    }

    addClickAnimations() {
        const accessOptions = document.querySelectorAll('.access-option');

        accessOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                if (e.target.tagName === 'A') return;

                const link = option.querySelector('a');
                if (link) {
                    // Animação de clique
                    option.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        option.style.transform = '';
                    }, 150);
                }
            });
        });
    }

    addAccessOptionEffects() {
        const options = document.querySelectorAll('.access-option');

        options.forEach(option => {
            // Efeito de brilho ao passar o mouse
            option.addEventListener('mouseenter', () => {
                option.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.8))';
            });

            option.addEventListener('mouseleave', () => {
                option.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7))';
            });
        });
    }

    addKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            const accessOptions = document.querySelectorAll('.access-option');

            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();

                const currentIndex = Array.from(accessOptions).findIndex(opt =>
                    opt === document.activeElement.closest('.access-option')
                );

                let nextIndex;
                if (e.key === 'ArrowDown') {
                    nextIndex = currentIndex < accessOptions.length - 1 ? currentIndex + 1 : 0;
                } else {
                    nextIndex = currentIndex > 0 ? currentIndex - 1 : accessOptions.length - 1;
                }

                const link = accessOptions[nextIndex].querySelector('a');
                if (link) {
                    link.focus();
                }
            }

            // Enter para ativar o link focado
            if (e.key === 'Enter' && e.target.tagName === 'A') {
                e.target.click();
            }
        });
    }

    addLoadingAnimation() {
        // Adiciona uma classe de loading quando os links são clicados
        const links = document.querySelectorAll('a[href]');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                // Pequeno delay para mostrar a animação
                if (!link.href.includes('javascript:')) {
                    link.style.opacity = '0.7';
                    link.style.transform = 'scale(0.95)';

                    setTimeout(() => {
                        link.style.opacity = '';
                        link.style.transform = '';
                    }, 300);
                }
            });
        });
    }
}

// Sistema de Analytics e Performance
class PageAnalytics {
    constructor() {
        this.init();
    }

    init() {
        this.trackPageLoad();
        this.trackUserInteractions();
    }

    trackPageLoad() {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`🏠 Página inicial carregada em ${loadTime}ms`);

        if (loadTime > 3000) {
            console.warn('⏱️ Tempo de carregamento pode ser melhorado');
        }
    }

    trackUserInteractions() {
        const interactiveElements = document.querySelectorAll('a, button, .access-option');

        interactiveElements.forEach(element => {
            element.addEventListener('click', () => {
                const elementType = element.tagName.toLowerCase();
                const elementText = element.textContent.trim().substring(0, 30);

                console.log(`👤 Usuário clicou em: ${elementType} - ${elementText}`);
            });
        });
    }
}

// Inicialização quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa o sistema de partículas
    new ParticleSystem();

    // Inicializa as interações da página
    new HomePageInteractions();

    // Inicializa analytics
    new PageAnalytics();

    // Adiciona estilos dinâmicos para o ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }

        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }

        .btn-primary, .btn-secondary {
            position: relative;
            overflow: hidden;
        }

        /* Melhorias de acessibilidade */
        .keyboard-navigation a:focus,
        .keyboard-navigation button:focus {
            outline: 3px solid #667eea;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);

    // Efeito de entrada suave para todos os elementos
    const elements = document.querySelectorAll('.login-card > *');
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
    });

    console.log('🚀 Página inicial modernizada carregada com sucesso!');
});

// Prevenção de comportamentos indesejados
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

// Melhoria de acessibilidade
document.addEventListener('keyup', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Otimização para mobile
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');

    // Melhorias específicas para touch
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.style.minHeight = '44px';
        button.style.minWidth = '44px';
    });
}