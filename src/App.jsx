import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './index.css';
import Background from './components/Background';
import StartScreen from './components/StartScreen';
import EndScreen from './components/EndScreen';
import GameBoard from './components/GameBoard';
import PlayerHand from './components/PlayerHand';
import PlayerAvatar from './components/PlayerAvatar';
import AIHand from './components/AIHand';
import SpectatorPanel from './components/SpectatorPanel';
import SettingsPanel from './components/SettingsPanel';
import AIReasoningPanel from './components/AIReasoningPanel';
import { createInitialState, getValidMoves, CARD_TYPES, ACTION_TYPES, STRATEGY_TYPES, CONTROL_TYPES, shuffleDeck, pickBestColor } from './utils/gameLogic';
import { IntelliDeckAI } from './utils/ai';
import { soundManager } from './utils/soundManager';

// Recycle discard pile into deck when deck runs empty
function reshuffleDeck(state) {
  if (state.deck.length > 0) return state;
  if (state.discardPile.length <= 1) return state;
  const topCard = state.discardPile[state.discardPile.length - 1];
  const recycled = shuffleDeck(state.discardPile.slice(0, -1));
  return { ...state, deck: recycled, discardPile: [topCard] };
}

function App() {
  const [gameState, setGameState] = useState(null);
  const [screen, setScreen] = useState('start');
  const [aiThinking, setAiThinking] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [pendingColorCard, setPendingColorCard] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [reasoningOpen, setReasoningOpen] = useState(false);
  const [aiReasoning, setAiReasoning] = useState(null);
  const aiRef = useRef(null);
  const aiSkipRef = useRef(false);

  const startGame = useCallback((difficulty) => {
    const state = createInitialState(difficulty);
    setGameState(state);
    aiRef.current = new IntelliDeckAI(difficulty);
    setScreen('game');
  }, []);

  const executeAITurn = useCallback(() => {
    setAiThinking(true);
    soundManager.play('aiThinking');

    setTimeout(() => {
      setGameState(prev => {
        if (!prev || prev.gameOver || !aiRef.current) return prev;

        const state = reshuffleDeck(prev);
        const ai = aiRef.current;
        const move = ai.getBestMove(state.aiHand, state.topCard, state.activeColor, state.deck, state.playerHand);

        if (move.type === 'draw') {
          soundManager.play('draw');
          const drawnCard = state.deck.shift();
          if (drawnCard) {
            const newAiHand = [...state.aiHand, drawnCard];
            return { ...state, aiHand: newAiHand, deck: state.deck, currentPlayer: 'player', stats: { ...state.stats, aiMoves: state.stats.aiMoves + 1, turnsElapsed: state.stats.turnsElapsed + 1 } };
          }
          return { ...state, currentPlayer: 'player' };
        }

        const card = move.card;
        soundManager.play('aiPlay');

        const newState = { ...state };
        newState.aiHand = state.aiHand.filter(c => c.id !== card.id);
        newState.discardPile = [...state.discardPile, card];
        newState.topCard = card;
        newState.lastPlayedCard = card;
        newState.lastPlayedBy = 'ai';
        newState.stats = { ...state.stats, aiMoves: state.stats.aiMoves + 1, aiCardsPlayed: state.stats.aiCardsPlayed + 1, turnsElapsed: state.stats.turnsElapsed + 1 };

        if (card.specialType === ACTION_TYPES.DRAW_TWO) {
          const drawCount = 2;
          const newCards = newState.deck.splice(0, drawCount);
          newState.playerHand = [...newState.playerHand, ...newCards];
          newState.floatingText = `+${drawCount}`;
          soundManager.play('special');
          setTimeout(() => setGameState(s => s ? { ...s, floatingText: null } : null), 800);
          newState.currentPlayer = 'player';
          newState.activeColor = card.color || state.activeColor;
          return newState;
        }

        if (card.specialType === CONTROL_TYPES.DRAW_FOUR) {
          const drawCount = 4;
          const newCards = newState.deck.splice(0, drawCount);
          newState.playerHand = [...newState.playerHand, ...newCards];
          newState.floatingText = `+${drawCount}`;
          soundManager.play('special');
          setTimeout(() => setGameState(s => s ? { ...s, floatingText: null } : null), 800);
          newState.currentPlayer = 'player';
          newState.activeColor = newState.aiHand.length > 0 ? pickBestColor(newState.aiHand) : state.activeColor;
          return newState;
        }

        if (card.specialType === ACTION_TYPES.SKIP) {
          newState.floatingText = 'SKIP!';
          soundManager.play('skip');
          setTimeout(() => setGameState(s => s ? { ...s, floatingText: null } : null), 800);
          if (newState.aiHand.length === 0) {
            newState.gameOver = true;
            newState.winner = 'ai';
            soundManager.play('lose');
            setTimeout(() => setScreen('end'), 1000);
          } else {
            // SKIP in 2-player = player's turn is skipped, AI plays again
            newState.currentPlayer = 'ai';
            aiSkipRef.current = true;
          }
          newState.activeColor = card.color || state.activeColor;
          return newState;
        }

        if (card.specialType === CONTROL_TYPES.CLONE) {
          soundManager.play('special');
        }

        if (card.specialType === CONTROL_TYPES.RANDOMIZE) {
          soundManager.play('special');
        }

        if (card.specialType === CONTROL_TYPES.COLOR_CHANGE) {
          newState.activeColor = newState.aiHand.length > 0 ? pickBestColor(newState.aiHand) : state.activeColor;
        }

        if (card.specialType === STRATEGY_TYPES.SHIELD) {
          soundManager.play('shield');
          newState.effects = { ...newState.effects, shieldActive: true };
        }

        if (newState.aiHand.length === 0) {
          newState.gameOver = true;
          newState.winner = 'ai';
          soundManager.play('lose');
          setTimeout(() => setScreen('end'), 1000);
        } else {
          newState.currentPlayer = 'player';
        }

        if (!newState.activeColor || (card.color && card.type !== CARD_TYPES.CONTROL)) {
          newState.activeColor = card.color || state.activeColor;
        }
        return newState;
      });

      setAiThinking(false);
      setAiReasoning(aiRef.current?.getReasoning() || null);
    }, 600);
  }, [gameState]);

  const handlePlayCard = useCallback((card) => {
    if (!gameState || gameState.currentPlayer !== 'player' || aiThinking) return;

    const validMoves = getValidMoves(gameState.playerHand, gameState.topCard, gameState.activeColor);
    if (!validMoves.some(m => m.id === card.id)) {
      soundManager.play('invalid');
      return;
    }

    soundManager.play('play');

    setGameState(prev => {
      const newState = { ...prev };
      newState.playerHand = prev.playerHand.filter(c => c.id !== card.id);
      newState.discardPile = [...prev.discardPile, card];
      newState.topCard = card;
      newState.lastPlayedCard = card;
      newState.lastPlayedBy = 'player';
      newState.stats = { ...prev.stats, playerMoves: prev.stats.playerMoves + 1, playerCardsPlayed: prev.stats.playerCardsPlayed + 1, turnsElapsed: prev.stats.turnsElapsed + 1 };

      if (card.type === CARD_TYPES.CONTROL && card.specialType === CONTROL_TYPES.COLOR_CHANGE) {
        setPendingColorCard(card);
        setShowColorPicker(true);
        return { ...newState, activeColor: prev.activeColor };
      }

      if (card.type === CARD_TYPES.CONTROL && card.specialType === CONTROL_TYPES.DRAW_FOUR) {
        // Show color picker — the draw happens in handleColorSelect
        setPendingColorCard(card);
        setShowColorPicker(true);
        return { ...newState, activeColor: prev.activeColor };
      }

      if (card.specialType === ACTION_TYPES.DRAW_TWO) {
        const drawCount = 2;
        const newCards = newState.deck.splice(0, drawCount);
        newState.aiHand = [...newState.aiHand, ...newCards];
        newState.floatingText = `+${drawCount}`;
        soundManager.play('special');
        setTimeout(() => setGameState(s => s ? { ...s, floatingText: null } : null), 800);
      }

      if (card.specialType === ACTION_TYPES.SKIP) {
        newState.floatingText = 'SKIP!';
        soundManager.play('skip');
        setTimeout(() => setGameState(s => s ? { ...s, floatingText: null } : null), 800);
        if (newState.playerHand.length === 0) {
          newState.gameOver = true;
          newState.winner = 'player';
          soundManager.play('win');
          setTimeout(() => setScreen('end'), 1000);
        }
        // SKIP in 2-player = AI's turn is skipped, player plays again
        newState.currentPlayer = 'player';
        newState.skipPlayed = true;
        return { ...newState, activeColor: card.color || prev.activeColor };
      }

      if (card.specialType === ACTION_TYPES.REVERSE) {
        soundManager.play('special');
      }

      if (newState.playerHand.length === 0) {
        newState.gameOver = true;
        newState.winner = 'player';
        soundManager.play('win');
        setTimeout(() => setScreen('end'), 1000);
      } else {
        newState.currentPlayer = 'ai';
        newState.activeColor = card.color || prev.activeColor;
      }

      return newState;
    });

    // Don't trigger AI turn if player played SKIP (AI's turn was skipped)
    const isSkipCard = card.specialType === ACTION_TYPES.SKIP;
    if (!isSkipCard && (card.type !== CARD_TYPES.CONTROL || card.specialType !== CONTROL_TYPES.COLOR_CHANGE)) {
      setTimeout(() => executeAITurn(), 400);
    }
  }, [gameState, aiThinking, executeAITurn]);

  const handleColorSelect = useCallback((color) => {
    setShowColorPicker(false);
    setGameState(prev => {
      if (!prev) return prev;
      const newState = { ...prev, activeColor: color };

      if (pendingColorCard?.specialType === CONTROL_TYPES.DRAW_FOUR) {
        const drawCount = 4;
        const newCards = newState.deck.splice(0, drawCount);
        newState.aiHand = [...newState.aiHand, ...newCards];
        newState.floatingText = `+${drawCount}`;
        soundManager.play('special');
        setTimeout(() => setGameState(s => s ? { ...s, floatingText: null } : null), 800);
      }

      if (newState.playerHand.length === 0) {
        newState.gameOver = true;
        newState.winner = 'player';
        soundManager.play('win');
        setTimeout(() => setScreen('end'), 1000);
      } else {
        newState.currentPlayer = 'ai';
      }
      return newState;
    });
    setPendingColorCard(null);
    setTimeout(() => executeAITurn(), 400);
  }, [pendingColorCard, executeAITurn]);

  const handleDraw = useCallback(() => {
    if (!gameState || gameState.currentPlayer !== 'player') return;

    soundManager.play('draw');
    setGameState(prev => {
      const state = reshuffleDeck(prev);
      if (!state || state.deck.length === 0) return prev;
      const drawnCard = state.deck.shift();
      return {
        ...state,
        playerHand: [...state.playerHand, drawnCard],
        deck: state.deck,
        currentPlayer: 'ai',
        stats: { ...state.stats, playerMoves: state.stats.playerMoves + 1, turnsElapsed: state.stats.turnsElapsed + 1 }
      };
    });

    setTimeout(() => executeAITurn(), 400);
  }, [gameState, executeAITurn]);

  const restartGame = useCallback(() => {
    setScreen('start');
    setGameState(null);
    setAiThinking(false);
    setAiReasoning(null);
    setSettingsOpen(false);
    setReasoningOpen(false);
  }, []);

  const toggleSound = useCallback(() => {
    const enabled = soundManager.toggle();
    setSoundEnabled(enabled);
  }, []);

  useEffect(() => {
    if (screen === 'end' && gameState) {
      if (gameState.winner === 'player') {
        soundManager.play('win');
      } else {
        soundManager.play('lose');
      }
    }
  }, [screen, gameState]);

  // When AI plays Skip, currentPlayer stays 'ai' — trigger extra turn
  useEffect(() => {
    if (screen !== 'game' || !gameState || gameState.gameOver) return;
    if (gameState.currentPlayer === 'ai' && !aiThinking && aiSkipRef.current) {
      aiSkipRef.current = false;
      setTimeout(() => executeAITurn(), 800);
    }
  }, [gameState?.currentPlayer, aiThinking, screen, executeAITurn]);

  // START SCREEN
  if (screen === 'start') {
    return <StartScreen onStart={startGame} />;
  }

  // END SCREEN
  if (screen === 'end' && gameState) {
    return <EndScreen winner={gameState.winner} stats={gameState.stats} onRestart={restartGame} />;
  }

  if (!gameState) return null;

  const validMoves = gameState.currentPlayer === 'player' ? getValidMoves(gameState.playerHand, gameState.topCard, gameState.activeColor) : [];
  const topCardInfo = gameState.topCard;

  return (
    <div className="game-container">
      {/* Background */}
      <Background />

      {/* Credits Bar */}
      <div style={{
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        padding: '8px 16px',
        background: 'rgba(61, 30, 22, 0.85)',
        backdropFilter: 'blur(10px)',
        borderRadius: '8px',
        border: '1px solid rgba(176, 136, 212, 0.3)',
        zIndex: 100,
        fontFamily: 'var(--font-body)',
        fontSize: '11px',
        fontWeight: 600,
        color: '#D4B8A8',
        letterSpacing: '0.5px',
      }}>
        Made By : Anya Kumar, M. Dharni, Soumya Bhatia
      </div>

      {/* Leave Game button */}
      <button className="leave-btn" onClick={restartGame} id="leave-game">
        ← LEAVE GAME
      </button>

      {/* Settings */}
      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(!settingsOpen)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onRestart={restartGame}
        onLeave={restartGame}
      />

      {/* Spectator Panel */}
      <SpectatorPanel />

      {/* AI Reasoning Panel */}
      <AIReasoningPanel
        reasoning={aiReasoning}
        isThinking={aiThinking}
        difficulty={gameState.difficulty}
        isOpen={reasoningOpen}
        onToggle={() => setReasoningOpen(!reasoningOpen)}
      />

      {/* AI Hand (top) */}
      <AIHand
        hand={gameState.aiHand}
        isThinking={aiThinking}
        isActive={gameState.currentPlayer === 'ai'}
      />

      {/* Game Board (circular table) */}
      <GameBoard
        deck={gameState.deck}
        topCard={gameState.topCard}
        activeColor={gameState.activeColor}
        onDraw={handleDraw}
        isPlayerTurn={gameState.currentPlayer === 'player'}
        lastPlayedCard={gameState.lastPlayedCard}
        lastPlayedBy={gameState.lastPlayedBy}
        floatingText={gameState.floatingText}
        aiThinking={aiThinking}
        onColorSelect={handleColorSelect}
        showColorPicker={showColorPicker}
      />

      {/* Match info bar */}
      <AnimatePresence mode="wait">
        <motion.div
          key={gameState.currentPlayer}
          className={`match-info`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {gameState.currentPlayer === 'player' ? (
            <>
              <span className="match-info-icon">🎯</span>
              <span style={{ color: 'var(--btn-teal)' }}>YOUR TURN</span>
              <span style={{ opacity: 0.6 }}>•</span>
              <span className="match-info-value">{validMoves.length} valid moves</span>
            </>
          ) : (
            <>
              <span className="match-info-icon">🤖</span>
              <span style={{ color: 'var(--card-orange)' }}>AI'S TURN</span>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Player Hand (bottom) */}
      <PlayerHand
        hand={gameState.playerHand}
        topCard={gameState.topCard}
        activeColor={gameState.activeColor}
        onPlayCard={handlePlayCard}
        isPlayerTurn={gameState.currentPlayer === 'player'}
        getValidMoves={getValidMoves}
      />

      {/* Player Avatar */}
      <div style={{
        position: 'absolute',
        bottom: '8px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 35,
      }}>
        <PlayerAvatar
          emoji="🦊"
          name="You"
          isActive={gameState.currentPlayer === 'player'}
          cardCount={gameState.playerHand.length}
        />
      </div>
    </div>
  );
}

export default App;
