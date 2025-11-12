// Hockey IQ Challenge - Quiz Engine

class QuizEngine {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.streak = 0;
        this.bestStreak = 0;
        this.timeLeft = 15;
        this.timer = null;
        this.difficulty = 'rookie';
        this.category = 'nhl';
        this.isAnswered = false;
        this.questionStartTime = null;
        this.streakBonusesAwarded = [];

        // Scoring configuration
        this.scoring = {
            rookie: { base: 100, timeBonus: 5 },
            pro: { base: 200, timeBonus: 10 },
            legend: { base: 300, timeBonus: 15 }
        };

        // Streak bonus configuration
        this.streakBonuses = {
            3: { points: 50, message: 'Hot Streak!' },
            5: { points: 100, message: 'On Fire!' },
            7: { points: 200, message: 'Legend!' }
        };
    }

    // Initialize quiz with settings
    init(difficulty, category, questionCount = 10) {
        this.difficulty = difficulty;
        this.category = category;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.streak = 0;
        this.bestStreak = 0;
        this.streakBonusesAwarded = [];

        // Get random questions based on filters
        this.questions = getRandomQuestions(questionCount, {
            difficulty: difficulty,
            category: category
        });

        // If no questions match filters, get from all categories
        if (this.questions.length === 0) {
            this.questions = getRandomQuestions(questionCount, {
                difficulty: difficulty
            });
        }

        // If still no questions, get any questions
        if (this.questions.length === 0) {
            this.questions = getRandomQuestions(questionCount, {});
        }

        return this.questions.length > 0;
    }

    // Start the quiz
    start() {
        this.showQuestion();
    }

    // Display current question
    showQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.endQuiz();
            return;
        }

        this.isAnswered = false;
        this.questionStartTime = Date.now();
        this.timeLeft = 15;

        const question = this.questions[this.currentQuestionIndex];

        // Update question number
        document.getElementById('question-number').textContent =
            `Question ${this.currentQuestionIndex + 1}/${this.questions.length}`;

        // Update progress bar
        if (window.effectsManager) {
            window.effectsManager.updateProgressBar(
                this.currentQuestionIndex,
                this.questions.length
            );
        }

        // Update question text
        document.getElementById('question-text').textContent = question.question;

        // Update score
        document.getElementById('current-score').textContent = this.score;

        // Update streak
        document.getElementById('streak-display').textContent = `🔥 Streak: ${this.streak}`;

        // Update streak badge
        if (window.effectsManager) {
            window.effectsManager.showStreakBadge(this.streak);
        }

        // Clear and populate answers
        const answersContainer = document.getElementById('answers-container');
        answersContainer.innerHTML = '';

        question.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.className = 'answer-btn';
            button.textContent = answer;
            button.onclick = () => this.selectAnswer(index);
            answersContainer.appendChild(button);
        });

        // Hide feedback
        const feedbackContainer = document.getElementById('feedback-container');
        feedbackContainer.classList.add('hidden');

        // Start timer
        this.startTimer();
    }

    // Start countdown timer
    startTimer() {
        const timerElement = document.getElementById('timer');
        timerElement.textContent = this.timeLeft;
        timerElement.classList.remove('warning');

        // Clear existing timer
        if (this.timer) {
            clearInterval(this.timer);
        }

        this.timer = setInterval(() => {
            this.timeLeft--;
            timerElement.textContent = this.timeLeft;

            // Warning animation when time is running out
            if (this.timeLeft <= 5) {
                timerElement.classList.add('warning');
            }

            // Time's up
            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    // Stop timer
    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    // Handle answer selection
    selectAnswer(selectedIndex) {
        if (this.isAnswered) {
            return; // Prevent multiple answers
        }

        this.isAnswered = true;
        this.stopTimer();

        const question = this.questions[this.currentQuestionIndex];
        const isCorrect = selectedIndex === question.correct;
        const timeTaken = Math.floor((Date.now() - this.questionStartTime) / 1000);
        const timeBonus = Math.max(0, this.timeLeft);

        // Store old score for animation
        const oldScore = this.score;

        // Update stats
        if (isCorrect) {
            this.correctAnswers++;
            this.streak++;
            this.bestStreak = Math.max(this.bestStreak, this.streak);

            // Calculate score: base points + time bonus
            const basePoints = this.scoring[this.difficulty].base;
            const bonusPoints = timeBonus * this.scoring[this.difficulty].timeBonus;
            this.score += basePoints + bonusPoints;

            // Visual effects
            if (window.effectsManager) {
                window.effectsManager.createConfetti();
                window.effectsManager.playSound('correct');
            }

            // Check for streak bonuses
            this.checkStreakBonus();
        } else {
            this.wrongAnswers++;
            this.streak = 0;

            // Visual effects
            if (window.effectsManager) {
                const quizCard = document.querySelector('.quiz-card');
                if (quizCard) {
                    window.effectsManager.shakeElement(quizCard);
                }
                window.effectsManager.playSound('wrong');
            }
        }

        // Animate score counter
        const scoreElement = document.getElementById('current-score');
        if (window.effectsManager && scoreElement) {
            window.effectsManager.animateScore(scoreElement, oldScore, this.score);
        } else if (scoreElement) {
            scoreElement.textContent = this.score;
        }

        // Update UI
        this.showFeedback(isCorrect, question, selectedIndex);
        this.highlightAnswers(selectedIndex, question.correct);

        // Auto-advance after 3 seconds
        setTimeout(() => {
            this.nextQuestion();
        }, 3000);
    }

    // Handle time running out
    timeUp() {
        if (this.isAnswered) {
            return;
        }

        this.isAnswered = true;
        this.stopTimer();

        const question = this.questions[this.currentQuestionIndex];

        this.wrongAnswers++;
        this.streak = 0;

        // Show feedback for timeout
        this.showFeedback(false, question, -1, true);
        this.highlightAnswers(-1, question.correct);

        // Auto-advance after 3 seconds
        setTimeout(() => {
            this.nextQuestion();
        }, 3000);
    }

    // Show feedback message
    showFeedback(isCorrect, question, selectedIndex, timeout = false) {
        const feedbackContainer = document.getElementById('feedback-container');
        feedbackContainer.classList.remove('hidden', 'correct', 'incorrect');

        if (isCorrect) {
            feedbackContainer.classList.add('correct');
            const timeBonus = Math.max(0, this.timeLeft);
            const bonusPoints = timeBonus * this.scoring[this.difficulty].timeBonus;
            feedbackContainer.innerHTML = `
                <div class="feedback-title">✓ Correct! +${this.scoring[this.difficulty].base + bonusPoints} points</div>
                <div class="feedback-text">${question.explanation}</div>
            `;
        } else {
            feedbackContainer.classList.add('incorrect');
            const correctAnswer = question.answers[question.correct];
            const title = timeout ?
                "⏰ Time's Up!" :
                "✗ Incorrect";
            feedbackContainer.innerHTML = `
                <div class="feedback-title">${title}</div>
                <div class="feedback-text">
                    <strong>Correct answer:</strong> ${correctAnswer}<br>
                    ${question.explanation}
                </div>
            `;
        }
    }

    // Highlight correct and incorrect answers
    highlightAnswers(selectedIndex, correctIndex) {
        const answerButtons = document.querySelectorAll('.answer-btn');

        answerButtons.forEach((button, index) => {
            button.disabled = true;

            if (index === correctIndex) {
                button.classList.add('correct');
            } else if (index === selectedIndex) {
                button.classList.add('incorrect');
            }
        });
    }

    // Check and award streak bonuses
    checkStreakBonus() {
        // Check if we've reached a streak milestone
        if (this.streakBonuses[this.streak] && !this.streakBonusesAwarded.includes(this.streak)) {
            const bonus = this.streakBonuses[this.streak];
            const oldScore = this.score;
            this.score += bonus.points;

            // Mark this bonus as awarded
            this.streakBonusesAwarded.push(this.streak);

            // Show bonus popup and effects
            if (window.effectsManager) {
                setTimeout(() => {
                    window.effectsManager.showBonusPopup(bonus.points, bonus.message);
                    window.effectsManager.playSound('levelup');

                    // Animate score
                    const scoreElement = document.getElementById('current-score');
                    if (scoreElement) {
                        window.effectsManager.animateScore(scoreElement, oldScore, this.score, 800);
                    }
                }, 500);
            }
        }
    }

    // Move to next question
    nextQuestion() {
        this.currentQuestionIndex++;

        if (this.currentQuestionIndex < this.questions.length) {
            this.showQuestion();
        } else {
            this.endQuiz();
        }
    }

    // End quiz and show results
    endQuiz() {
        this.stopTimer();

        // Check for perfect round (10/10) and apply 2x multiplier
        const isPerfectRound = this.correctAnswers === this.questions.length && this.questions.length === 10;

        if (isPerfectRound) {
            // Show celebration before doubling score
            if (window.effectsManager) {
                window.effectsManager.showPerfectRoundCelebration();
            }

            // Double the score
            setTimeout(() => {
                this.score *= 2;

                // Save to leaderboard with doubled score
                this.saveAndShowResults();
            }, 2000);
        } else {
            // Save and show results immediately
            this.saveAndShowResults();
        }
    }

    // Save results and show results screen
    saveAndShowResults() {
        // Save to leaderboard
        const playerData = {
            username: localStorage.getItem('hiq_username') || 'Anonymous',
            country: localStorage.getItem('hiq_country') || 'Unknown',
            score: this.score,
            difficulty: this.difficulty,
            category: this.category,
            correctAnswers: this.correctAnswers,
            wrongAnswers: this.wrongAnswers,
            bestStreak: this.bestStreak,
            totalQuestions: this.questions.length,
            timestamp: Date.now()
        };

        // Add to leaderboard
        if (window.leaderboard) {
            window.leaderboard.addScore(playerData);
        }

        // Show results screen
        this.showResults(playerData);
    }

    // Display results
    showResults(playerData) {
        // Update results display
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('correct-answers').textContent = this.correctAnswers;
        document.getElementById('wrong-answers').textContent = this.wrongAnswers;
        document.getElementById('best-streak').textContent = this.bestStreak;

        // Check leaderboard position
        if (window.leaderboard) {
            const position = window.leaderboard.getPlayerRank(this.score, this.difficulty);
            const positionElement = document.getElementById('leaderboard-position');

            if (position > 0 && position <= 100) {
                positionElement.classList.remove('hidden');
                positionElement.innerHTML = `🏆 You ranked #${position} on the leaderboard!`;
            } else {
                positionElement.classList.add('hidden');
            }
        }

        // Switch to results screen
        showScreen('results-screen');
    }

    // Get quiz statistics
    getStats() {
        return {
            score: this.score,
            correctAnswers: this.correctAnswers,
            wrongAnswers: this.wrongAnswers,
            totalQuestions: this.questions.length,
            streak: this.streak,
            bestStreak: this.bestStreak,
            difficulty: this.difficulty,
            category: this.category,
            accuracy: this.questions.length > 0 ?
                ((this.correctAnswers / this.questions.length) * 100).toFixed(1) : 0
        };
    }
}

// Create global quiz instance
window.quizEngine = new QuizEngine();
