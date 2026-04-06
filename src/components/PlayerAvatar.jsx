import { memo } from 'react';

const PlayerAvatar = memo(({ 
  emoji = '🦊', 
  name = 'Player', 
  isActive = false, 
  isThinking = false, 
  cardCount = 0,
  small = false,
  showCardCount = true,
}) => {
  const statusClass = isThinking ? 'thinking' : isActive ? 'online' : 'waiting';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
      <div className={small ? 'avatar avatar-sm' : 'avatar'}>
        <div className={`avatar-ring ${isActive ? 'active' : ''}`}>
          <div className="avatar-face">{emoji}</div>
        </div>
        <div className={`avatar-status ${statusClass}`} />
        {showCardCount && cardCount > 0 && (
          <div className="avatar-card-count">{cardCount}</div>
        )}
      </div>
      <div className="avatar-name">{name}</div>
    </div>
  );
});

PlayerAvatar.displayName = 'PlayerAvatar';
export default PlayerAvatar;
