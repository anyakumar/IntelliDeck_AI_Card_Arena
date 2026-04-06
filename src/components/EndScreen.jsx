import { motion } from 'framer-motion';
import { soundManager } from '../utils/soundManager';
import Background from './Background';

const EndScreen = ({ winner, stats, onRestart }) => {
  const isWin = winner === 'player';

  const confettiColors = ['#E8695A', '#5BBFB5', '#F4C542', '#7BC67E', '#B088D4', '#E8935A'];

  return (
    <motion.div
      className="end-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Background />

      {/* Confetti / particles */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 12 }}>
        {Array.from({ length: isWin ? 50 : 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="confetti-piece"
            style={{
              left: `${Math.random() * 100}%`,
              top: '-5%',
              backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
              width: `${6 + Math.random() * 8}px`,
              height: `${6 + Math.random() * 8}px`,
              borderRadius: Math.random() > 0.5 ? '50%' : '2px',
              opacity: isWin ? 0.9 : 0.4,
            }}
            animate={{
              y: ['0vh', '110vh'],
              x: [0, (Math.random() - 0.5) * 200],
              rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
            }}
            transition={{
              duration: 2.5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Floating cards decoration */}
      {[
        { x: '8%', y: '15%', rot: -20, color: '#E8695A', val: '🎉', delay: 0 },
        { x: '85%', y: '12%', rot: 15, color: '#5BBFB5', val: '⭐', delay: 0.3 },
        { x: '12%', y: '70%', rot: -10, color: '#F4C542', val: '✨', delay: 0.6 },
        { x: '82%', y: '65%', rot: 12, color: '#7BC67E', val: '🃏', delay: 0.9 },
      ].map((c, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: c.x,
            top: c.y,
            zIndex: 13,
            pointerEvents: 'none',
          }}
          animate={{
            y: [0, -10, 0],
            rotate: [c.rot, c.rot + 5, c.rot],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: c.delay,
            ease: 'easeInOut',
          }}
        >
          <div style={{
            width: '50px',
            height: '72px',
            borderRadius: '10px',
            border: '3px solid rgba(255,255,255,0.3)',
            background: c.color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 6px 20px rgba(61,30,22,0.25)',
            fontSize: '22px',
          }}>
            {c.val}
          </div>
        </motion.div>
      ))}

      {/* Content */}
      <div className="end-content" style={{ zIndex: 15 }}>
        <motion.div
          initial={{ scale: 0.5, opacity: 0, y: -30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <div className="end-emoji">{isWin ? '🏆' : '🤖'}</div>
          <motion.h1
            className="end-title"
            animate={isWin ? {
              textShadow: [
                '0 3px 8px rgba(0,0,0,0.3)',
                '0 3px 20px rgba(244,197,66,0.5)',
                '0 3px 8px rgba(0,0,0,0.3)',
              ],
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {isWin ? 'VICTORY!' : 'AI WINS'}
          </motion.h1>
          <p className="end-subtitle">{isWin ? 'You outsmarted the AI! 🎉' : 'The machine prevailed 🤖'}</p>
        </motion.div>

        {/* Mascot reaction */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          style={{
            fontSize: '50px',
            lineHeight: 1,
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
          }}
        >
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, -5, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            {isWin ? '🦊' : '😿'}
          </motion.div>
        </motion.div>

        <motion.div
          className="stats-card"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="stats-title">Game Stats</h3>
          <div className="stats-grid">
            <div>
              <div className="stat-label">Your Moves</div>
              <div className="stat-value">{stats.playerMoves}</div>
            </div>
            <div>
              <div className="stat-label">AI Moves</div>
              <div className="stat-value">{stats.aiMoves}</div>
            </div>
            <div>
              <div className="stat-label">Cards Played</div>
              <div className="stat-value">{stats.playerCardsPlayed}</div>
            </div>
            <div>
              <div className="stat-label">AI Cards Played</div>
              <div className="stat-value">{stats.aiCardsPlayed}</div>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <div className="stat-label">Total Turns</div>
              <div className="stat-value">{stats.turnsElapsed}</div>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <div className="stat-label">Efficiency</div>
              <div className="stat-value">
                {stats.playerCardsPlayed > 0
                  ? `${((stats.playerCardsPlayed / (stats.playerCardsPlayed + stats.playerMoves)) * 100).toFixed(1)}%`
                  : 'N/A'}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.button
          className="btn btn-lg btn-teal"
          whileHover={{ scale: 1.08, boxShadow: '0 12px 36px rgba(91,191,181,0.5)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            soundManager.play('play');
            onRestart();
          }}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          id="play-again-button"
        >
          🎮 PLAY AGAIN
        </motion.button>
      </div>
    </motion.div>
  );
};

export default EndScreen;
