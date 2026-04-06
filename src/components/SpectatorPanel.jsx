import { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PlayerAvatar from './PlayerAvatar';

const SpectatorPanel = memo(() => {
  const [isOpen, setIsOpen] = useState(false);

  const spectators = [
    { emoji: '🐱', name: 'Cat' },
    { emoji: '🐸', name: 'Frog' },
    { emoji: '🦉', name: 'Owl' },
    { emoji: '🐧', name: 'Peng' },
  ];

  return (
    <div className="spectator-panel">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="spectator-content"
            initial={{ width: 0, opacity: 0, padding: '16px 0' }}
            animate={{ width: 64, opacity: 1, padding: '16px 10px' }}
            exit={{ width: 0, opacity: 0, padding: '16px 0' }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="spectator-icon">👁️</div>
            {spectators.map((s, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <PlayerAvatar
                  emoji={s.emoji}
                  name={s.name}
                  small
                  showCardCount={false}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        className="spectator-toggle"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? '◀' : '▶'}
      </motion.button>
    </div>
  );
});

SpectatorPanel.displayName = 'SpectatorPanel';
export default SpectatorPanel;
