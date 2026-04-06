import { motion } from 'framer-motion';
import Card from './Card';
import PlayerAvatar from './PlayerAvatar';

const AIHand = ({ hand, isThinking = false, isActive = false }) => {
  const displayCount = Math.min(hand.length, 10);

  return (
    <div className="ai-hand-wrapper">
      <PlayerAvatar
        emoji="🤖"
        name="IntelliDeck AI"
        isActive={isActive}
        isThinking={isThinking}
        cardCount={hand.length}
      />

      <div className="ai-hand-cards">
        {Array.from({ length: displayCount }).map((_, index) => {
          const totalCards = displayCount;
          const rotation = totalCards > 1
            ? ((index - (totalCards - 1) / 2) / ((totalCards - 1) || 1)) * 20
            : 0;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              style={{
                marginLeft: index === 0 ? 0 : '-28px',
                zIndex: index,
                transform: `rotate(${rotation}deg)`,
                transformOrigin: 'bottom center',
              }}
            >
              <Card faceDown small />
            </motion.div>
          );
        })}
        {hand.length > 10 && (
          <div style={{
            marginLeft: '8px',
            fontFamily: 'var(--font-display)',
            fontSize: '12px',
            color: 'var(--btn-cream)',
            textShadow: '0 1px 3px rgba(0,0,0,0.3)',
          }}>
            +{hand.length - 10}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIHand;
