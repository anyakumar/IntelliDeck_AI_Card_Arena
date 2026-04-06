import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from './Card';
import { COLOR_MAP } from '../utils/gameLogic';
import { soundManager } from '../utils/soundManager';

const TABLE_SYMBOLS = ['⟡', '◈', '⟡', '◈', '⟡', '◈', '⟡', '◈'];

const CARD_EMOJIS = ['🃏', '🎴', '🃏', '🎴'];

const GameBoard = ({
  deck,
  topCard,
  activeColor,
  onDraw,
  isPlayerTurn,
  lastPlayedCard,
  floatingText,
  aiThinking,
  onColorSelect,
  showColorPicker,
}) => {
  const [isDrawing, setIsDrawing] = useState(false);

  const handleDraw = () => {
    if (isDrawing || !isPlayerTurn) return;
    setIsDrawing(true);
    soundManager.play('draw');
    onDraw();
    setTimeout(() => setIsDrawing(false), 500);
  };

  const colorInfo = COLOR_MAP[activeColor] || COLOR_MAP.blue;

  return (
    <div className="game-table-wrapper">
      <div className="game-table" style={{
        borderColor: colorInfo.hex,
        transition: 'border-color 0.5s ease',
      }}>
        {/* Decorative symbols on border */}
        {TABLE_SYMBOLS.map((sym, i) => (
          <div key={i} className="table-symbol">{sym}</div>
        ))}

        {/* Small decorative card icons in corners of table */}
        {CARD_EMOJIS.map((emoji, i) => (
          <div
            key={`deco-${i}`}
            style={{
              position: 'absolute',
              fontSize: '14px',
              opacity: 0.15,
              transform: `rotate(${i * 90 + 45}deg)`,
              top: i < 2 ? '15%' : '75%',
              left: i % 2 === 0 ? '12%' : '80%',
              pointerEvents: 'none',
            }}
          >
            {emoji}
          </div>
        ))}

        {/* Center card area */}
        <div className="table-center">
          {/* Draw pile */}
          <motion.div
            className="draw-pile"
            onClick={handleDraw}
            whileHover={isPlayerTurn ? { scale: 1.05, y: -3 } : {}}
            whileTap={isPlayerTurn ? { scale: 0.96 } : {}}
            style={{
              opacity: isPlayerTurn ? 1 : 0.7,
              cursor: isPlayerTurn ? 'pointer' : 'default',
            }}
          >
            <div className="draw-pile-card" />
            <div className="draw-pile-card" />
            <div className="draw-pile-card" />
            <div className="draw-pile-top">
              <div className="draw-pile-logo">
                ND
                <span>DECK</span>
              </div>
            </div>
            <div className="draw-pile-count">{deck.length}</div>
            {isPlayerTurn && (
              <motion.div
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: '10px',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700,
                  color: 'var(--btn-cream)',
                  opacity: 0.6,
                  whiteSpace: 'nowrap',
                  textShadow: '0 1px 3px rgba(0,0,0,0.3)',
                }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                TAP TO DRAW
              </motion.div>
            )}
          </motion.div>

          {/* Discard pile */}
          <div className="discard-pile">
            <div className="discard-pile-plate" style={{
              borderColor: colorInfo.hex + '60',
              boxShadow: `0 0 20px ${colorInfo.hex}25, inset 0 0 10px ${colorInfo.hex}10`,
            }} />
            <AnimatePresence mode="wait">
              <motion.div
                key={topCard?.id || 'empty'}
                initial={{ scale: 0.5, opacity: 0, rotate: -15, y: -60 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  rotate: lastPlayedCard ? [0, 3, -2, 0] : 0,
                  y: 0,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 20,
                  rotate: { duration: 0.5 }
                }}
                style={{ position: 'absolute', top: 0, left: 0 }}
              >
                <Card card={topCard} isPlayable={false} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Active color indicator */}
        <motion.div
          key={activeColor}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(0,0,0,0.35)',
            borderRadius: '20px',
            padding: '4px 12px',
            backdropFilter: 'blur(4px)',
            zIndex: 5,
          }}
        >
          <motion.div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: colorInfo.hex,
              border: '2px solid rgba(255,255,255,0.4)',
            }}
            animate={{
              boxShadow: [
                `0 0 4px ${colorInfo.hex}60`,
                `0 0 12px ${colorInfo.hex}80`,
                `0 0 4px ${colorInfo.hex}60`,
              ],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: '10px',
            color: 'var(--btn-cream)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}>
            {activeColor}
          </span>
        </motion.div>

        {/* Floating text effects */}
        <AnimatePresence>
          {floatingText && (
            <motion.div
              className="floating-text"
              initial={{ y: 0, opacity: 1, scale: 0.5 }}
              animate={{ y: -80, opacity: 0, scale: 1.6 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              style={{ top: '30%' }}
            >
              {floatingText}
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI thinking indicator */}
        {aiThinking && (
          <motion.div
            style={{
              position: 'absolute',
              top: '18%',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 20,
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="thinking-dots">
              <div className="thinking-dot" />
              <div className="thinking-dot" />
              <div className="thinking-dot" />
              <span style={{
                marginLeft: '8px',
                fontFamily: 'var(--font-display)',
                fontSize: '12px',
                color: 'var(--btn-cream)',
                textShadow: '0 1px 3px rgba(0,0,0,0.3)',
              }}>
                AI Thinking
              </span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Color Picker Overlay */}
      <AnimatePresence>
        {showColorPicker && (
          <motion.div
            className="color-picker-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.h2
              className="color-picker-title"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              Choose Color ✨
            </motion.h2>
            <div className="color-picker-options">
              {['red', 'blue', 'green', 'yellow'].map((color, i) => (
                <motion.button
                  key={color}
                  className="color-picker-btn"
                  style={{ backgroundColor: COLOR_MAP[color]?.hex }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.08, type: 'spring', stiffness: 300 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    soundManager.play('colorChange');
                    onColorSelect(color);
                  }}
                  id={`color-pick-${color}`}
                >
                  <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '10px', color: 'white', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
                    {color.charAt(0).toUpperCase() + color.slice(1)}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GameBoard;
