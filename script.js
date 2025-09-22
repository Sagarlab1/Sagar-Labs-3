document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Particles.js Background (only on desktop)
    if (window.innerWidth > 768) {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 80,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#ffffff"
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    }
                },
                "opacity": {
                    "value": 0.5,
                    "random": false
                },
                "size": {
                    "value": 3,
                    "random": true
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#ffffff",
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 1
                        }
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
    }

    // Scroll Progress Bar
    const scrollProgress = document.getElementById('scroll-progress');
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (scrollTop / scrollHeight) * 100;
            scrollProgress.style.width = scrolled + '%';
        });
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });
    }

    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-full');
        });
    }

    if (mobileMenuClose && mobileMenu) {
        mobileMenuClose.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
        });
    }

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu) {
                mobileMenu.classList.add('translate-x-full');
            }
        });
    });

    // Rotating Text Animation
    const rotatingText = document.getElementById('rotating-text');
    if (rotatingText) {
        const phrases = ["Innovación Exponencial", "Potencial Ilimitado", "El Futuro, Ahora"];
        let i = 0;
        let j = 0;
        let currentPhrase = [];
        let isDeleting = false;
        let isEnd = false;

        function loop() {
            isEnd = false;
            rotatingText.innerHTML = currentPhrase.join('');

            if (i < phrases.length) {
                if (!isDeleting && j <= phrases[i].length) {
                    currentPhrase.push(phrases[i][j]);
                    j++;
                    rotatingText.innerHTML = currentPhrase.join('');
                }

                if (isDeleting && j <= phrases[i].length) {
                    currentPhrase.pop(phrases[i][j]);
                    j--;
                    rotatingText.innerHTML = currentPhrase.join('');
                }

                if (j == phrases[i].length) {
                    isEnd = true;
                    isDeleting = true;
                }

                if (isDeleting && j === 0) {
                    currentPhrase = [];
                    isDeleting = false;
                    i++;
                    if (i === phrases.length) {
                        i = 0;
                    }
                }
            }
            const spedUp = Math.random() * (80 - 50) + 50;
            const normalSpeed = Math.random() * (300 - 200) + 200;
            const time = isEnd ? 2000 : isDeleting ? spedUp : normalSpeed;
            setTimeout(loop, time);
        }
        loop();
    }

    // Counters Animation
    const counters = document.querySelectorAll('[data-counter]');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-counter');
                let current = 0;
                const increment = target / 100;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.innerText = target.toLocaleString();
                        clearInterval(timer);
                    } else {
                        counter.innerText = Math.ceil(current).toLocaleString();
                    }
                }, 20);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });

    // Exponential Chart
    const chartCanvas = document.getElementById('exponential-chart');
    if (chartCanvas && typeof Chart !== 'undefined') {
        const ctx = chartCanvas.getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
                datasets: [{
                    label: 'Crecimiento Exponencial',
                    data: [1, 2, 4, 8, 16, 32],
                    borderColor: '#00FFFF',
                    backgroundColor: 'rgba(0, 255, 255, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#00FFFF',
                    pointBorderColor: '#39FF14',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#FFFFFF',
                            font: {
                                family: 'Inter'
                            }
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: '#FFFFFF',
                            font: {
                                family: 'Inter'
                            }
                        }
                    }
                },
                elements: {
                    point: {
                        hoverRadius: 8
                    }
                }
            }
        });
    }

    // Chatbot Functionality
    const chatbotModal = document.getElementById('chatbot-modal');
    const chatbotTitle = document.getElementById('chatbot-title');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotInput = document.getElementById('chatbot-input');
    const sendButton = document.getElementById('send-message');
    const voiceBtn = document.getElementById('voice-btn');
    const chatToggle = document.getElementById('chat-toggle');
    const closeChatbot = document.getElementById('close-chatbot');

    let currentBot = '';
    let conversationContext = [];

    // Bot configurations
    const botData = {
        'creativity': {
            title: 'Creatividad Exponencial',
            avatar: 'lightbulb',
            welcome: '¡Hola! Soy el IA de Creatividad Exponencial. Estoy aquí para ayudarte a liberar tu potencial creativo a través de ideación aumentada por IA. ¿Qué proyecto creativo tienes en mente?',
            responses: [
                'Excelente idea. Para potenciar tu creatividad, te sugiero aplicar el principio de polinización cruzada: combina elementos de diferentes industrias.',
                'Interesante enfoque. ¿Has considerado usar biomimética? La naturaleza tiene soluciones increíbles que podemos adaptar.',
                'Me gusta tu pensamiento. Probemos una técnica de ideación divergente: genera 10 ideas más, sin juzgar ninguna.',
                'Fascinante perspectiva. Para amplificar esto, podríamos usar IA generativa para explorar variaciones que no habías considerado.',
                'Brillante concepto. Te recomiendo documentar este proceso creativo para identificar patrones en tu metodología de innovación.'
            ]
        },
        'ai-generative': {
            title: 'Inteligencia Generativa',
            avatar: 'cpu',
            welcome: 'Saludos. Soy el IA de Inteligencia Generativa. Mi especialidad es desarrollar sistemas que crean conocimiento completamente nuevo. ¿Qué tipo de contenido o solución te gustaría generar?',
            responses: [
                'Perfecto. Para generar contenido de alta calidad, necesitamos definir parámetros específicos y entrenar modelos con datos relevantes.',
                'Excelente dirección. Los sistemas generativos más efectivos combinan múltiples modalidades: texto, imagen, audio y datos estructurados.',
                'Interesante desafío. Podemos usar técnicas de transfer learning para adaptar modelos pre-entrenados a tu caso específico.',
                'Muy prometedor. Te sugiero implementar un pipeline de generación iterativa con retroalimentación humana en el bucle.',
                'Innovador enfoque. Considera usar técnicas de few-shot learning para generar resultados con mínimos ejemplos de entrenamiento.'
            ]
        },
        'critical-thinking': {
            title: 'Razonamiento Exponencial',
            avatar: 'brain',
            welcome: 'Hola. Soy el IA de Razonamiento Exponencial. Mi función es amplificar tus capacidades de pensamiento crítico para decisiones complejas. ¿Qué dilema o decisión necesitas analizar?',
            responses: [
                'Excelente pregunta. Analicemos esto usando el marco de pensamiento de primer principio: ¿cuáles son las verdades fundamentales?',
                'Interesante dilema. Apliquemos análisis de escenarios múltiples: ¿cuáles son los mejores, peores y más probables resultados?',
                'Buen punto. Consideremos los sesgos cognitivos que podrían estar influyendo en esta decisión.',
                'Perspectiva valiosa. Usemos el pensamiento sistémico: ¿cómo interactúan todos los elementos de este problema?',
                'Reflexión profunda. Te sugiero aplicar el método socrático: cuestiona cada suposición hasta llegar a la raíz.'
            ]
        },
        'entrepreneurship': {
            title: 'Emprendimiento Exponencial',
            avatar: 'rocket',
            welcome: '¡Hola! Soy el IA de Emprendimiento Exponencial. Estoy aquí para ayudarte a construir empresas que aprovechan tecnologías exponenciales. ¿Qué startup o modelo de negocio quieres desarrollar?',
            responses: [
                '¡Excelente visión! Para escalar exponencialmente, necesitas identificar efectos de red y bucles de retroalimentación positiva.',
                'Gran oportunidad. Analicemos el mercado total direccionable y cómo las tecnologías exponenciales pueden expandirlo.',
                'Interesante modelo. ¿Has considerado cómo la IA, blockchain o biotecnología podrían potenciar tu propuesta de valor?',
                'Prometedor enfoque. Te sugiero validar rápidamente con un MVP y usar métricas de crecimiento exponencial.',
                'Innovadora idea. Considera partnerships estratégicos con plataformas existentes para acelerar la adopción.'
            ]
        },
        'blockchain': {
            title: 'Futuro Descentralizado',
            avatar: 'link',
            welcome: 'Saludos. Soy el IA de Futuro Descentralizado. Mi especialidad es diseñar sistemas que permiten confianza y transparencia sin intermediarios. ¿Qué aplicación descentralizada tienes en mente?',
            responses: [
                'Excelente concepto. Para la descentralización efectiva, necesitamos diseñar incentivos económicos alineados con el comportamiento deseado.',
                'Interesante propuesta. Consideremos qué tipo de consenso sería más apropiado: Proof of Work, Proof of Stake, o algo híbrido.',
                'Gran visión. Los contratos inteligentes pueden automatizar la confianza, pero debemos considerar la seguridad y auditabilidad.',
                'Prometedor proyecto. Te sugiero explorar interoperabilidad entre diferentes blockchains para maximizar el alcance.',
                'Innovador enfoque. Considera cómo los tokens pueden crear nuevos modelos económicos y comunidades auto-sostenibles.'
            ]
        },
        'support': {
            title: 'Inteligencia Colaborativa',
            avatar: 'users',
            welcome: '¡Hola! Soy tu asistente de Inteligencia Colaborativa en Sagar Labs. Estoy aquí para ayudarte con cualquier consulta sobre nuestra investigación, proyectos o cómo unirte a nuestra comunidad. ¿En qué puedo asistirte?',
            responses: [
                'Perfecto. Sagar Labs se enfoca en seis pilares de investigación exponencial. ¿Te interesa algún área específica?',
                'Excelente pregunta. Nuestros proyectos combinan investigación rigurosa con aplicación práctica para impacto real.',
                'Me alegra tu interés. Tenemos múltiples formas de colaboración: investigación, innovación, emprendimiento y soporte.',
                'Gran consulta. Nuestro enfoque multidisciplinario permite abordar desafíos complejos desde múltiples perspectivas.',
                'Interesante punto. Te puedo conectar con el equipo especializado en esa área para una conversación más profunda.'
            ]
        }
    };

    // Open chatbot function
    window.openChatbot = (bot) => {
        if (!chatbotModal || !botData[bot]) return;
        
        currentBot = bot;
        conversationContext = [];
        
        // Update UI
        if (chatbotTitle) chatbotTitle.innerText = botData[bot].title;
        if (chatbotMessages) chatbotMessages.innerHTML = '';
        
        // Add welcome message
        addMessage('bot', botData[bot].welcome);
        
        // Show modal
        chatbotModal.classList.remove('hidden');
        
        // Focus input
        if (chatbotInput) {
            setTimeout(() => chatbotInput.focus(), 300);
        }
    };

    // Close chatbot function
    window.closeChatbot = () => {
        if (chatbotModal) {
            chatbotModal.classList.add('hidden');
        }
    };

    // Send message function
    window.sendMessage = () => {
        if (!chatbotInput || !currentBot) return;
        
        const text = chatbotInput.value.trim();
        if (text === '') return;
        
        // Add user message
        addMessage('user', text);
        chatbotInput.value = '';
        
        // Add to conversation context
        conversationContext.push({ role: 'user', content: text });
        
        // Generate bot response
        setTimeout(() => {
            const response = generateBotResponse(text, currentBot);
            addMessage('bot', response);
            conversationContext.push({ role: 'bot', content: response });
        }, 1000 + Math.random() * 1000); // Random delay for more natural feel
    };

    // Generate bot response
    function generateBotResponse(userMessage, botType) {
        const bot = botData[botType];
        if (!bot) return 'Lo siento, no pude procesar tu mensaje.';
        
        // Simple keyword-based response selection
        const responses = bot.responses;
        const randomIndex = Math.floor(Math.random() * responses.length);
        return responses[randomIndex];
    }

    // Add message to chat
    function addMessage(sender, text) {
        if (!chatbotMessages) return;
        
        const message = document.createElement('div');
        message.className = `message-${sender}`;
        message.textContent = text;
        
        chatbotMessages.appendChild(message);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Event listeners for chatbot
    if (closeChatbot) {
        closeChatbot.addEventListener('click', () => {
            window.closeChatbot();
        });
    }

    if (sendButton) {
        sendButton.addEventListener('click', () => {
            window.sendMessage();
        });
    }

    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                window.sendMessage();
            }
        });
    }

    if (chatToggle) {
        chatToggle.addEventListener('click', () => {
            window.openChatbot('support');
        });
    }

    // Research card click handlers
    const researchCards = document.querySelectorAll('.research-card');
    researchCards.forEach(card => {
        card.addEventListener('click', () => {
            const chatbot = card.getAttribute('data-chatbot');
            if (chatbot) {
                window.openChatbot(chatbot);
            }
        });
    });

    // Voice Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition && voiceBtn) {
        const recognition = new SpeechRecognition();
        recognition.lang = 'es-ES';
        recognition.continuous = false;
        recognition.interimResults = false;

        voiceBtn.addEventListener('click', () => {
            if (voiceBtn.classList.contains('voice-active')) {
                recognition.stop();
                return;
            }
            
            recognition.start();
            voiceBtn.classList.add('voice-active');
            voiceBtn.innerHTML = '<i data-lucide="mic-off" class="w-4 h-4"></i>';
            lucide.createIcons();
        });

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            if (chatbotInput) {
                chatbotInput.value = transcript;
                window.sendMessage();
            }
        };

        recognition.onend = () => {
            voiceBtn.classList.remove('voice-active');
            voiceBtn.innerHTML = '<i data-lucide="mic" class="w-4 h-4"></i>';
            lucide.createIcons();
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            voiceBtn.classList.remove('voice-active');
            voiceBtn.innerHTML = '<i data-lucide="mic" class="w-4 h-4"></i>';
            lucide.createIcons();
        };
    } else if (voiceBtn) {
        // Disable voice button if not supported
        voiceBtn.disabled = true;
        voiceBtn.classList.add('opacity-50');
        voiceBtn.title = 'Reconocimiento de voz no soportado en este navegador';
    }

    // Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Add loading state
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Enviando...';
            submitButton.disabled = true;
            
            try {
                // Submit form using Formspree
                const formData = new FormData(contactForm);
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Show success message
                    if (formSuccess) {
                        formSuccess.classList.remove('hidden');
                        formSuccess.scrollIntoView({ behavior: 'smooth' });
                    }
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        if (formSuccess) {
                            formSuccess.classList.add('hidden');
                        }
                    }, 5000);
                } else {
                    throw new Error('Error en el envío');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Hubo un error al enviar el mensaje. Por favor, intenta nuevamente.');
            } finally {
                // Restore button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // GSAP Animations (if available)
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        
        // Fade in animations for sections
        gsap.utils.toArray('section').forEach(section => {
            gsap.fromTo(section, 
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
        
        // Research cards animation
        gsap.utils.toArray('.research-card').forEach((card, index) => {
            gsap.fromTo(card,
                { opacity: 0, y: 30, scale: 0.9 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.6,
                    delay: index * 0.1,
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }

    // Close modal when clicking outside
    if (chatbotModal) {
        chatbotModal.addEventListener('click', (e) => {
            if (e.target === chatbotModal) {
                window.closeChatbot();
            }
        });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Escape key to close chatbot
        if (e.key === 'Escape' && chatbotModal && !chatbotModal.classList.contains('hidden')) {
            window.closeChatbot();
        }
    });

    // Initialize fade-in observer for elements
    const fadeElements = document.querySelectorAll('.fade-in');
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => fadeObserver.observe(el));

    console.log('Sagar Labs initialized successfully! 🚀');
});

