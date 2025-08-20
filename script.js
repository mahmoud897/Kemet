document.addEventListener('DOMContentLoaded', function () {
    // --- STATE & CONSTANTS ---
    let loyaltyPoints = 4;
    const MAX_LOYALTY_POINTS = 10;
    const chatbotResponses = {
        "tutankhamun": "Tutankhamun was an Egyptian pharaoh who ruled around 1332–1323 BC. His nearly intact tomb, discovered in 1922, is one of the most significant archaeological finds in history!",
        "quiz": "Great! First question: What is the name of the mythical creature with the head of a human and the body of a lion? (Hint: It guards the pyramids)",
        "sphinx": "Correct! The Sphinx is the one. You're a natural Egyptologist!",
        "default": "That's a great question! While I'm still learning, I can tell you that the Nile River was the lifeblood of ancient Egyptian civilization."
    };

    // --- DOM ELEMENT SELECTORS ---
    const navItems = document.querySelectorAll('.nav-item');
    const screens = document.querySelectorAll('.screen');
    const controlPanelBtn = document.getElementById('control-panel-btn');
    const controlPanel = document.getElementById('control-panel-dropdown');
    
    // Loyalty
    const loyaltyProgress = document.getElementById('loyalty-progress');
    const loyaltyPointsText = document.getElementById('loyalty-points-text');

    // Chatbot
    const chatWindow = document.querySelector('.chat-window');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const suggestionBtns = document.querySelectorAll('.suggestion-btn');

    // --- CORE FUNCTIONS ---

    // Update Loyalty Display in Control Panel
    function updateLoyaltyDisplay() {
        if (loyaltyPoints > MAX_LOYALTY_POINTS) loyaltyPoints = MAX_LOYALTY_POINTS;
        const percentage = (loyaltyPoints / MAX_LOYALTY_POINTS) * 100;
        loyaltyProgress.style.width = `${percentage}%`;
        loyaltyPointsText.textContent = `${loyaltyPoints} / ${MAX_LOYALTY_POINTS}`;
    }

    // Function to add points and give feedback
    function addLoyaltyPoints(points) {
        loyaltyPoints += points;
        updateLoyaltyDisplay();
        alert(`+${points} Loyalty Points Added! You're doing great!`);
    }

    // Chatbot Functions
    function addUserMessage(message) {
        const messageEl = document.createElement('div');
        messageEl.className = 'chat-message user';
        messageEl.innerHTML = `<p>${message}</p>`;
        chatWindow.appendChild(messageEl);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    function addBotMessage(message) {
        const messageEl = document.createElement('div');
        messageEl.className = 'chat-message bot';
        messageEl.innerHTML = `<p>${message}</p>`;
        chatWindow.appendChild(messageEl);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    function handleChat(userInput) {
        addUserMessage(userInput);
        chatInput.value = '';
        setTimeout(() => {
            let response = chatbotResponses.default;
            const lowerInput = userInput.toLowerCase();
            if (lowerInput.includes('tutankhamun')) response = chatbotResponses.tutankhamun;
            if (lowerInput.includes('quiz')) response = chatbotResponses.quiz;
            if (lowerInput.includes('sphinx')) response = chatbotResponses.sphinx;
            addBotMessage(response);
        }, 1000); // Simulate bot thinking
    }

    // --- EVENT LISTENERS ---

    // Initial Setup
    updateLoyaltyDisplay();

    // 1. Bottom Navigation
    navItems.forEach(item => {
        item.addEventListener('click', function () {
            navItems.forEach(nav => nav.classList.remove('active'));
            screens.forEach(screen => screen.classList.remove('active'));
            this.classList.add('active');
            document.getElementById(this.dataset.screen).classList.add('active');
        });
    });

    // 2. Control Panel Toggle
    controlPanelBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        controlPanel.classList.toggle('hidden');
    });
    document.addEventListener('click', (e) => {
        if (!controlPanel.contains(e.target) && !controlPanelBtn.contains(e.target)) {
            controlPanel.classList.add('hidden');
        }
    });

    // 3. Chatbot Interaction
    chatSendBtn.addEventListener('click', () => {
        if (chatInput.value.trim() !== '') handleChat(chatInput.value);
    });
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && chatInput.value.trim() !== '') handleChat(chatInput.value);
    });
    suggestionBtns.forEach(btn => btn.addEventListener('click', () => handleChat(btn.textContent)));

    // 4. Loyalty Point Triggers
    document.querySelectorAll('.nearby-card, .experience-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.tagName !== 'BUTTON') { // Prevent double-firing on experience cards
                const points = parseInt(this.dataset.points, 10) || 0;
                if (points > 0 && !this.classList.contains('visited')) {
                    addLoyaltyPoints(points);
                    this.classList.add('visited'); // Prevent re-adding points
                    this.style.opacity = '0.7';
                }
            }
        });
    });

    document.querySelectorAll('.book-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Booking confirmed! Your free handmade medal will be waiting for you. Thank you!');
            const card = this.closest('.experience-card');
            const points = parseInt(card.dataset.points, 10) || 0;
            if (points > 0 && !card.classList.contains('visited')) {
                 addLoyaltyPoints(points);
                 card.classList.add('visited');
                 card.style.opacity = '0.7';
            }
        });
    });

    // 5. Product Story Modal
    const videoModal = document.getElementById('videoStoryModal');
    const videoPlayer = document.getElementById('productStoryVideo');
    document.querySelectorAll('.product-card, .video-card').forEach(card => {
        card.addEventListener('click', function() {
            const videoSrc = this.dataset.video;
            if (videoSrc) {
                videoPlayer.src = videoSrc;
                videoModal.classList.add('active');
            } else {
                // If it's a product card, simulate purchase
                alert('Item added to cart! Enjoy your free handmade medal with your order.');
                addLoyaltyPoints(1); // Add 1 point for a purchase
            }
        });
    });
    videoModal.querySelector('.close-modal').addEventListener('click', () => {
        videoModal.classList.remove('active');
        videoPlayer.pause();
        videoPlayer.src = "";
    });

});
    // 6. Floating Chatbot
    const floatingChatbot = document.getElementById('floating-chatbot');
    const chatbotModal = document.getElementById('chatbot-modal');
    const closeChatbot = document.getElementById('close-chatbot');

    floatingChatbot.addEventListener('click', () => {
        chatbotModal.classList.remove('hidden');
    });

    closeChatbot.addEventListener('click', () => {
        chatbotModal.classList.add('hidden');
    });

    // Close chatbot modal when clicking outside
    document.addEventListener('click', (e) => {
        if (!chatbotModal.contains(e.target) && !floatingChatbot.contains(e.target)) {
            chatbotModal.classList.add('hidden');
        }
    });

    // Prevent modal from closing when clicking inside
    chatbotModal.addEventListener('click', (e) => {
        e.stopPropagation();
    });


    // 7. Enhanced Map Functionality
    const mapToggles = document.querySelectorAll('.map-toggle');
    const mapMarkers = document.querySelectorAll('.map-marker');
    const mapTooltip = document.getElementById('map-tooltip');
    const tooltipName = document.getElementById('tooltip-name');
    const tooltipDescription = document.getElementById('tooltip-description');
    const tooltipRating = document.getElementById('tooltip-rating');
    const ratingStars = document.querySelector('.rating-stars');

    // Map category filtering
    mapToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            mapToggles.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.dataset.category;
            
            mapMarkers.forEach(marker => {
                if (category === 'all' || marker.dataset.category === category) {
                    marker.classList.remove('hidden');
                } else {
                    marker.classList.add('hidden');
                }
            });
        });
    });

    // Map marker tooltips
    function generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '★';
        }
        if (hasHalfStar) {
            stars += '☆';
        }
        
        return stars;
    }

    mapMarkers.forEach(marker => {
        marker.addEventListener('mouseenter', function(e) {
            const name = this.dataset.name;
            const description = this.dataset.description;
            const rating = parseFloat(this.dataset.rating);
            
            if (name && description) {
                tooltipName.textContent = name;
                tooltipDescription.textContent = description;
                tooltipRating.textContent = rating.toFixed(1);
                ratingStars.textContent = generateStars(rating);
                
                mapTooltip.classList.remove('hidden');
                
                // Position tooltip
                const rect = this.getBoundingClientRect();
                const containerRect = this.closest('.map-container').getBoundingClientRect();
                
                mapTooltip.style.left = (rect.left - containerRect.left + rect.width / 2) + 'px';
                mapTooltip.style.top = (rect.top - containerRect.top - mapTooltip.offsetHeight - 10) + 'px';
            }
        });
        
        marker.addEventListener('mouseleave', function() {
            mapTooltip.classList.add('hidden');
        });
        
        marker.addEventListener('click', function() {
            const name = this.dataset.name;
            if (name) {
                addLoyaltyPoints(1);
                alert(`You've discovered ${name}! +1 Loyalty Point added.`);
            }
        });
    });


    // 8. Enhanced Product Detail Modal
    const productModal = document.getElementById('product-detail-modal');
    const closeProductModal = document.getElementById('close-product-modal');
    const modalProductImage = document.getElementById('modal-product-image');
    const modalProductName = document.getElementById('modal-product-name');
    const modalProductStory = document.getElementById('modal-product-story');
    const modalProductDescription = document.getElementById('modal-product-description');
    const modalProductPrice = document.getElementById('modal-product-price');

    // Enhanced product card click handler
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const videoSrc = this.dataset.video;
            const name = this.dataset.name;
            const description = this.dataset.description;
            const price = this.dataset.price;
            const story = this.dataset.story;
            
            if (videoSrc) {
                // Show video modal for items with videos
                videoPlayer.src = videoSrc;
                videoModal.classList.add('active');
            } else if (name && description) {
                // Show product detail modal
                const imageStyle = this.querySelector('.product-image').style.backgroundImage;
                modalProductImage.style.backgroundImage = imageStyle;
                modalProductName.textContent = name;
                modalProductDescription.textContent = description;
                modalProductPrice.textContent = price;
                modalProductStory.textContent = story || 'Discover the rich history behind this authentic Egyptian artifact.';
                
                productModal.classList.remove('hidden');
            } else {
                // Fallback for simple purchase
                alert('Item added to cart! Enjoy your free handmade medal with your order.');
                addLoyaltyPoints(1);
            }
        });
    });

    // Close product modal
    closeProductModal.addEventListener('click', () => {
        productModal.classList.add('hidden');
    });

    // Purchase button functionality
    document.querySelector('.purchase-btn').addEventListener('click', function() {
        alert('Item added to cart! Enjoy your free handmade medal with your order.');
        addLoyaltyPoints(1);
        productModal.classList.add('hidden');
    });

    // Close modal when clicking outside
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.classList.add('hidden');
        }
    });


    // 9. Eye of Horus Scanner Functionality
    const activateEyeBtn = document.querySelector('.activate-eye-btn');
    const horusStoryDisplay = document.getElementById('horus-story-display');
    const artifactName = document.getElementById('artifact-name');
    const artifactStory = document.getElementById('artifact-story');
    const scanAgainBtn = document.getElementById('scan-again-btn');
    const learnMoreBtn = document.getElementById('learn-more-btn');

    // Egyptian artifacts and their stories
    const egyptianArtifacts = [
        {
            name: "Golden Scarab Amulet",
            story: "Behold, the sacred scarab of Khepri, the dawn god who pushes the sun across the sky. This golden beetle was found in the tomb of a high priest, worn to ensure rebirth in the afterlife. The ancient Egyptians believed the scarab's daily journey mirrored the sun's path, symbolizing eternal renewal and the triumph of life over death."
        },
        {
            name: "Canopic Jar of Imsety",
            story: "The Eye of Horus reveals the jar of Imsety, guardian of the liver. This sacred vessel once held the preserved organs of a pharaoh's beloved queen. Imsety, with his human head, protected the liver - the seat of emotion and love. The hieroglyphs speak of eternal devotion that transcends death itself."
        },
        {
            name: "Ankh of Eternal Life",
            story: "The key of life appears before you, blessed by the gods themselves. This ankh belonged to a temple priestess who served Isis for forty years. Legend tells that she could heal the sick by touching them with this sacred symbol. The Eye sees the divine energy still flowing through its golden form."
        },
        {
            name: "Papyrus of the Dead",
            story: "Ancient wisdom unfolds before the Eye of Horus. This papyrus contains spells from the Book of the Dead, written for a young scribe named Amenhotep. The sacred texts guided souls through the perilous journey of the afterlife, past demons and trials, to reach the eternal fields of peace."
        },
        {
            name: "Sphinx Guardian Statue",
            story: "The riddle-keeper awakens! This miniature sphinx once guarded the entrance to a noble's tomb in the Valley of the Kings. Carved from sacred alabaster, it bears the face of the tomb's owner and the body of a lion, symbolizing the perfect union of human wisdom and divine strength."
        },
        {
            name: "Cartouche of Ramesses",
            story: "The royal name shines forth! This cartouche bears the hieroglyphic name of Ramesses the Great, carved in precious gold. The oval shape represents the eternal protection of the sun god Ra, ensuring the pharaoh's name would live forever. The Eye sees the power of kingship flowing through these sacred symbols."
        },
        {
            name: "Amulet of Thoth",
            story: "Wisdom incarnate appears before you. This ibis-headed amulet represents Thoth, god of wisdom and writing. Found in a scribe's burial chamber, it was believed to grant perfect memory and the ability to read any text. The Eye of Horus recognizes a kindred spirit - another guardian of ancient knowledge."
        }
    ];

    // Activate Eye of Horus scanning
    activateEyeBtn.addEventListener('click', function() {
        // Simulate scanning process
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> The Eye Awakens...';
        this.disabled = true;
        
        setTimeout(() => {
            // Select random artifact
            const randomArtifact = egyptianArtifacts[Math.floor(Math.random() * egyptianArtifacts.length)];
            
            // Display story
            artifactName.textContent = randomArtifact.name;
            artifactStory.textContent = randomArtifact.story;
            horusStoryDisplay.classList.remove('hidden');
            
            // Reset button
            this.innerHTML = '<i class="fas fa-eye"></i> Awaken the Eye of Horus';
            this.disabled = false;
            
            // Add loyalty points for using the Eye
            addLoyaltyPoints(2);
            
        }, 2500);
    });

    // Scan again functionality
    scanAgainBtn.addEventListener('click', function() {
        horusStoryDisplay.classList.add('hidden');
        setTimeout(() => {
            activateEyeBtn.click();
        }, 500);
    });

    // Learn more functionality
    learnMoreBtn.addEventListener('click', function() {
        const currentArtifact = artifactName.textContent;
        alert(`You've unlocked deeper knowledge about ${currentArtifact}! This information has been added to your cultural guide. +1 Loyalty Point!`);
        addLoyaltyPoints(1);
    });


    // 10. Experience Category Filtering
    const categoryBtns = document.querySelectorAll('.category-btn');
    const experienceCards = document.querySelectorAll('.experience-card');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const selectedCategory = this.dataset.category;
            
            // Filter experience cards
            experienceCards.forEach(card => {
                const cardCategory = card.dataset.category;
                
                if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Enhanced experience card booking
    document.querySelectorAll('.experience-card .book-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card click
            
            const card = this.closest('.experience-card');
            const experienceName = card.querySelector('h4').textContent;
            const points = parseInt(card.dataset.points, 10) || 0;
            
            alert(`${experienceName} booking confirmed! Your free handmade medal will be waiting for you. Thank you!`);
            
            if (points > 0 && !card.classList.contains('visited')) {
                addLoyaltyPoints(points);
                card.classList.add('visited');
                card.style.opacity = '0.8';
            }
        });
    });

