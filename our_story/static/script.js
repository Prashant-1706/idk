/* Our Story Web Application - Frontend Javascript Logic for Manvi */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Global Configurations & UI State ---
    let anniversaryDate = new Date("2026-06-04T00:00:00");
    let girlfriendName = "Manvi";
    let welcomeMsg = "This is the story of how my best friend became my favorite person.";
    let loveLetterText = `Dear Manvi,\n\nI still remember April 2025. We didn't mark the exact day, but looking back, it was the day the universe gave me my greatest gift. For about a year, you were my absolute best friend, my confidante, and my favorite part of every single day.\n\nAnd then, 3 days ago on June 4th, we took the leap. Transitioning from best friends to lovers has been the most natural, beautiful, and happy chapter of my life.\n\nNo matter what title we had—friends, best friends, or lovers—you have always been, and will always be, my favorite person in the entire world.\n\nLove always,\nYour Boyfriend ❤️`;
    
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
    
    // Lightbox & Surprise Modals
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

    // Display config settings
    function applyConfig(config) {
        if (config.anniversary_date) {
            anniversaryDate = new Date(config.anniversary_date + "T00:00:00");
        }
        if (config.girlfriend_name) {
            girlfriendName = config.girlfriend_name;
            document.getElementById('display-name').textContent = girlfriendName;
            document.getElementById('letter-name').textContent = girlfriendName;
            document.getElementById('footer-name').textContent = girlfriendName;
            
            // Adjust letter template dynamically if name changes
            loveLetterText = `Dear ${girlfriendName},\n\nI still remember April 2025. We didn't mark the exact day, but looking back, it was the day the universe gave me my greatest gift. For about a year, you were my absolute best friend, my confidante, and my favorite part of every single day.\n\nAnd then, 3 days ago on June 4th, we took the leap. Transitioning from best friends to lovers has been the most natural, beautiful, and happy chapter of my life.\n\nNo matter what title we had—friends, best friends, or lovers—you have always been, and will always be, my favorite person in the entire world.\n\nLove always,\nYour Boyfriend ❤️`;
        }
        if (config.welcome_message) {
            welcomeMsg = config.welcome_message;
            typeWelcomeText(welcomeMsg);
        }
    }

    // Load dynamic config from API
    fetch('/api/config')
        .then(res => res.json())
        .then(data => {
            applyConfig(data);
            startLoveCounter();
        })
        .catch(err => {
            console.error("Error loading config:", err);
            typeWelcomeText(welcomeMsg);
            startLoveCounter();
        });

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
    function createSparkles(selector, containerClass) {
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
    
    // Time boundaries (in seconds)
    const START_TIME = 44.0;
    const END_TIME = 69.0;
    
    // Loop constraint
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
            // Set playback start time if metadata loaded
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
                console.log("Autoplay blocked by browser. Play scheduled on next click.", err);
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
    
    // Auto-trigger background audio on first body click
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
                // Future anniversary case
                document.getElementById('days-count').textContent = "0";
                document.getElementById('years-num').textContent = "00";
                document.getElementById('months-num').textContent = "00";
                document.getElementById('days-num').textContent = "00";
                document.getElementById('hours-num').textContent = "00";
                document.getElementById('minutes-num').textContent = "00";
                document.getElementById('seconds-num').textContent = "00";
                return;
            }
            
            // Total Days Count
            const totalDays = Math.floor(difference / (1000 * 60 * 60 * 24));
            document.getElementById('days-count').textContent = totalDays;
            
            // Breakdown Calculation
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
        
        // Crazy counting number increments
        const numbers = [
            "10%", "35%", "78%", "99%", "120%", "450%", "999%", "99999%", 
            "88888888%", "9999999999999%", "Calculating...", "Almost there...", "Infinity%"
        ];
        
        let i = 0;
        const speed = 180; // duration between steps
        
        const countInterval = setInterval(() => {
            if (i < numbers.length) {
                meterCounterNum.textContent = numbers[i];
                i++;
                // Add some mini scale pop animation
                meterCounterNum.style.transform = `scale(${1 + Math.random()*0.15})`;
                // Sparkle visual chime effect
                triggerExplosion(meterResults, 3);
            } else {
                clearInterval(countInterval);
                meterCounterNum.style.transform = "scale(1)";
                // Scale text, reveal final slogan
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
        
        // Fade out
        rotatingQuoteEl.classList.remove('active');
        
        setTimeout(() => {
            // Change index
            activeQuoteIndex = (activeQuoteIndex + 1) % romanticQuotes.length;
            rotatingQuoteEl.textContent = `"${romanticQuotes[activeQuoteIndex]}"`;
            // Fade in
            rotatingQuoteEl.classList.add('active');
        }, 600); // Wait for fade out animation
    }
    
    // Set initial quote
    if (rotatingQuoteEl) {
        rotatingQuoteEl.textContent = `"${romanticQuotes[0]}"`;
        rotatingQuoteEl.classList.add('active');
        setInterval(rotateQuote, 4000); // Rotate every 4 seconds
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


    // --- Memory Timeline Scroll Reveal ---
    const timelineItems = document.querySelectorAll('.timeline-item');
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const timelineObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });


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


    // --- Customization Drawer (Settings) ---
    settingsToggle.addEventListener('click', () => {
        settingsDrawer.classList.toggle('open');
    });
    
    closeSettings.addEventListener('click', () => {
        settingsDrawer.classList.remove('open');
    });
    
    saveSettingsBtn.addEventListener('click', () => {
        const inputDate = document.getElementById('input-date').value;
        const inputName = document.getElementById('input-name').value;
        const inputWelcome = document.getElementById('input-welcome').value;
        const inputPassword = document.getElementById('input-password').value;
        const settingsStatus = document.getElementById('settings-status');
        
        if (!inputDate || !inputName || !inputWelcome) {
            settingsStatus.className = "status-msg error";
            settingsStatus.textContent = "Please fill in all standard fields.";
            return;
        }
        
        const payload = {
            anniversary_date: inputDate,
            girlfriend_name: inputName,
            welcome_message: inputWelcome
        };
        
        if (inputPassword) {
            payload.secret_password = inputPassword;
        }
        
        fetch('/api/config', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                // Force page reload to trigger fresh typewriter and settings reload
                settingsStatus.className = "status-msg success";
                settingsStatus.textContent = "Memories saved! Reloading... ❤️";
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            } else {
                settingsStatus.className = "status-msg error";
                settingsStatus.textContent = "Failed to save configuration.";
            }
        })
        .catch(err => {
            console.error("Save error:", err);
            settingsStatus.className = "status-msg error";
            settingsStatus.textContent = "An error occurred while saving.";
        });
    });


    // --- Secret Lockbox & Escape Button ---
    unlockBtn.addEventListener('click', () => {
        const password = secretPassInput.value;
        if (!password) {
            lockboxError.textContent = "Enter our secret keyword, my love!";
            return;
        }
        
        fetch('/api/secret', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password: password })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                lockboxError.textContent = "";
                lockIconSymbol.className = "fa-solid fa-lock-open";
                lockIconSymbol.style.color = "var(--primary-color)";
                
                setTimeout(() => {
                    proposalContainer.style.display = 'flex';
                    proposalHeading.textContent = data.message;
                }, 800);
            } else {
                lockboxError.textContent = data.message;
                lockIconSymbol.className = "fa-solid fa-lock";
            }
        })
        .catch(err => {
            console.error("Unlock error:", err);
            lockboxError.textContent = "Something went wrong. Try again!";
        });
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
});
