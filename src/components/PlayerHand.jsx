import { motion } from 'framer-motion';
import Card from './Card';
import { soundManager } from '../utils/soundManager';

const PlayerHand = ({ hand, topCard, activeColor, onPlayCard, isPlayerTurn, getValidMoves }) => {
  const validMoves = isPlayerTurn ? getValidMoves(hand, topCard, activeColor) : [];

  return (
    <div className="player-hand-wrapper">
      {hand.map((card, index) => {
        const isPlayable = isPlayerTurn && validMoves.some(m => m.id === card.id);
        const totalCards = hand.length;

        // Fan curve calculations
        const maxSpread = 25; // max rotation degrees across the arc
        const spreadAngle = Math.min(maxSpread, totalCards * 2.5);
        const rotation = totalCards > 1
          ? ((index - (totalCards - 1) / 2) / ((totalCards - 1) || 1)) * spreadAngle
          : 0;

        // Y offset for arc shape (cards at edges are higher)
        const normalizedPos = (index - (totalCards - 1) / 2) / Math.max((totalCards - 1) / 2, 1);
        const yOffset = Math.abs(normalizedPos) * 18;

        // Overlap
        const overlap = Math.max(0, 55 - totalCards * 2.5);

        return (
          <motion.div
            key={card.id}
            className="player-hand-card"
            style={{
              marginLeft: index === 0 ? 0 : `-${overlap}px`,
              zIndex: index,
              marginBottom: `${yOffset}px`,
              transformOrigin: 'bottom center',
            }}
            animate={{
              rotate: rotation,
            }}
            whileHover={isPlayable ? {
              y: -30,
              scale: 1.12,
              zIndex: 100,
              rotate: 0,
              filter: 'brightness(1.1)',
              transition: { type: 'spring', stiffness: 400, damping: 22 }
            } : {}}
            onClick={() => {
              if (isPlayable) {
                soundManager.play('play');
                onPlayCard(card);
              } else if (isPlayerTurn) {
                soundManager.play('invalid');
              }
            }}
          >
            <Card
              card={card}
              isPlayable={isPlayable}
              index={index}
              totalCards={totalCards}
            />
          </motion.div>
        );
      })}
    </div>
  );
};

export default PlayerHand;
