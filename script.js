document.addEventListener('DOMContentLoaded', () => {
    // Navigation routing logic
    const navItems = document.querySelectorAll('.nav-item[data-target]');
    const sections = document.querySelectorAll('.page-section');

    function navigateTo(targetId) {
        // Update active nav
        navItems.forEach(item => {
            if (item.getAttribute('data-target') === targetId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Show target section, hide others
        sections.forEach(section => {
            if (section.id === targetId) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });

        // Scroll to top
        window.scrollTo(0, 0);
    }

    // Attach click listeners to nav links
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Only prevent default and navigate if it doesn't have a dropdown target
            if (!item.classList.contains('has-dropdown')) {
                e.preventDefault();
                const targetId = item.getAttribute('data-target');
                navigateTo(targetId);
            }
        });
    });

    // Blog Dropdown Logic
    const blogDropdownLinks = document.querySelectorAll('.dropdown-menu[id="blog-dropdown"] a[data-blog-target]');
    const blogContentAreas = document.querySelectorAll('.blog-content-area');

    blogDropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // First navigate to the blog section if not already there
            navigateTo('blog-section');

            // Add active class to main blog nav link
            document.querySelector('.nav-item[data-target="blog-section"]').classList.add('active');

            const contentTarget = link.getAttribute('data-blog-target');

            // Show only the selected blog area
            blogContentAreas.forEach(area => {
                if (area.id === contentTarget) {
                    area.style.display = 'block';
                    // Apply a slide down animation or fade in
                    area.style.animation = 'none';
                    area.offsetHeight; /* trigger reflow */
                    area.style.animation = 'fadeIn 0.5s ease-out';
                } else {
                    area.style.display = 'none';
                }
            });
        });
    });

    // Main Blog link click default behaviour
    const blogMainLink = document.querySelector('.nav-item[data-target="blog-section"]');
    blogMainLink.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('blog-section');
        // Optionally show all or default blog content
        blogContentAreas.forEach(area => {
            area.style.display = 'none';
        });
        document.getElementById('customer-reviews').style.display = 'block';
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        // Toggle mobile menu logic here (simplified for this demo)
        if (navLinksContainer.style.display === 'flex') {
            navLinksContainer.style.display = 'none';
        } else {
            navLinksContainer.style.display = 'flex';
            navLinksContainer.style.flexDirection = 'column';
            navLinksContainer.style.position = 'absolute';
            navLinksContainer.style.top = '80px';
            navLinksContainer.style.left = '0';
            navLinksContainer.style.width = '100%';
            navLinksContainer.style.background = '#fff';
            navLinksContainer.style.padding = '20px';
            navLinksContainer.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
        }
    });

    // FAQ Accordion Logic
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const icon = question.querySelector('ion-icon');

            const isOpen = answer.style.maxHeight;

            // Close all
            document.querySelectorAll('.faq-answer').forEach(ans => {
                ans.style.maxHeight = null;
            });
            document.querySelectorAll('.faq-question ion-icon').forEach(ic => {
                ic.name = 'add-outline';
            });

            // If was not open, open it
            if (!isOpen) {
                answer.style.maxHeight = answer.scrollHeight + "px";
                icon.name = 'remove-outline';
            }
        });
    });

    // Login Form Submission simulation
    const loginForm = document.getElementById('main-login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload
            alert('Login Successful! Welcome to Covelo.');
            // Navigate to "My Account" area upon simulated successful login
            navigateTo('account-section');
        });
    }

    // Login / Signup Toggle logic
    const showSignupBtn = document.getElementById('show-signup');
    const showLoginBtn = document.getElementById('show-login');
    const loginCard = document.getElementById('login-card-container');
    const signupCard = document.getElementById('signup-card-container');

    if (showSignupBtn && showLoginBtn && loginCard && signupCard) {
        showSignupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginCard.style.display = 'none';
            signupCard.style.display = 'block';
        });

        showLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            signupCard.style.display = 'none';
            loginCard.style.display = 'block';
        });
    }

    // Signup form submission
    const signupForm = document.getElementById('main-signup-form');
    if(signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Account created successfully!');
            navigateTo('account-section');
        });
    }

    // AI Chatbot Logic
    const chatbotTrigger = document.getElementById('chatbot-trigger');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotInput = document.getElementById('chatbot-input-field');
    const chatbotSend = document.getElementById('chatbot-send');
    const chatbotMessages = document.getElementById('chatbot-messages');

    if(chatbotTrigger && chatbotWindow) {
        // Toggle Window
        chatbotTrigger.addEventListener('click', () => {
            chatbotWindow.style.display = chatbotWindow.style.display === 'none' ? 'flex' : 'none';
        });

        chatbotClose.addEventListener('click', () => {
            chatbotWindow.style.display = 'none';
        });

        // Handle Send Message
        const sendMessage = () => {
            const text = chatbotInput.value.trim();
            if(!text) return;

            // Add user message
            const userMsg = document.createElement('div');
            userMsg.className = 'message user-message';
            userMsg.textContent = text;
            chatbotMessages.appendChild(userMsg);
            
            // Clear input
            chatbotInput.value = '';
            
            // Scroll to bottom
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

            // Simulate AI response after a short delay
            setTimeout(() => {
                const aiMsg = document.createElement('div');
                aiMsg.className = 'message ai-message';
                
                // Simple keyword matching for demo purposes
                const lowerText = text.toLowerCase();
                if(lowerText.includes('price') || lowerText.includes('cost')) {
                    aiMsg.textContent = "Our bicycles range from ₹75,000 for our entry city cruisers up to ₹3,50,000 for our premium road and mountain cycles.";
                } else if(lowerText.includes('warranty')) {
                    aiMsg.textContent = "We offer a lifetime warranty on all cycle frames, and a 2-year warranty on components.";
                } else if(lowerText.includes('shipping') || lowerText.includes('delivery')) {
                    aiMsg.textContent = "We offer free shipping on all orders! Deliveries typically take 3-5 business days.";
                } else if(lowerText.includes('mountain') || lowerText.includes('road') || lowerText.includes('hybrid')) {
                    aiMsg.textContent = "Excellent choice! You can find our full range of professional cycles in the Shop section.";
                } else {
                    aiMsg.textContent = "Thanks for your question! As an AI assistant, I'm still learning. Please check our FAQ section or contact our human support team for more complex queries.";
                }
                
                chatbotMessages.appendChild(aiMsg);
                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
            }, 1000);
        };

        chatbotSend.addEventListener('click', sendMessage);
        
        chatbotInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});
