import { memo } from 'react';
import { motion } from 'framer-motion';
import { CARD_TYPES, TYPE_ICONS, TYPE_LABELS } from '../utils/gameLogic.js';
import { soundManager } from '../utils/soundManager.js';

const CARD_COLOR_CLASS = {
  red: 'card-red',
  blue: 'card-teal',
  green: 'card-green',
  yellow: 'card-yellow',
  purple: 'card-purple',
  orange: 'card-orange',
};

const Card = memo(({
  card,
  onClick,
  isPlayable = true,
  index = 0,
  faceDown = false,
  small = false,
  style = {},
  onHover,
}) => {
  const sizeClass = small ? 'card-sm' : '';

  if (faceDown) {
    return (
      <div
        className={`card card-facedown ${sizeClass}`}
        style={style}
      >
        <div className="card-facedown-inner">
          <div className="card-facedown-logo">
            ND
            {!small && <span style={{ display: 'block', fontSize: '8px', marginTop: '2px', opacity: 0.6 }}>NEURO<br />DECK</span>}
          </div>
        </div>
        <div className="card-shine" />
      </div>
    );
  }

  if (!card) return null;

  const colorClass = card.color ? (CARD_COLOR_CLASS[card.color] || 'card-teal') : 'card-wild';
  const playableClass = isPlayable ? 'card-playable' : 'card-dimmed';

  const cornerValue = card.type === CARD_TYPES.NUMBER
    ? card.value
    : TYPE_ICONS[card.specialType];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.25 }}
      onHoverStart={() => {
        if (isPlayable) {
          soundManager.play('hover');
          onHover?.(card);
        }
      }}
      onClick={() => {
        if (isPlayable && onClick) {
          onClick(card);
        }
      }}
      style={{ zIndex: index, cursor: isPlayable ? 'pointer' : 'default' }}
    >
      <div
        className={`card ${colorClass} ${playableClass} ${sizeClass}`}
        style={{
          ...style,
          boxShadow: isPlayable ? undefined : 'var(--shadow-card)',
        }}
      >
        <div className="card-inner">
          <span className="card-corner card-corner-tl">{cornerValue}</span>

          <div style={{ textAlign: 'center' }}>
            {card.type === CARD_TYPES.NUMBER ? (
              <div className="card-value">{card.value}</div>
            ) : (
              <div>
                <div className="card-icon">{TYPE_ICONS[card.specialType]}</div>
                <div className="card-label">
                  {TYPE_LABELS[card.specialType]?.split(' ')[0]}
                </div>
              </div>
            )}
          </div>

          <span className="card-corner card-corner-br">{cornerValue}</span>
        </div>
        <div className="card-shine" />
      </div>
    </motion.div>
  );
});

Card.displayName = 'Card';
export default Card;
