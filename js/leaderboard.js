// Hockey IQ Challenge - Leaderboard System

class Leaderboard {
    constructor() {
        this.storageKey = 'hiq_leaderboard';
        this.maxEntries = 100;
        this.scores = this.loadScores();
    }

    // Load scores from localStorage
    loadScores() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (error) {
            console.error('Error loading leaderboard:', error);
        }
        return [];
    }

    // Save scores to localStorage
    saveScores() {
        try {
            // Keep only top entries and sort by score
            const sorted = [...this.scores]
                .sort((a, b) => b.score - a.score)
                .slice(0, this.maxEntries);

            localStorage.setItem(this.storageKey, JSON.stringify(sorted));
            this.scores = sorted;
        } catch (error) {
            console.error('Error saving leaderboard:', error);
        }
    }

    // Add a new score
    addScore(playerData) {
        const entry = {
            username: playerData.username || 'Anonymous',
            country: playerData.country || 'Unknown',
            score: playerData.score,
            difficulty: playerData.difficulty,
            category: playerData.category,
            correctAnswers: playerData.correctAnswers,
            wrongAnswers: playerData.wrongAnswers,
            bestStreak: playerData.bestStreak,
            totalQuestions: playerData.totalQuestions,
            timestamp: playerData.timestamp || Date.now(),
            date: new Date(playerData.timestamp || Date.now()).toLocaleDateString()
        };

        this.scores.push(entry);
        this.saveScores();

        return this.getPlayerRank(entry.score, entry.difficulty);
    }

    // Get filtered and sorted scores
    getScores(filters = {}) {
        let filtered = [...this.scores];

        // Filter by time period
        if (filters.timePeriod && filters.timePeriod !== 'all-time') {
            const now = Date.now();
            let cutoff;

            switch (filters.timePeriod) {
                case 'today':
                    cutoff = now - (24 * 60 * 60 * 1000);
                    break;
                case 'week':
                    cutoff = now - (7 * 24 * 60 * 60 * 1000);
                    break;
                case 'month':
                    cutoff = now - (30 * 24 * 60 * 60 * 1000);
                    break;
                default:
                    cutoff = 0;
            }

            filtered = filtered.filter(score => score.timestamp >= cutoff);
        }

        // Filter by difficulty
        if (filters.difficulty && filters.difficulty !== 'all') {
            filtered = filtered.filter(score => score.difficulty === filters.difficulty);
        }

        // Sort by score (highest first)
        filtered.sort((a, b) => {
            if (b.score !== a.score) {
                return b.score - a.score;
            }
            // If scores are equal, sort by timestamp (more recent first)
            return b.timestamp - a.timestamp;
        });

        return filtered;
    }

    // Get player's rank for their score
    getPlayerRank(score, difficulty) {
        const filtered = this.getScores({ difficulty: difficulty, timePeriod: 'all-time' });
        const rank = filtered.findIndex(entry => entry.score <= score) + 1;
        return rank > 0 ? rank : filtered.length + 1;
    }

    // Get top scores
    getTopScores(count = 100, filters = {}) {
        return this.getScores(filters).slice(0, count);
    }

    // Clear all scores (for testing)
    clear() {
        this.scores = [];
        localStorage.removeItem(this.storageKey);
    }

    // Display leaderboard in UI
    display(filters = {}) {
        const container = document.getElementById('leaderboard-list');
        const scores = this.getTopScores(100, filters);

        if (scores.length === 0) {
            container.innerHTML = `
                <div class="empty-leaderboard">
                    <p>No scores yet. Be the first to play!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = scores.map((entry, index) => {
            const rank = index + 1;
            const isTopThree = rank <= 3;

            return `
                <div class="leaderboard-item ${isTopThree ? 'top-3' : ''}">
                    <div class="rank">${this.getRankDisplay(rank)}</div>
                    <div class="player-info">
                        <div class="player-name">${this.escapeHtml(entry.username)}</div>
                        <div class="player-country">${this.escapeHtml(entry.country)}</div>
                    </div>
                    <div class="score">${entry.score}</div>
                    <div class="difficulty-badge ${entry.difficulty}">${entry.difficulty}</div>
                    <div class="date">${entry.date}</div>
                </div>
            `;
        }).join('');
    }

    // Get rank display with medals for top 3
    getRankDisplay(rank) {
        switch (rank) {
            case 1: return '🥇';
            case 2: return '🥈';
            case 3: return '🥉';
            default: return `#${rank}`;
        }
    }

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Get statistics
    getStats() {
        return {
            totalGames: this.scores.length,
            highestScore: this.scores.length > 0 ?
                Math.max(...this.scores.map(s => s.score)) : 0,
            averageScore: this.scores.length > 0 ?
                Math.round(this.scores.reduce((sum, s) => sum + s.score, 0) / this.scores.length) : 0,
            topPlayer: this.scores.length > 0 ?
                [...this.scores].sort((a, b) => b.score - a.score)[0].username : 'N/A'
        };
    }

    // Generate shareable challenge URL
    generateChallengeUrl(score, difficulty) {
        const baseUrl = window.location.origin + window.location.pathname;
        const params = new URLSearchParams({
            challenge: score,
            difficulty: difficulty
        });
        return `${baseUrl}?${params.toString()}`;
    }

    // Check if there's a challenge in URL
    checkForChallenge() {
        const params = new URLSearchParams(window.location.search);
        const challengeScore = params.get('challenge');
        const difficulty = params.get('difficulty');

        if (challengeScore && difficulty) {
            return {
                score: parseInt(challengeScore),
                difficulty: difficulty
            };
        }

        return null;
    }
}

// Create global leaderboard instance
window.leaderboard = new Leaderboard();
