// Hockey IQ Challenge - Visual and Sound Effects

class EffectsManager {
    constructor() {
        this.soundEnabled = localStorage.getItem('hiq_sound_enabled') !== 'false';
        this.audioContext = null;
        this.setupSoundToggle();
    }

    // Setup sound toggle button
    setupSoundToggle() {
        const toggleBtn = document.getElementById('sound-toggle');
        if (toggleBtn) {
            this.updateSoundToggleIcon();
            toggleBtn.addEventListener('click', () => {
                this.soundEnabled = !this.soundEnabled;
                localStorage.setItem('hiq_sound_enabled', this.soundEnabled);
                this.updateSoundToggleIcon();

                // Play a test sound when enabling
                if (this.soundEnabled) {
                    this.playSound('correct');
                }
            });
        }
    }

    // Update sound toggle icon
    updateSoundToggleIcon() {
        const toggleBtn = document.getElementById('sound-toggle');
        if (toggleBtn) {
            toggleBtn.textContent = this.soundEnabled ? '🔊' : '🔇';
            toggleBtn.classList.toggle('muted', !this.soundEnabled);
        }
    }

    // Initialize audio context
    initAudioContext() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    // Play sound effect using Web Audio API
    playSound(type) {
        if (!this.soundEnabled) return;

        this.initAudioContext();
        const ctx = this.audioContext;
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        // Configure sound based on type
        switch(type) {
            case 'correct':
                // Pleasant ascending chime
                oscillator.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
                oscillator.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.1); // G5
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
                oscillator.start(ctx.currentTime);
                oscillator.stop(ctx.currentTime + 0.3);
                break;

            case 'wrong':
                // Descending buzz
                oscillator.frequency.setValueAtTime(300, ctx.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.3);
                oscillator.type = 'sawtooth';
                gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
                oscillator.start(ctx.currentTime);
                oscillator.stop(ctx.currentTime + 0.3);
                break;

            case 'levelup':
                // Triumphant fanfare
                this.playChord([523.25, 659.25, 783.99], 0.5); // C-E-G major chord
                break;

            case 'highscore':
                // Celebration melody
                const notes = [523.25, 587.33, 659.25, 783.99];
                notes.forEach((freq, index) => {
                    setTimeout(() => {
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.frequency.value = freq;
                        osc.type = 'sine';
                        gain.gain.setValueAtTime(0.2, ctx.currentTime);
                        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
                        osc.start(ctx.currentTime);
                        osc.stop(ctx.currentTime + 0.2);
                    }, index * 100);
                });
                break;
        }
    }

    // Play a chord
    playChord(frequencies, duration = 0.5) {
        if (!this.soundEnabled) return;

        this.initAudioContext();
        const ctx = this.audioContext;

        frequencies.forEach(freq => {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);

            oscillator.frequency.value = freq;
            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

            oscillator.start(ctx.currentTime);
            oscillator.stop(ctx.currentTime + duration);
        });
    }

    // Create confetti animation
    createConfetti() {
        const colors = ['#0066cc', '#ff6b35', '#28a745', '#ffc107', '#764ba2'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.3 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';

            document.body.appendChild(confetti);

            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }
    }

    // Shake animation for wrong answers
    shakeElement(element) {
        element.classList.add('shake');
        setTimeout(() => {
            element.classList.remove('shake');
        }, 500);
    }

    // Animate score counter
    animateScore(element, oldScore, newScore, duration = 500) {
        const startTime = Date.now();
        const difference = newScore - oldScore;

        const updateScore = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentScore = Math.floor(oldScore + (difference * easeOutQuart));

            element.textContent = currentScore;

            if (progress < 1) {
                requestAnimationFrame(updateScore);
            } else {
                element.textContent = newScore;
                element.classList.add('score-animation');
                setTimeout(() => {
                    element.classList.remove('score-animation');
                }, 500);
            }
        };

        requestAnimationFrame(updateScore);
    }

    // Update progress bar
    updateProgressBar(current, total) {
        const progressBar = document.getElementById('progress-bar');
        if (progressBar) {
            const percentage = (current / total) * 100;
            progressBar.style.width = percentage + '%';
        }
    }

    // Show bonus points popup
    showBonusPopup(points, message) {
        const popup = document.createElement('div');
        popup.className = 'bonus-popup';
        popup.innerHTML = `
            <div>🎉 ${message} 🎉</div>
            <div>+${points} Bonus Points!</div>
        `;

        document.body.appendChild(popup);

        // Remove popup after animation
        setTimeout(() => {
            popup.remove();
        }, 1000);
    }

    // Show streak badge
    showStreakBadge(streak) {
        const streakDisplay = document.getElementById('streak-display');
        if (!streakDisplay) return;

        // Remove existing badge
        const existingBadge = streakDisplay.querySelector('.streak-badge');
        if (existingBadge) {
            existingBadge.remove();
        }

        let badgeText = '';
        let badgeClass = '';

        if (streak >= 7) {
            badgeText = '👑 LEGEND!';
            badgeClass = 'legend';
        } else if (streak >= 5) {
            badgeText = '🔥 ON FIRE!';
            badgeClass = 'on-fire';
        } else if (streak >= 3) {
            badgeText = '⚡ HOT STREAK!';
            badgeClass = '';
        }

        if (badgeText) {
            const badge = document.createElement('span');
            badge.className = 'streak-badge ' + badgeClass;
            badge.textContent = badgeText;
            streakDisplay.appendChild(badge);
        }
    }

    // Show perfect round celebration
    showPerfectRoundCelebration() {
        // Create larger confetti burst
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                this.createConfetti();
            }, i * 10);
        }

        // Show special message
        const popup = document.createElement('div');
        popup.className = 'bonus-popup';
        popup.style.fontSize = '2.5rem';
        popup.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        popup.innerHTML = `
            <div>🏆 PERFECT ROUND! 🏆</div>
            <div style="font-size: 1.5rem; margin-top: 10px;">Score Doubled! 2x Multiplier!</div>
        `;

        document.body.appendChild(popup);

        // Play celebration sound
        this.playSound('highscore');

        // Remove popup after animation
        setTimeout(() => {
            popup.remove();
        }, 2000);
    }
}

// Create global effects manager instance
window.effectsManager = new EffectsManager();
