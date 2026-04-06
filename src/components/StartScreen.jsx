import { useState } from 'react';
import { motion } from 'framer-motion';
import Background from './Background';
import { soundManager } from '../utils/soundManager';

const FloatingCard = ({ color, value, delay, x, y, rotation }) => (
  <motion.div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      zIndex: 5,
      pointerEvents: 'none',
    }}
    animate={{
      y: [0, -12, 0, -8, 0],
      rotate: [rotation, rotation + 5, rotation - 3, rotation + 2, rotation],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      delay,
      ease: 'easeInOut',
    }}
  >
    <div style={{
      width: '60px',
      height: '86px',
      borderRadius: '12px',
      border: '3px solid rgba(255,255,255,0.35)',
      background: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 6px 20px rgba(61,30,22,0.25)',
      fontFamily: 'var(--font-display)',
      fontSize: '24px',
      color: 'white',
      textShadow: '0 2px 4px rgba(0,0,0,0.2)',
      transform: `rotate(${rotation}deg)`,
    }}>
      {value}
    </div>
  </motion.div>
);

const StartScreen = ({ onStart }) => {
  const [difficulty, setDifficulty] = useState('medium');
  const [selectedBg, setSelectedBg] = useState(0);
  const [selectedCardback, setSelectedCardback] = useState(0);

  const difficulties = [
    { id: 'easy', label: '😊', desc: 'Easy' },
    { id: 'medium', label: '🧠', desc: 'Medium' },
    { id: 'hard', label: '🔥', desc: 'Hard' },
  ];

  return (
    <div className="start-screen">
      <Background />

      {/* Floating decorative cards scattered around */}
      <FloatingCard color="linear-gradient(145deg, #F28B7D, #E8695A)" value="7" delay={0} x="5%" y="25%" rotation={-15} />
      <FloatingCard color="linear-gradient(145deg, #7DD4CB, #5BBFB5)" value="3" delay={0.5} x="88%" y="20%" rotation={12} />
      <FloatingCard color="linear-gradient(145deg, #F8D86A, #F4C542)" value="5" delay={1} x="10%" y="60%" rotation={-8} />
      <FloatingCard color="linear-gradient(145deg, #9FD8A1, #7BC67E)" value="2" delay={1.5} x="85%" y="55%" rotation={18} />
      <FloatingCard color="linear-gradient(145deg, #C9A8E4, #B088D4)" value="✦" delay={0.8} x="15%" y="40%" rotation={-20} />
      <FloatingCard color="linear-gradient(145deg, #F2AE81, #E8935A)" value="9" delay={1.2} x="80%" y="38%" rotation={10} />

      {/* Cute mascot character */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '8%',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 6,
          textAlign: 'center',
          pointerEvents: 'none',
        }}
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div style={{
          fontSize: '48px',
          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
          lineHeight: 1,
        }}>
          🦊
        </div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '10px',
          color: 'var(--btn-cream)',
          textShadow: '0 1px 3px rgba(0,0,0,0.3)',
          marginTop: '4px',
          letterSpacing: '1px',
        }}>
          READY TO PLAY!
        </div>
      </motion.div>

      {/* Circular table */}
      <div className="game-table-wrapper">
        <div className="game-table">
          {/* Decorative symbols */}
          {['⟡', '◈', '⟡', '◈', '⟡', '◈', '⟡', '◈'].map((sym, i) => (
            <div key={i} className="table-symbol">{sym}</div>
          ))}

          {/* Start content inside the table */}
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
          }}>
            {/* Title */}
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
              style={{ textAlign: 'center', marginBottom: '8px' }}
            >
              <h1 id="game-title" style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(28px, 5vmin, 42px)',
                color: 'var(--btn-cream)',
                textShadow: '0 3px 8px rgba(0,0,0,0.3), 0 0 20px rgba(255,200,100,0.15)',
                lineHeight: 1.1,
              }}>
                INTELLIDECK
              </h1>
              <motion.p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'rgba(255,243,224,0.7)',
                  marginTop: '4px',
                  letterSpacing: '3px',
                }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                AI CARD ARENA
              </motion.p>
            </motion.div>

            {/* Main buttons */}
            <motion.div
              className="start-buttons"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}
            >
              <motion.button
                className="btn btn-teal"
                style={{
                  padding: 'clamp(16px, 2.5vmin, 24px) clamp(40px, 6vmin, 64px)',
                  fontSize: 'clamp(18px, 3vmin, 28px)',
                  lineHeight: 1.2,
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  minWidth: '200px',
                }}
                whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(91,191,181,0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  soundManager.init();
                  soundManager.play('play');
                  onStart(difficulty);
                }}
                id="start-button"
              >
                START NOW!
                <div style={{
                  fontSize: '12px',
                  marginTop: '6px',
                  opacity: 0.8,
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700,
                }}>
                  🤖 vs AI • 2 Players
                </div>
              </motion.button>
            </motion.div>

            {/* Difficulty selector */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.45 }}
              style={{ display: 'flex', gap: '8px', marginTop: '8px' }}
            >
              {difficulties.map((diff) => (
                <motion.button
                  key={diff.id}
                  style={{
                    background: difficulty === diff.id
                      ? 'rgba(91, 191, 181, 0.35)'
                      : 'rgba(255,255,255,0.1)',
                    border: difficulty === diff.id
                      ? '2px solid var(--btn-teal)'
                      : '2px solid rgba(255,255,255,0.15)',
                    borderRadius: '12px',
                    padding: '6px 14px',
                    cursor: 'pointer',
                    color: 'var(--btn-cream)',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 700,
                    fontSize: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.2s',
                    backdropFilter: 'blur(4px)',
                  }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setDifficulty(diff.id);
                    soundManager.play('hover');
                  }}
                >
                  <span>{diff.label}</span>
                  <span>{diff.desc}</span>
                </motion.button>
              ))}
            </motion.div>

            {/* Customization */}
            <motion.div
              className="start-customization"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              <div className="customize-group">
                <span className="customize-label">Background:</span>
                <div className="customize-options">
                  {[
                    'linear-gradient(135deg, #E8935A, #7BC67E)',
                    'linear-gradient(135deg, #E8695A, #5BBFB5)',
                  ].map((bg, i) => (
                    <motion.div
                      key={i}
                      className={`customize-thumb ${selectedBg === i ? 'selected' : ''}`}
                      style={{ background: bg }}
                      onClick={() => {
                        setSelectedBg(i);
                        soundManager.play('hover');
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    />
                  ))}
                </div>
              </div>

              <div className="customize-group">
                <span className="customize-label">Cardback:</span>
                <div className="customize-options">
                  {[
                    'linear-gradient(135deg, #D4553A, #C94E3F)',
                    'linear-gradient(135deg, #5BBFB5, #F4C542)',
                  ].map((bg, i) => (
                    <motion.div
                      key={i}
                      className={`customize-thumb ${selectedCardback === i ? 'selected' : ''}`}
                      style={{
                        background: bg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-display)',
                        fontSize: '9px',
                        color: 'rgba(255,255,255,0.7)',
                      }}
                      onClick={() => {
                        setSelectedCardback(i);
                        soundManager.play('hover');
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {i === 0 ? 'ND' : '✦'}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Fun tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '11px',
                fontWeight: 600,
                color: 'rgba(255,243,224,0.5)',
                marginTop: '8px',
                textAlign: 'center',
              }}
            >
              Match cards by color or type • Outsmart the AI! 🧠
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartScreen;
