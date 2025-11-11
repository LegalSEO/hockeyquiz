# 🏒 Hockey IQ Challenge

A fast, engaging hockey trivia web application sponsored by Hockey Conexus. Test your hockey knowledge with questions from leagues around the world!

## Features

### Core Gameplay
- **10 Questions Per Round** - Quick, engaging quiz sessions
- **3 Difficulty Levels** - Rookie, Pro, and Legend
- **Timed Challenges** - 15 seconds per question with bonus points for speed
- **Smart Scoring** - Base points + time bonus rewards quick thinking
- **Streak Tracking** - Track consecutive correct answers
- **Instant Feedback** - Learn with detailed explanations for each answer

### Question Database
- **58+ Hockey Trivia Questions** covering:
  - NHL (North America)
  - KHL (Russia)
  - SHL (Sweden)
  - Liiga (Finland)
  - NLA (Switzerland)
  - General Hockey History
  - Player Stats & Records

### Leaderboard System
- **Global Rankings** - Top 100 players tracked
- **Multiple Filters**:
  - Time Period (All-Time, Today, This Week, This Month)
  - Difficulty Level
- **Persistent Storage** - LocalStorage-based (no login required)
- **Real-time Updates** - See your ranking immediately

### Social Features
- **Share Results** - Post your score to social media
- **Challenge Friends** - Generate shareable challenge URLs
- **Beat the Score** - Accept challenges via URL parameters

### User Experience
- **No Authentication Required** - Just enter a name and play
- **Mobile-First Design** - Optimized for all screen sizes
- **Fast Loading** - Lightweight, vanilla JavaScript
- **Keyboard Shortcuts** - Use 1-4 keys to select answers
- **Auto-save Preferences** - Remember your settings

## Technology Stack

- **Frontend**: Vanilla JavaScript (ES6+)
- **Styling**: Custom CSS with CSS Grid and Flexbox
- **Storage**: Browser LocalStorage
- **No Dependencies**: Zero external libraries
- **No Backend Required**: Fully client-side application

## Project Structure

```
hockeyquiz/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All styles (mobile-first, responsive)
├── js/
│   ├── app.js              # Main application logic and UI
│   ├── quiz.js             # Quiz engine (timer, scoring, questions)
│   ├── leaderboard.js      # Leaderboard system (storage, filtering)
│   └── questions.js        # Question database (58+ questions)
├── data/                   # Future: JSON question files
├── assets/                 # Future: Images and logos
└── README.md               # This file
```

## Deployment

### Quick Start

1. **Clone or Download** the repository
2. **Open `index.html`** in a web browser
3. **Start Playing!**

### Deployment Options

#### GitHub Pages
```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit: Hockey IQ Challenge"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main

# Enable GitHub Pages in repo settings
# Point to main branch, root directory
```

#### Netlify
```bash
# Deploy via Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir .
```

#### Any Web Server
Simply upload all files to your web hosting. The application is entirely static and requires no server-side processing.

## How to Play

1. **Enter Your Name** - No account needed
2. **Choose Your Country/Region** - For leaderboard display
3. **Select Difficulty** - Rookie (⭐), Pro (⭐⭐), or Legend (⭐⭐⭐)
4. **Pick a Category** - NHL, KHL, SHL, Liiga, NLA, History, or Stats
5. **Start Quiz** - Answer 10 questions as quickly as possible
6. **View Results** - See your score, accuracy, and leaderboard position
7. **Share & Challenge** - Post results or challenge friends

## Scoring System

### Base Points (per correct answer)
- **Rookie**: 100 points
- **Pro**: 200 points
- **Legend**: 300 points

### Time Bonus
- **Rookie**: +5 points per second remaining
- **Pro**: +10 points per second remaining
- **Legend**: +15 points per second remaining

### Maximum Possible Score
- **Rookie**: 1,750 points (10 questions × 175 max)
- **Pro**: 3,500 points (10 questions × 350 max)
- **Legend**: 5,250 points (10 questions × 525 max)

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## LocalStorage Usage

The application stores the following in browser LocalStorage:
- User preferences (username, country, last selected category/difficulty)
- Leaderboard data (top 100 scores)
- No personal data or tracking

## Adding New Questions

Questions are stored in `js/questions.js`. To add new questions:

```javascript
{
    question: "Your question here?",
    answers: ["Option A", "Option B", "Option C", "Option D"],
    correct: 0, // Index of correct answer (0-3)
    category: "nhl", // nhl, khl, shl, liiga, nla, history, stats
    difficulty: "pro", // rookie, pro, legend
    explanation: "Explanation of the correct answer."
}
```

## Customization

### Changing Timer Duration
Edit `js/quiz.js`, line 22:
```javascript
this.timeLeft = 15; // Change to desired seconds
```

### Modifying Scoring
Edit `js/quiz.js`, lines 27-31:
```javascript
this.scoring = {
    rookie: { base: 100, timeBonus: 5 },
    pro: { base: 200, timeBonus: 10 },
    legend: { base: 300, timeBonus: 15 }
};
```

### Adjusting Question Count
Edit `js/app.js`, line 159:
```javascript
const success = window.quizEngine.init(currentDifficulty, currentCategory, 10); // Change 10 to desired count
```

## Branding

Powered by **[Hockey Conexus](https://hockeyconexus.com)** - The comprehensive hockey directory connecting players, teams, and fans worldwide.

## Future Enhancements

- [ ] Backend API for global leaderboard across all users
- [ ] User accounts and profiles
- [ ] Daily challenges
- [ ] Achievement badges
- [ ] Additional leagues (Czech, DEL, etc.)
- [ ] Question difficulty adaptation based on performance
- [ ] Multiplayer real-time challenges
- [ ] Video/image-based questions
- [ ] Audio pronunciation challenges

## License

This project is open source and available for use by Hockey Conexus and its partners.

## Contact

For questions, suggestions, or to contribute questions, please contact Hockey Conexus.

---

**Made with 🏒 and ❤️ for hockey fans everywhere**
