// Hockey IQ Challenge - Main Application

// Global state
let currentDifficulty = 'rookie';
let currentCategory = 'nhl';
let currentUsername = '';
let currentCountry = 'USA';

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// Initialize application
function initializeApp() {
    // Load saved preferences
    loadPreferences();

    // Set up event listeners
    setupEventListeners();

    // Check for challenge in URL
    checkChallenge();

    // Show welcome screen
    showScreen('welcome-screen');
}

// Load user preferences from localStorage
function loadPreferences() {
    currentUsername = localStorage.getItem('hiq_username') || '';
    currentCountry = localStorage.getItem('hiq_country') || 'USA';
    currentDifficulty = localStorage.getItem('hiq_difficulty') || 'rookie';
    currentCategory = localStorage.getItem('hiq_category') || 'nhl';

    // Populate form fields
    const usernameInput = document.getElementById('username');
    const countrySelect = document.getElementById('country');
    const categorySelect = document.getElementById('category');

    if (usernameInput) usernameInput.value = currentUsername;
    if (countrySelect) countrySelect.value = currentCountry;
    if (categorySelect) categorySelect.value = currentCategory;

    // Set active difficulty button
    setActiveDifficulty(currentDifficulty);
}

// Save preferences to localStorage
function savePreferences() {
    localStorage.setItem('hiq_username', currentUsername);
    localStorage.setItem('hiq_country', currentCountry);
    localStorage.setItem('hiq_difficulty', currentDifficulty);
    localStorage.setItem('hiq_category', currentCategory);
}

// Set up all event listeners
function setupEventListeners() {
    // Difficulty buttons
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const difficulty = e.currentTarget.dataset.difficulty;
            setActiveDifficulty(difficulty);
            currentDifficulty = difficulty;
        });
    });

    // Start quiz button
    const startBtn = document.getElementById('start-quiz-btn');
    if (startBtn) {
        startBtn.addEventListener('click', startQuiz);
    }

    // View leaderboard buttons
    const viewLeaderboardBtn = document.getElementById('view-leaderboard-btn');
    if (viewLeaderboardBtn) {
        viewLeaderboardBtn.addEventListener('click', () => {
            showLeaderboard();
        });
    }

    const viewLeaderboardFromResultsBtn = document.getElementById('view-leaderboard-from-results-btn');
    if (viewLeaderboardFromResultsBtn) {
        viewLeaderboardFromResultsBtn.addEventListener('click', () => {
            showLeaderboard();
        });
    }

    // Play again button
    const playAgainBtn = document.getElementById('play-again-btn');
    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', () => {
            showScreen('welcome-screen');
        });
    }

    // Share results button
    const shareResultsBtn = document.getElementById('share-results-btn');
    if (shareResultsBtn) {
        shareResultsBtn.addEventListener('click', shareResults);
    }

    // Back to menu button
    const backToMenuBtn = document.getElementById('back-to-menu-btn');
    if (backToMenuBtn) {
        backToMenuBtn.addEventListener('click', () => {
            showScreen('welcome-screen');
        });
    }

    // Leaderboard filters
    const timeFilter = document.getElementById('time-filter');
    if (timeFilter) {
        timeFilter.addEventListener('change', updateLeaderboard);
    }

    const difficultyFilter = document.getElementById('difficulty-filter');
    if (difficultyFilter) {
        difficultyFilter.addEventListener('change', updateLeaderboard);
    }

    // Form inputs
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        usernameInput.addEventListener('input', (e) => {
            currentUsername = e.target.value.trim();
        });
        // Allow Enter key to start quiz
        usernameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                startQuiz();
            }
        });
    }

    const countrySelect = document.getElementById('country');
    if (countrySelect) {
        countrySelect.addEventListener('change', (e) => {
            currentCountry = e.target.value;
        });
    }

    const categorySelect = document.getElementById('category');
    if (categorySelect) {
        categorySelect.addEventListener('change', (e) => {
            currentCategory = e.target.value;
        });
    }
}

// Set active difficulty button
function setActiveDifficulty(difficulty) {
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.difficulty === difficulty) {
            btn.classList.add('active');
        }
    });
    currentDifficulty = difficulty;
}

// Start the quiz
function startQuiz() {
    // Validate username
    const username = document.getElementById('username').value.trim();
    if (!username) {
        showToast('Please enter your name!');
        document.getElementById('username').focus();
        return;
    }

    currentUsername = username;
    currentCountry = document.getElementById('country').value;
    currentCategory = document.getElementById('category').value;

    // Save preferences
    savePreferences();

    // Initialize quiz engine
    const success = window.quizEngine.init(currentDifficulty, currentCategory, 10);

    if (!success) {
        showToast('No questions available for this selection. Please try different options.');
        return;
    }

    // Show quiz screen and start
    showScreen('quiz-screen');
    window.quizEngine.start();
}

// Show specific screen
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show requested screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');

        // Scroll to top
        window.scrollTo(0, 0);
    }
}

// Show leaderboard
function showLeaderboard() {
    showScreen('leaderboard-screen');
    updateLeaderboard();
}

// Update leaderboard display
function updateLeaderboard() {
    const timeFilter = document.getElementById('time-filter').value;
    const difficultyFilter = document.getElementById('difficulty-filter').value;

    const filters = {
        timePeriod: timeFilter,
        difficulty: difficultyFilter
    };

    window.leaderboard.display(filters);
}

// Share results
function shareResults() {
    const stats = window.quizEngine.getStats();
    const username = currentUsername || 'A player';

    // Create share text
    const shareText = `🏒 ${username} scored ${stats.score} points on Hockey IQ Challenge!\n` +
        `✓ ${stats.correctAnswers}/${stats.totalQuestions} correct\n` +
        `🔥 Best streak: ${stats.bestStreak}\n` +
        `⭐ Difficulty: ${stats.difficulty.toUpperCase()}\n\n` +
        `Can you beat this score? Try Hockey IQ Challenge!\n` +
        `Powered by Hockey Conexus`;

    // Try to use Web Share API (mobile)
    if (navigator.share) {
        navigator.share({
            title: 'Hockey IQ Challenge',
            text: shareText,
            url: window.location.href
        })
        .then(() => {
            showToast('Results shared successfully!');
        })
        .catch((error) => {
            if (error.name !== 'AbortError') {
                fallbackShare(shareText);
            }
        });
    } else {
        fallbackShare(shareText);
    }
}

// Fallback share method (copy to clipboard)
function fallbackShare(text) {
    // Create temporary textarea
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);

    try {
        textarea.select();
        document.execCommand('copy');
        showToast('Results copied to clipboard!');
    } catch (error) {
        console.error('Copy failed:', error);
        showToast('Unable to share. Please try again.');
    } finally {
        document.body.removeChild(textarea);
    }
}

// Show toast notification
function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 300);
    }, duration);
}

// Check for challenge in URL
function checkChallenge() {
    const challenge = window.leaderboard.checkForChallenge();

    if (challenge) {
        showToast(
            `Challenge: Beat ${challenge.score} points on ${challenge.difficulty.toUpperCase()} difficulty!`,
            5000
        );

        // Pre-select difficulty
        setActiveDifficulty(challenge.difficulty);
        currentDifficulty = challenge.difficulty;
    }
}

// Handle visibility change (pause timer when tab is hidden)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Tab is hidden - could pause timer here if needed
    } else {
        // Tab is visible again
    }
});

// Prevent accidental page refresh during quiz
window.addEventListener('beforeunload', (e) => {
    const quizScreen = document.getElementById('quiz-screen');
    if (quizScreen && quizScreen.classList.contains('active')) {
        e.preventDefault();
        e.returnValue = '';
        return '';
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    const quizScreen = document.getElementById('quiz-screen');

    // Number keys (1-4) to select answers during quiz
    if (quizScreen && quizScreen.classList.contains('active')) {
        const key = parseInt(e.key);
        if (key >= 1 && key <= 4) {
            const answerButtons = document.querySelectorAll('.answer-btn');
            if (answerButtons[key - 1] && !answerButtons[key - 1].disabled) {
                answerButtons[key - 1].click();
            }
        }
    }
});

// Log app initialization
console.log('🏒 Hockey IQ Challenge initialized');
console.log('Powered by Hockey Conexus');
