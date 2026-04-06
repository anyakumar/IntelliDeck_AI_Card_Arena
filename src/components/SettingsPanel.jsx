import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundManager } from '../utils/soundManager';

const SettingsPanel = memo(({ 
  isOpen, 
  onClose, 
  soundEnabled, 
  onToggleSound, 
  onRestart, 
  onLeave 
}) => {
  return (
    <>
      <motion.button
        className="settings-btn"
        onClick={onClose}
        whileHover={{ rotate: 45, scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Settings"
        id="settings-button"
      >
        ⚙
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="settings-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            <motion.div
              className="settings-modal"
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="settings-title">Settings</h2>

              <div className="settings-item">
                <span>🔊 Sound</span>
                <button
                  className={`settings-toggle ${soundEnabled ? 'active' : ''}`}
                  onClick={() => {
                    soundManager.play('buttonClick');
                    onToggleSound();
                  }}
                  id="sound-toggle"
                />
              </div>

              <div className="settings-item">
                <span>🔄 Restart</span>
                <motion.button
                  className="btn btn-sm btn-teal"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    soundManager.play('buttonClick');
                    onRestart();
                  }}
                  id="restart-button"
                >
                  Restart
                </motion.button>
              </div>

              <div className="settings-item">
                <span>🚪 Leave</span>
                <motion.button
                  className="btn btn-sm btn-danger"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    soundManager.play('buttonClick');
                    onLeave();
                  }}
                  id="leave-button"
                >
                  Exit
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

SettingsPanel.displayName = 'SettingsPanel';
export default SettingsPanel;
