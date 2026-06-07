/* Our Story Web Application - Frontend Javascript Logic for Manvi (Static Version) */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Default Configurations ---
    const DEFAULT_CONFIG = {
        anniversary_date: "2026-06-04",
        girlfriend_name: "Manvi",
        welcome_message: "This is the story of how my best friend became my favorite person.",
        secret_password: "love",
        secret_message: "Will you stay with me forever? ❤️",
        timeline: [
            {
                date: "April 2025",
                title: "We Met",
                description: "Our paths crossed for the first time. We didn't know it then, but this was the start of everything."
            },
            {
                date: "April 2025 - June 2026",
                title: "One Year of Friendship",
                description: "From late-night calls to inside jokes, you became my absolute best friend and the first person I wanted to share everything with."
            },
            {
                date: "June 4, 2026",
                title: "Lovers",
                description: "3 days ago, we finally took the leap. My best friend officially became my favorite person, and my heart has never been happier."
            }
        ]
    };
    
    // Load config from LocalStorage or fall back to defaults
    let config = {};
    function loadConfig() {
        const saved = localStorage.getItem('our_story_config');
        if (saved) {
            try {
                config = JSON.parse(saved);
            } catch(e) {
                config = { ...DEFAULT_CONFIG };
            }
        } else {
            config = { ...DEFAULT_CONFIG };
            localStorage.setItem('our_story_config', JSON.stringify(config));
        }
        return config;
    }
    
    loadConfig();

    let anniversaryDate = new Date(config.anniversary_date + "T00:00:00");
    let girlfriendName = config.girlfriend_name;
    let welcomeMsg = config.welcome_message;
    let loveLetterText = `Dear ${girlfriendName},\n\nI still remember April 2025. We didn't mark the exact day, but looking back, it was the day the universe gave me my greatest gift. For about a year, you were my absolute best friend, my confidante, and my favorite part of every single day.\n\nAnd then, 3 days ago on June 4th, we took the leap. Transitioning from best friends to lovers has been the most natural, beautiful, and happy chapter of my life.\n\nNo matter what title we had—friends, best friends, or lovers—you have always been, and will always be, my favorite person in the entire world.\n\nLove always,\nYour Boyfriend ❤️`;
    
    // Memory Wall Quotes (Best Friends to Lovers)
    const romanticQuotes = [
        "I never planned on falling in love with my best friend, but it was the best thing I ever did.",
        "You have been my favorite person in every version of us.",
        "From midnight chats as best friends to holding hands as lovers, it has always been you.",
        "I fell in love with your laugh, your mind, and the beautiful way you see the world.",
        "No matter what title we had, you've always held my heart in your hands.",
        "Transitioning from best friends to lovers just means I get to love my favorite person even more."
    ];
    
    // Select elements
    const bgAudio = document.getElementById('bg-audio');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const vinylContainer = document.querySelector('.vinyl-container');
    const trackStatus = document.querySelector('.track-status');
    const settingsToggle = document.getElementById('settings-toggle');
    const settingsDrawer = document.getElementById('settings-drawer');
    const closeSettings = document.getElementById('close-settings');
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    
    // Inputs inside drawer
    const inputDate = document.getElementById('input-date');
    const inputName = document.getElementById('input-name');
    const inputWelcome = document.getElementById('input-welcome');
    const inputPassword = document.getElementById('input-password');
    
    // Envelope & Letter
    const envelope = document.getElementById('envelope');
    const envelopeWrapper = document.querySelector('.envelope-wrapper');
    const openEnvelopeBtn = document.getElementById('open-envelope-btn');
    const letterBody = document.getElementById('letter-body');
    
    // Interactive Love Calculator
    const loveMeterBtn = document.getElementById('love-meter-btn');
    const meterResults = document.getElementById('meter-results');
    const meterCounterNum = document.getElementById('meter-counter-num');
    const meterFinalMsg = document.getElementById('meter-final-msg');
    
    // Lightbox Modal
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeLightboxBtn = document.getElementById('close-lightbox-btn');
    
    // Lockbox & Proposal elements
    const secretPassInput = document.getElementById('secret-pass-input');
    const unlockBtn = document.getElementById('unlock-btn');
    const lockboxError = document.getElementById('lockbox-error');
    const proposalContainer = document.getElementById('proposal-container');
    const lockIconSymbol = document.getElementById('lock-icon-symbol');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const proposalHeading = document.getElementById('proposal-heading');
    const proposalButtons = document.querySelector('.proposal-buttons');
    const proposalSuccessMsg = document.getElementById('proposal-success-msg');

    // Populate UI elements from Config
    function applyConfigToDOM() {
        document.getElementById('display-name').textContent = girlfriendName;
        document.getElementById('letter-name').textContent = girlfriendName;
        document.getElementById('footer-name').textContent = girlfriendName;
        
        // Populate inputs in drawer
        inputDate.value = config.anniversary_date;
        inputName.value = config.girlfriend_name;
        inputWelcome.value = config.welcome_message;
        inputPassword.value = config.secret_password || "love";
        
        // Render timeline
        renderTimeline(config.timeline);
        
        // Start typewriterwelcomeMsg
        typeWelcomeText(welcomeMsg);
    }
    
    // Render timeline HTML
    function renderTimeline(timeline) {
        const container = document.getElementById('timeline-container');
        container.innerHTML = '';
        timeline.forEach(milestone => {
            container.innerHTML += `
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-date">${milestone.date}</div>
                    <div class="timeline-content glass-card">
                        <h3>${milestone.title}</h3>
                        <p>${milestone.description}</p>
                    </div>
                </div>
            `;
        });
        
        // Observe elements
        const items = document.querySelectorAll('.timeline-item');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        items.forEach(it => observer.observe(it));
    }

    // Subtitle Typewriter Intro
    let typewriterStarted = false;
    function typeWelcomeText(text) {
        if (typewriterStarted) return;
        typewriterStarted = true;
        
        const welcomeEl = document.getElementById('display-welcome');
        welcomeEl.textContent = '';
        let idx = 0;
        
        function type() {
            if (idx < text.length) {
                welcomeEl.textContent += text.charAt(idx);
                idx++;
                setTimeout(type, 45);
            }
        }
        type();
    }

    // Sparkles generator in Hero and Final sections
    function createSparkles(selector) {
        const containers = document.querySelectorAll(selector);
        containers.forEach(container => {
            if (!container) return;
            container.innerHTML = '';
            for (let i = 0; i < 8; i++) {
                const sparkle = document.createElement('div');
                sparkle.classList.add('sparkle');
                sparkle.style.top = `${Math.random() * 100}%`;
                sparkle.style.left = `${Math.random() * 100}%`;
                sparkle.style.animationDelay = `${Math.random() * 1.5}s`;
                container.appendChild(sparkle);
                
                sparkle.addEventListener('animationiteration', () => {
                    sparkle.style.top = `${Math.random() * 100}%`;
                    sparkle.style.left = `${Math.random() * 100}%`;
                });
            }
        });
    }
    createSparkles('.sparkles-container');
    createSparkles('.sparkles-container-final');

    // --- Background Music System (Looping Segment 0:44 - 1:09) ---
    let isPlaying = false;
    const START_TIME = 44.0;
    const END_TIME = 69.0;
    
    bgAudio.addEventListener('timeupdate', () => {
        if (bgAudio.duration && bgAudio.duration >= END_TIME) {
            if (bgAudio.currentTime < START_TIME || bgAudio.currentTime >= END_TIME) {
                bgAudio.currentTime = START_TIME;
            }
        }
    });
    
    function toggleAudio() {
        if (isPlaying) {
            bgAudio.pause();
            playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            vinylContainer.classList.remove('playing');
            trackStatus.textContent = "Paused";
            isPlaying = false;
        } else {
            if (bgAudio.duration && bgAudio.duration >= END_TIME) {
                if (bgAudio.currentTime < START_TIME || bgAudio.currentTime >= END_TIME) {
                    bgAudio.currentTime = START_TIME;
                }
            }
            bgAudio.play().then(() => {
                playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                vinylContainer.classList.add('playing');
                trackStatus.textContent = "Playing ❤️";
                isPlaying = true;
            }).catch(err => {
                console.log("Autoplay blocked. Click to engage audio.");
                const playOnInteraction = () => {
                    if (bgAudio.duration && bgAudio.duration >= END_TIME) {
                        if (bgAudio.currentTime < START_TIME || bgAudio.currentTime >= END_TIME) {
                            bgAudio.currentTime = START_TIME;
                        }
                    }
                    bgAudio.play();
                    playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                    vinylContainer.classList.add('playing');
                    trackStatus.textContent = "Playing ❤️";
                    isPlaying = true;
                    document.removeEventListener('click', playOnInteraction);
                };
                document.addEventListener('click', playOnInteraction);
            });
        }
    }
    
    playPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleAudio();
    });
    
    const initialPlay = () => {
        if (bgAudio.duration && bgAudio.duration >= END_TIME) {
            bgAudio.currentTime = START_TIME;
        }
        bgAudio.play().then(() => {
            playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            vinylContainer.classList.add('playing');
            trackStatus.textContent = "Playing ❤️";
            isPlaying = true;
        }).catch(() => {});
        document.body.removeEventListener('click', initialPlay);
    };
    document.body.addEventListener('click', initialPlay);


    // --- Love Counter Calculations ---
    let counterInterval;
    function startLoveCounter() {
        if (counterInterval) clearInterval(counterInterval);
        
        const updateCounter = () => {
            const now = new Date();
            const difference = now - anniversaryDate;
            
            if (difference < 0) {
                document.getElementById('days-count').textContent = "0";
                document.getElementById('years-num').textContent = "00";
                document.getElementById('months-num').textContent = "00";
                document.getElementById('days-num').textContent = "00";
                document.getElementById('hours-num').textContent = "00";
                document.getElementById('minutes-num').textContent = "00";
                document.getElementById('seconds-num').textContent = "00";
                return;
            }
            
            const totalDays = Math.floor(difference / (1000 * 60 * 60 * 24));
            document.getElementById('days-count').textContent = totalDays;
            
            let diffYears = now.getFullYear() - anniversaryDate.getFullYear();
            let diffMonths = now.getMonth() - anniversaryDate.getMonth();
            let diffDays = now.getDate() - anniversaryDate.getDate();
            
            if (diffDays < 0) {
                diffMonths--;
                const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
                diffDays += prevMonth.getDate();
            }
            if (diffMonths < 0) {
                diffYears--;
                diffMonths += 12;
            }
            
            const hours = now.getHours();
            const minutes = now.getMinutes();
            const seconds = now.getSeconds();
            const pad = (num) => String(num).padStart(2, '0');
            
            document.getElementById('years-num').textContent = pad(diffYears);
            document.getElementById('months-num').textContent = pad(diffMonths);
            document.getElementById('days-num').textContent = pad(diffDays);
            document.getElementById('hours-num').textContent = pad(hours);
            document.getElementById('minutes-num').textContent = pad(minutes);
            document.getElementById('seconds-num').textContent = pad(seconds);
        };
        
        updateCounter();
        counterInterval = setInterval(updateCounter, 1000);
    }


    // --- Interactive Love Meter Game ---
    let meterRunning = false;
    loveMeterBtn.addEventListener('click', () => {
        if (meterRunning) return;
        meterRunning = true;
        
        loveMeterBtn.style.display = 'none';
        meterResults.style.display = 'flex';
        meterFinalMsg.classList.remove('show');
        
        const numbers = [
            "10%", "35%", "78%", "99%", "120%", "450%", "999%", "99999%", 
            "88888888%", "9999999999999%", "Calculating...", "Almost there...", "Infinity%"
        ];
        
        let i = 0;
        const speed = 180;
        
        const countInterval = setInterval(() => {
            if (i < numbers.length) {
                meterCounterNum.textContent = numbers[i];
                i++;
                meterCounterNum.style.transform = `scale(${1 + Math.random()*0.15})`;
                triggerExplosion(meterResults, 3);
            } else {
                clearInterval(countInterval);
                meterCounterNum.style.transform = "scale(1)";
                setTimeout(() => {
                    meterFinalMsg.classList.add('show');
                    triggerExplosion(meterResults, 25);
                }, 400);
            }
        }, speed);
    });

    function triggerExplosion(container, particlesCount) {
        for (let j = 0; j < particlesCount; j++) {
            const h = document.createElement('i');
            h.className = 'fa-solid fa-heart floating-p-heart';
            h.style.color = `rgba(226, 45, 85, ${0.4 + Math.random()*0.5})`;
            h.style.left = `${30 + Math.random() * 40}%`;
            h.style.top = `${40 + Math.random() * 30}%`;
            h.style.fontSize = `${8 + Math.random()*16}px`;
            h.style.animation = `p-float-${Math.random() > 0.5 ? 1 : 2} ${1 + Math.random()*1.2}s ease-out forwards`;
            container.appendChild(h);
            setTimeout(() => h.remove(), 2000);
        }
    }


    // --- Memory Wall Quote Rotation ---
    let activeQuoteIndex = 0;
    const rotatingQuoteEl = document.getElementById('rotating-quote');
    
    function rotateQuote() {
        if (!rotatingQuoteEl) return;
        rotatingQuoteEl.classList.remove('active');
        
        setTimeout(() => {
            activeQuoteIndex = (activeQuoteIndex + 1) % romanticQuotes.length;
            rotatingQuoteEl.textContent = `"${romanticQuotes[activeQuoteIndex]}"`;
            rotatingQuoteEl.classList.add('active');
        }, 600);
    }
    
    if (rotatingQuoteEl) {
        rotatingQuoteEl.textContent = `"${romanticQuotes[0]}"`;
        rotatingQuoteEl.classList.add('active');
        setInterval(rotateQuote, 4000);
    }


    // --- Love Letter Typewriter Effect ---
    let letterOpened = false;
    let isTyping = false;
    let typingIndex = 0;
    
    function openLetter() {
        if (!letterOpened) {
            envelopeWrapper.classList.add('open');
            openEnvelopeBtn.innerHTML = '<i class="fa-solid fa-envelope"></i> Close Letter';
            letterOpened = true;
            
            if (!isTyping) {
                letterBody.innerHTML = '';
                typeLetter();
            }
        } else {
            envelopeWrapper.classList.remove('open');
            openEnvelopeBtn.innerHTML = '<i class="fa-solid fa-envelope-open"></i> Open Letter';
            letterOpened = false;
        }
    }
    
    function typeLetter() {
        if (typingIndex < loveLetterText.length) {
            isTyping = true;
            const char = loveLetterText.charAt(typingIndex);
            if (char === '\n') {
                letterBody.innerHTML += '<br>';
            } else {
                letterBody.innerHTML += char;
            }
            typingIndex++;
            letterBody.scrollTop = letterBody.scrollHeight;
            setTimeout(typeLetter, 30);
        } else {
            isTyping = false;
        }
    }
    
    openEnvelopeBtn.addEventListener('click', openLetter);
    envelope.addEventListener('click', openLetter);


    // --- Photo Gallery Lightbox ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const captionText = item.querySelector('.photo-caption').textContent;
            lightbox.style.display = 'flex';
            lightboxImg.src = img.src;
            lightboxCaption.textContent = captionText;
        });
    });
    
    closeLightboxBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });


    // --- Customization Drawer (Settings LocalStorage Sync) ---
    settingsToggle.addEventListener('click', () => {
        settingsDrawer.classList.toggle('open');
    });
    
    closeSettings.addEventListener('click', () => {
        settingsDrawer.classList.remove('open');
    });
    
    saveSettingsBtn.addEventListener('click', () => {
        const settingsStatus = document.getElementById('settings-status');
        
        if (!inputDate.value || !inputName.value || !inputWelcome.value) {
            settingsStatus.className = "status-msg error";
            settingsStatus.textContent = "Please fill in all fields.";
            return;
        }
        
        // Save to config object
        config.anniversary_date = inputDate.value;
        config.girlfriend_name = inputName.value;
        config.welcome_message = inputWelcome.value;
        config.secret_password = inputPassword.value || "love";
        
        // Update Lovers milestone date dynamically
        if (config.timeline && config.timeline[2]) {
            config.timeline[2].date = config.anniversary_date;
        }
        
        localStorage.setItem('our_story_config', JSON.stringify(config));
        
        settingsStatus.className = "status-msg success";
        settingsStatus.textContent = "Memories saved! Reloading... ❤️";
        setTimeout(() => {
            window.location.reload();
        }, 1200);
    });


    // --- Secret Lockbox & Escape Button ---
    unlockBtn.addEventListener('click', () => {
        const password = secretPassInput.value;
        if (!password) {
            lockboxError.textContent = "Enter our secret keyword, my love!";
            return;
        }
        
        const correctPassword = config.secret_password || "love";
        if (password.toLowerCase() === correctPassword.toLowerCase()) {
            lockboxError.textContent = "";
            lockIconSymbol.className = "fa-solid fa-lock-open";
            lockIconSymbol.style.color = "var(--primary-color)";
            
            setTimeout(() => {
                proposalContainer.style.display = 'flex';
                proposalHeading.textContent = config.secret_message || "Will you stay with me forever? ❤️";
            }, 800);
        } else {
            lockboxError.textContent = "Incorrect secret key. Try again, my love! ❤️";
            lockIconSymbol.className = "fa-solid fa-lock";
        }
    });

    // Escape Button
    noBtn.addEventListener('mouseover', moveEscapeButton);
    noBtn.addEventListener('click', moveEscapeButton);

    function moveEscapeButton(e) {
        const container = document.querySelector('.proposal-card');
        const containerRect = container.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();
        
        const maxX = containerRect.width - btnRect.width - 40;
        const maxY = containerRect.height - btnRect.height - 40;
        
        const randomX = Math.max(20, Math.floor(Math.random() * maxX));
        const randomY = Math.max(20, Math.floor(Math.random() * maxY));
        
        noBtn.style.position = 'absolute';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
    }

    yesBtn.addEventListener('click', () => {
        proposalHeading.style.display = 'none';
        proposalButtons.style.display = 'none';
        proposalSuccessMsg.style.display = 'block';
        
        const successCard = document.querySelector('.proposal-card');
        const count = 40;
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const heart = document.createElement('i');
                heart.className = 'fa-solid fa-heart floating-p-heart';
                heart.style.color = `hsl(${340 + Math.random()*20}, 80%, ${50 + Math.random()*20}%)`;
                heart.style.left = `${20 + Math.random() * 60}%`;
                heart.style.bottom = `10%`;
                heart.style.fontSize = `${14 + Math.random()*24}px`;
                heart.style.animation = `p-float-${Math.random() > 0.5 ? 1 : 2} ${1 + Math.random()*2}s ease-out forwards`;
                successCard.appendChild(heart);
                
                setTimeout(() => {
                    heart.remove();
                }, 3000);
            }, i * 50);
        }
        
        setTimeout(() => {
            proposalContainer.style.display = 'none';
            lockIconSymbol.className = "fa-solid fa-lock";
            lockIconSymbol.style.color = "var(--secondary-color)";
            secretPassInput.value = "";
            
            proposalHeading.style.display = 'block';
            proposalButtons.style.display = 'flex';
            proposalSuccessMsg.style.display = 'none';
            noBtn.style.position = 'relative';
            noBtn.style.left = 'auto';
            noBtn.style.top = 'auto';
        }, 7000);
    });


    // --- Canvas Particles Effect Engine (Rose Petals & Hearts) ---
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    
    let particlesArray = [];
    const maxParticles = 45;
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * -canvas.height;
            this.size = Math.random() * 15 + 10;
            this.speedX = Math.random() * 1.5 - 0.75;
            this.speedY = Math.random() * 1.2 + 0.8;
            this.angle = Math.random() * Math.PI * 2;
            this.spinSpeed = Math.random() * 0.02 - 0.01;
            this.type = Math.random() > 0.25 ? 'petal' : 'heart';
            this.color = this.type === 'petal' 
                ? `rgba(${220 + Math.floor(Math.random()*35)}, ${40 + Math.floor(Math.random()*40)}, ${80 + Math.floor(Math.random()*40)}, ${0.4 + Math.random()*0.4})`
                : `rgba(226, 45, 85, ${0.3 + Math.random()*0.5})`;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.angle += this.spinSpeed;
            
            if (this.y > canvas.height || this.x < -20 || this.x > canvas.width + 20) {
                this.x = Math.random() * canvas.width;
                this.y = -20;
                this.size = Math.random() * 15 + 10;
                this.speedX = Math.random() * 1.5 - 0.75;
                this.speedY = Math.random() * 1.2 + 0.8;
                this.type = Math.random() > 0.25 ? 'petal' : 'heart';
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.fillStyle = this.color;
            
            if (this.type === 'petal') {
                ctx.beginPath();
                ctx.ellipse(0, 0, this.size, this.size / 1.7, 0, 0, 2 * Math.PI);
                ctx.closePath();
                ctx.fill();
            } else {
                const w = this.size;
                const h = this.size;
                ctx.beginPath();
                ctx.moveTo(0, h / 4);
                ctx.quadraticCurveTo(0, 0, w / 2, 0);
                ctx.quadraticCurveTo(w, 0, w, h / 4);
                ctx.quadraticCurveTo(w, h / 2, w / 2, h * 3/4);
                ctx.quadraticCurveTo(0, h / 2, 0, h / 4);
                ctx.closePath();
                ctx.fill();
            }
            
            ctx.restore();
        }
    }
    
    function initParticles() {
        particlesArray = [];
        for (let i = 0; i < maxParticles; i++) {
            particlesArray.push(new Particle());
            particlesArray[i].y = Math.random() * canvas.height;
        }
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        
        requestAnimationFrame(animateParticles);
    }
    
    initParticles();
    animateParticles();
    
    // Initial DOM loading calls
    applyConfigToDOM();
});
