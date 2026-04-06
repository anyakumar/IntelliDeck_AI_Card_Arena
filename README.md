# 🎮 IntelliDeck AI Card Arena (NeuroDeck)

An intelligent AI-powered card game built with React and Vite. Challenge the AI in an engaging card battle experience with dynamic difficulty levels and sophisticated AI reasoning.

## ✨ Features

- **AI-Powered Gameplay** - Challenge the IntelliDeck AI with multiple difficulty strategies
- **Real-Time Animations** - Smooth card animations and transitions using Framer Motion
- **Sound Effects** - Immersive audio feedback for game actions
- **Game State Management** - Robust state handling with undo/redo capabilities
- **AI Reasoning Panel** - View the AI's decision-making process
- **Spectator Mode** - Watch games between players
- **Customizable Settings** - Adjust game audio, deck, and difficulty settings

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/anyakumar/IntelliDeck_AI_Card_Arena.git
cd NeuroDeck
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The game will be available at `http://localhost:5173/`

## 📦 Building

Build the project for production:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/         # React UI components
│   ├── GameBoard.jsx   # Main game display
│   ├── PlayerHand.jsx  # Player's card hand
│   ├── AIHand.jsx      # AI's card hand
│   ├── StartScreen.jsx # Game start screen
│   ├── EndScreen.jsx   # Game end screen
│   ├── SettingsPanel.jsx # Game settings
│   ├── AIReasoningPanel.jsx # AI decision display
│   └── ...
├── game/               # Game logic and AI
│   ├── aiEngine.js     # AI decision-making engine
│   ├── gameEngine.js   # Core game rules
│   ├── cardData.js     # Card definitions
│   └── stateManager.js # Game state management
├── utils/              # Utility functions
│   ├── ai.js           # AI strategy implementation
│   ├── gameLogic.js    # Game utility functions
│   └── soundManager.js # Audio management
├── audio/              # Audio assets
├── assets/             # Image and media files
└── App.jsx             # Main app component
```

## 🎯 How to Play

1. **Start a Game** - Choose your difficulty level against the AI
2. **Play Cards** - Select cards from your hand that match the board
3. **Special Actions** - Use action cards strategically
4. **Color Picker** - Choose colors for wild cards
5. **Win** - Be the first to play all your cards!

## 🤖 AI Difficulty Levels

- **Easy** - Basic strategy with limited lookahead
- **Medium** - Balanced strategy with card evaluation
- **Hard** - Advanced AI with complex decision trees

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Lightning-fast build tool
- **Framer Motion** - Animation library
- **JavaScript (ES6+)** - Core language

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**Anya Kumar**

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page or submit a pull request.
