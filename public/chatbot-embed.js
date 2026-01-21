/**
 * Chatbot Widget Embed Script
 * Add this script to your website to integrate the chatbot
 */

(function() {
    'use strict';
    
    console.log('🤖 Chatbot script loaded!');
    
    // Create and inject CSS
    const style = document.createElement('style');
    style.textContent = `
        /* Chatbot Widget Styles */
        #chatbot-widget {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 9999;
        }

        #chatbot-button {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border: none;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.3s, box-shadow 0.3s;
            position: relative;
        }

        #chatbot-button:hover {
            transform: scale(1.1);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
        }

        #chatbot-button svg {
            width: 30px;
            height: 30px;
            fill: white;
        }

        #chatbot-badge {
            position: absolute;
            top: -5px;
            right: -5px;
            background: #ff4757;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: bold;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }

        #chatbot-window {
            display: none;
            position: fixed;
            bottom: 90px;
            right: 20px;
            width: 380px;
            height: 600px;
            background: white;
            border-radius: 16px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            flex-direction: column;
            overflow: hidden;
            animation: slideUp 0.3s ease-out;
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        #chatbot-window.open {
            display: flex;
        }

        #chatbot-header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        #chatbot-header h3 {
            margin: 0;
            font-size: 18px;
        }

        #chatbot-header p {
            margin: 5px 0 0 0;
            font-size: 12px;
            opacity: 0.9;
        }

        #chatbot-close {
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background 0.2s;
        }

        #chatbot-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        #chatbot-messages {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
            background: #f8f9fa;
        }

        .chatbot-message {
            margin-bottom: 16px;
            display: flex;
            animation: fadeIn 0.3s ease-in;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .chatbot-message.user {
            justify-content: flex-end;
        }

        .chatbot-message-content {
            max-width: 80%;
            padding: 12px 16px;
            border-radius: 12px;
            word-wrap: break-word;
            white-space: pre-line;
        }

        .chatbot-message.bot .chatbot-message-content {
            background: white;
            color: #333;
            border: 1px solid #e0e0e0;
        }

        .chatbot-message.user .chatbot-message-content {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        .chatbot-welcome {
            text-align: center;
            color: #666;
            padding: 40px 20px;
        }

        .chatbot-welcome h4 {
            margin: 0 0 10px 0;
            color: #333;
        }

        #chatbot-input-area {
            padding: 20px;
            background: white;
            border-top: 1px solid #e0e0e0;
        }

        #chatbot-form {
            display: flex;
            gap: 10px;
        }

        #chatbot-input {
            flex: 1;
            padding: 12px 16px;
            border: 2px solid #e0e0e0;
            border-radius: 24px;
            font-size: 14px;
            outline: none;
            transition: border-color 0.3s;
        }

        #chatbot-input:focus {
            border-color: #667eea;
        }

        #chatbot-send {
            padding: 12px 24px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 24px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            transition: transform 0.2s;
        }

        #chatbot-send:hover {
            transform: scale(1.05);
        }

        #chatbot-send:active {
            transform: scale(0.95);
        }

        .chatbot-typing {
            display: none;
            padding: 12px 16px;
            background: white;
            border: 1px solid #e0e0e0;
            border-radius: 12px;
            width: fit-content;
        }

        .chatbot-typing.active {
            display: block;
        }

        .chatbot-typing span {
            display: inline-block;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #667eea;
            margin: 0 2px;
            animation: typing 1.4s infinite;
        }

        .chatbot-typing span:nth-child(2) {
            animation-delay: 0.2s;
        }

        .chatbot-typing span:nth-child(3) {
            animation-delay: 0.4s;
        }

        @keyframes typing {
            0%, 60%, 100% { transform: translateY(0); }
            30% { transform: translateY(-10px); }
        }

        @media (max-width: 480px) {
            #chatbot-window {
                width: calc(100vw - 40px);
                height: calc(100vh - 120px);
                bottom: 90px;
                right: 20px;
            }
        }

        #chatbot-messages::-webkit-scrollbar {
            width: 6px;
        }

        #chatbot-messages::-webkit-scrollbar-track {
            background: #f1f1f1;
        }

        #chatbot-messages::-webkit-scrollbar-thumb {
            background: #667eea;
            border-radius: 3px;
        }

        #chatbot-messages::-webkit-scrollbar-thumb:hover {
            background: #764ba2;
        }
    `;
    document.head.appendChild(style);
    
    // Create widget HTML
    const widgetHTML = `
        <div id="chatbot-widget">
            <button id="chatbot-button" aria-label="Open chat">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
                    <path d="M7 9h10v2H7zm0-3h10v2H7zm0 6h7v2H7z"/>
                </svg>
                <span id="chatbot-badge">1</span>
            </button>

            <div id="chatbot-window">
                <div id="chatbot-header">
                    <div>
                        <h3>Customer Support</h3>
                        <p>Modern Static Site</p>
                    </div>
                    <button id="chatbot-close" aria-label="Close chat">&times;</button>
                </div>

                <div id="chatbot-messages">
                    <div class="chatbot-welcome">
                        <h4>👋 Welcome!</h4>
                        <p>Ask me anything about our services and offerings.</p>
                    </div>
                </div>

                <div id="chatbot-input-area">
                    <form id="chatbot-form">
                        <input 
                            type="text" 
                            id="chatbot-input" 
                            placeholder="Type your question..."
                            autocomplete="off"
                            required
                        >
                        <button type="submit" id="chatbot-send">Send</button>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    // Insert widget into page
    function insertWidget() {
        console.log('🤖 Inserting chatbot widget...');
        document.body.insertAdjacentHTML('beforeend', widgetHTML);
        initChatbot();
    }
    
    // Check if DOM is already loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', insertWidget);
    } else {
        // DOM is already loaded, insert immediately
        insertWidget();
    }
    
    // Initialize chatbot functionality
    function initChatbot() {
        // Knowledge base
        const knowledgeBase = {
            companyName: "Modern Static Site",
            tagline: "Modern Digital Experiences",
            description: "We create beautifully designed and thoughtfully engineered digital products that inspire and delight. Every pixel is intentional.",
            services: {
                design: "Thoughtfully crafted interfaces that are both beautiful and functional. We focus on user experience and visual excellence.",
                development: "Clean, scalable code built with modern technologies. Performance and maintainability are our priorities.",
                strategy: "Understanding your goals and crafting solutions that drive real results. Every project is unique."
            },
            callToAction: "Ready to start your project? Let's collaborate and bring your vision to life. We're excited to work with you.",
            unavailableResponse: "This information is not available on the website."
        };

        // Smart response generation (same as before)
        function generateSmartResponse(q) {
            if ((q.includes("help") || q.includes("assist")) &&
                (q.includes("create") || q.includes("creating") || q.includes("build") || q.includes("building") || q.includes("make") || q.includes("making") || q.includes("develop")) &&
                (q.includes("digital product") || q.includes("product") || q.includes("website") || q.includes("app") || q.includes("application") || q.includes("software"))) {
                return `We can help you create digital products through our three core services:\n\n1. Design: ${knowledgeBase.services.design}\n\n2. Development: ${knowledgeBase.services.development}\n\n3. Strategy: ${knowledgeBase.services.strategy}\n\n${knowledgeBase.callToAction}`;
            }
            
            if ((q.includes("process") || q.includes("steps") || q.includes("workflow") || q.includes("approach") || q.includes("method")) &&
                (q.includes("build") || q.includes("create") || q.includes("develop") || q.includes("make") || q.includes("work"))) {
                return `Our process combines three key areas:\n\n• Strategy: ${knowledgeBase.services.strategy}\n• Design: ${knowledgeBase.services.design}\n• Development: ${knowledgeBase.services.development}\n\n${knowledgeBase.callToAction}`;
            }
            
            if ((q.includes("help") || q.includes("assist")) &&
                (q.includes("improve") || q.includes("enhance") || q.includes("better") || q.includes("optimize") || q.includes("upgrade"))) {
                if (q.includes("ux") || q.includes("user experience") || q.includes("ui") || q.includes("interface") || q.includes("design")) {
                    return `Yes! We specialize in improving user experiences. ${knowledgeBase.services.design} We create beautifully designed and thoughtfully engineered digital products. ${knowledgeBase.callToAction}`;
                } else if (q.includes("app") || q.includes("application") || q.includes("website") || q.includes("software") || q.includes("code")) {
                    return `Absolutely! We can help improve your digital products through:\n\n• Design improvements: ${knowledgeBase.services.design}\n• Development enhancements: ${knowledgeBase.services.development}\n\n${knowledgeBase.callToAction}`;
                }
            }
            
            if ((q.includes("i want") || q.includes("i need") || q.includes("i'd like") || q.includes("looking to")) &&
                (q.includes("create") || q.includes("build") || q.includes("make") || q.includes("develop")) &&
                (q.includes("website") || q.includes("app") || q.includes("application") || q.includes("product") || q.includes("software"))) {
                return `Great! ${knowledgeBase.description} We can help you through:\n\n• Design: ${knowledgeBase.services.design}\n• Development: ${knowledgeBase.services.development}\n• Strategy: ${knowledgeBase.services.strategy}\n\n${knowledgeBase.callToAction}`;
            }
            
            if (q.includes("need help") || q.includes("need assistance") || q.includes("looking for help") ||
                ((q.includes("need") || q.includes("want")) && q.includes("help"))) {
                return `We'd love to help! ${knowledgeBase.description} We offer design, development, and strategy services to bring your vision to life. ${knowledgeBase.callToAction}`;
            }
            
            if (q.includes("what makes") || q.includes("why choose") || q.includes("different") || q.includes("special") || q.includes("unique") || q.includes("stand out")) {
                if (q.includes("design")) {
                    return `Our design approach: ${knowledgeBase.services.design} ${knowledgeBase.description}`;
                } else if (q.includes("develop") || q.includes("code") || q.includes("engineering")) {
                    return `Our development philosophy: ${knowledgeBase.services.development} We create thoughtfully engineered digital products where every pixel is intentional.`;
                } else {
                    return `${knowledgeBase.description} We combine design excellence, clean development, and strategic thinking to create digital products that inspire and delight.`;
                }
            }
            
            if ((q.includes("ensure") || q.includes("guarantee") || q.includes("maintain")) &&
                (q.includes("quality") || q.includes("performance") || q.includes("maintainability") || q.includes("reliability"))) {
                return `Quality is at our core. ${knowledgeBase.services.development} ${knowledgeBase.services.design} Every pixel is intentional, and every line of code is crafted with care.`;
            }
            
            if ((q.includes("can you") || q.includes("do you") || q.includes("are you able")) &&
                (q.includes("digital product") || q.includes("website") || q.includes("app") || q.includes("software") || q.includes("interface"))) {
                return `Yes! ${knowledgeBase.description} We offer comprehensive services:\n\n• Design: ${knowledgeBase.services.design}\n• Development: ${knowledgeBase.services.development}\n• Strategy: ${knowledgeBase.services.strategy}\n\n${knowledgeBase.callToAction}`;
            }
            
            return null;
        }

        function answerQuestion(question) {
            const q = question.toLowerCase();
            
            const greetings = ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "greetings"];
            const howAreYou = ["how are you", "how's it going", "how are things", "what's up", "wassup"];
            
            if (greetings.some(g => q.includes(g)) && q.split(' ').length <= 3) {
                return "Hello! I'm here to help you learn about Modern Static Site's services. What would you like to know?";
            }
            
            if (howAreYou.some(phrase => q.includes(phrase))) {
                return "I'm doing great, thank you! I'm here to answer your questions about Modern Static Site. How can I help you today?";
            }
            
            if (q.includes("thank") || q.includes("appreciate")) {
                return "You're welcome! Feel free to ask if you have any other questions about our services.";
            }
            
            if (q.includes("price") || q.includes("cost") || q.includes("pricing") || q.includes("how much") || q.includes("fee")) {
                return knowledgeBase.unavailableResponse;
            }
            
            if ((q.includes("how long") || q.includes("timeline") || q.includes("duration")) && !q.includes("help")) {
                return knowledgeBase.unavailableResponse;
            }
            
            if ((q.includes("services") || q.includes("what do you do") || q.includes("what can you do") || q.includes("offer") || q.includes("provide")) && !q.includes("about") && !q.includes("help")) {
                return `We offer three main services:\n\n1. Design: ${knowledgeBase.services.design}\n\n2. Development: ${knowledgeBase.services.development}\n\n3. Strategy: ${knowledgeBase.services.strategy}`;
            }
            
            const smartResponse = generateSmartResponse(q);
            if (smartResponse) {
                return smartResponse;
            }
            
            if (q.includes("design") || q.includes("interface")) {
                return `Design: ${knowledgeBase.services.design}`;
            }
            
            if (q.includes("develop") || q.includes("code") || q.includes("programming") || q.includes("technical")) {
                return `Development: ${knowledgeBase.services.development}`;
            }
            
            if (q.includes("strategy")) {
                return `Strategy: ${knowledgeBase.services.strategy}`;
            }
            
            if (q.includes("who are you") || q.includes("what is") || q.includes("about") || q.includes("company")) {
                return `${knowledgeBase.companyName} - ${knowledgeBase.tagline}. ${knowledgeBase.description}`;
            }
            
            if (q.includes("contact") || q.includes("reach") || q.includes("start") || q.includes("begin") || q.includes("project") || q.includes("work with")) {
                return `${knowledgeBase.callToAction} You can Contact Us to get started.`;
            }
            
            if (q.includes("where") || q.includes("location") || q.includes("address") || q.includes("office")) {
                return knowledgeBase.unavailableResponse;
            }
            
            return knowledgeBase.unavailableResponse;
        }

        // DOM Elements
        const chatbotButton = document.getElementById('chatbot-button');
        const chatbotWindow = document.getElementById('chatbot-window');
        const chatbotClose = document.getElementById('chatbot-close');
        const chatbotMessages = document.getElementById('chatbot-messages');
        const chatbotForm = document.getElementById('chatbot-form');
        const chatbotInput = document.getElementById('chatbot-input');
        const chatbotBadge = document.getElementById('chatbot-badge');

        chatbotButton.addEventListener('click', () => {
            chatbotWindow.classList.toggle('open');
            chatbotBadge.style.display = 'none';
            if (chatbotWindow.classList.contains('open')) {
                chatbotInput.focus();
            }
        });

        chatbotClose.addEventListener('click', () => {
            chatbotWindow.classList.remove('open');
        });

        function addMessage(content, isUser) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `chatbot-message ${isUser ? 'user' : 'bot'}`;
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'chatbot-message-content';
            contentDiv.textContent = content;
            
            messageDiv.appendChild(contentDiv);
            chatbotMessages.appendChild(messageDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function showTyping() {
            const typingDiv = document.createElement('div');
            typingDiv.className = 'chatbot-message bot';
            typingDiv.innerHTML = '<div class="chatbot-typing active"><span></span><span></span><span></span></div>';
            typingDiv.id = 'typing-indicator';
            chatbotMessages.appendChild(typingDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function hideTyping() {
            const typingIndicator = document.getElementById('typing-indicator');
            if (typingIndicator) {
                typingIndicator.remove();
            }
        }

        chatbotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const question = chatbotInput.value.trim();
            if (!question) return;
            
            addMessage(question, true);
            chatbotInput.value = '';
            showTyping();
            
            setTimeout(() => {
                hideTyping();
                const response = answerQuestion(question);
                addMessage(response, false);
            }, 800);
        });

        setTimeout(() => {
            chatbotBadge.style.display = 'flex';
        }, 2000);
    }
})();
