import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CARD_TYPES, TYPE_ICONS, TYPE_LABELS } from '../utils/gameLogic';

const AIReasoningPanel = ({ reasoning, isThinking, difficulty, isOpen, onToggle }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedMove, setExpandedMove] = useState(null);

  const depthMap = { easy: 2, medium: 4, hard: 6 };
  const depth = depthMap[difficulty] || 4;

  const cardColors = {
    red: '#E8695A', blue: '#5B8FE8', green: '#7BC67E',
    yellow: '#F4C542', purple: '#B088D4', orange: '#E8935A',
  };

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'state', label: '🗺 State-Space' },
    { id: 'tree', label: '🌳 Game Tree' },
    { id: 'pruning', label: '✂ α-β Pruning' },
    { id: 'utility', label: '⚖ Utility' },
    { id: 'agent', label: '🤖 Agent' },
    { id: 'moves', label: '🃏 Moves' },
  ];

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        style={{
          position: 'fixed', top: '16px', right: '16px', zIndex: 9999,
          padding: '8px 14px', background: 'rgba(61, 30, 22, 0.9)',
          backdropFilter: 'blur(10px)', borderRadius: '12px',
          border: '2px solid rgba(176, 136, 212, 0.4)',
          color: '#B088D4', fontSize: '13px', fontFamily: 'var(--font-body)',
          fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(176, 136, 212, 0.8)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(176, 136, 212, 0.4)'; e.currentTarget.style.transform = 'scale(1)'; }}
      >
        🧠 AI Brain
      </button>
    );
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab reasoning={reasoning} isThinking={isThinking} depth={depth} cardColors={cardColors} />;
      case 'state':
        return <StateSpaceTab reasoning={reasoning} cardColors={cardColors} />;
      case 'tree':
        return <GameTreeTab reasoning={reasoning} />;
      case 'pruning':
        return <PruningTab reasoning={reasoning} />;
      case 'utility':
        return <UtilityTab reasoning={reasoning} />;
      case 'agent':
        return <AgentTab reasoning={reasoning} />;
      case 'moves':
        return <MovesTab reasoning={reasoning} expandedMove={expandedMove} setExpandedMove={setExpandedMove} cardColors={cardColors} />;
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        position: 'fixed', top: '16px', right: '16px',
        width: '380px', maxHeight: '90vh', overflow: 'hidden',
        zIndex: 9999, background: 'rgba(45, 27, 20, 0.97)',
        backdropFilter: 'blur(20px)', borderRadius: '16px',
        border: '2px solid rgba(176, 136, 212, 0.3)',
        boxShadow: '0 8px 32px rgba(61, 30, 22, 0.5)',
        fontFamily: 'var(--font-body)', color: '#FFF3E0',
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Header */}
      <div style={{
        padding: '12px 16px', borderBottom: '1px solid rgba(212, 85, 58, 0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #B088D4, #5BBFB5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '12px', fontWeight: 800,
          }}>AI</div>
          <div>
            <span style={{ fontSize: '14px', fontWeight: 800 }}>AI Brain</span>
            <span style={{ fontSize: '11px', color: '#A89080', marginLeft: '8px', textTransform: 'capitalize' }}>({difficulty})</span>
          </div>
        </div>
        <button onClick={onToggle} style={{
          background: 'none', border: 'none', color: '#A89080',
          fontSize: '16px', cursor: 'pointer', padding: '4px 8px',
        }}>✕</button>
      </div>

      {/* Tab Bar */}
      <div style={{
        display: 'flex', overflowX: 'auto', borderBottom: '1px solid rgba(212, 85, 58, 0.2)',
        flexShrink: 0, gap: '2px', padding: '4px 8px',
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '6px 8px', fontSize: '10px', fontWeight: 600,
              background: activeTab === tab.id ? 'rgba(176, 136, 212, 0.2)' : 'transparent',
              border: 'none', borderRadius: '6px 6px 0 0',
              color: activeTab === tab.id ? '#B088D4' : '#A89080',
              cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.15s',
              borderBottom: activeTab === tab.id ? '2px solid #B088D4' : '2px solid transparent',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.15 }}
          >
            {renderTab()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

// ─── OVERVIEW TAB ───
function OverviewTab({ reasoning, isThinking, depth, cardColors }) {
  if (isThinking) {
    return (
      <div style={{ textAlign: 'center', padding: '20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '12px' }}>
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#5BBFB5' }}
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
        <p style={{ fontSize: '13px', color: '#5BBFB5', fontWeight: 600 }}>AI is thinking...</p>
        <p style={{ fontSize: '11px', color: '#A89080', marginTop: '4px' }}>Evaluating all possible moves</p>
      </div>
    );
  }

  if (!reasoning) {
    return <p style={{ fontSize: '12px', color: '#A89080', textAlign: 'center' }}>Play a card to see AI reasoning</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Concepts */}
      <div>
        <h3 style={sectionTitleStyle}>AI Concepts Applied</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {reasoning.conceptsList?.map((c, i) => (
            <span key={i} style={tagStyle}>{c}</span>
          ))}
        </div>
      </div>

      {/* Primary Concept */}
      {reasoning.conceptDesc && (
        <div style={infoBoxStyle}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '18px' }}>💡</span>
            <div>
              <p style={{ fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>{reasoning.concept}</p>
              <p style={{ fontSize: '11px', color: '#D4B8A8', lineHeight: 1.5 }}>{reasoning.conceptDesc}</p>
            </div>
          </div>
        </div>
      )}

      {/* Selected Card */}
      {reasoning.selectedCard && (
        <div style={highlightBoxStyle}>
          <p style={{ fontSize: '10px', color: '#B088D4', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>Selected Move</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px', height: '56px', borderRadius: '8px',
              background: cardColors[reasoning.selectedCard.color] || '#5B8FE8',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 12px ${cardColors[reasoning.selectedCard.color] || '#5B8FE8'}40`,
            }}>
              <span style={{ color: '#FFF3E0', fontWeight: 800, fontSize: '16px' }}>
                {reasoning.selectedCard.type === CARD_TYPES.NUMBER
                  ? reasoning.selectedCard.value
                  : TYPE_ICONS[reasoning.selectedCard.specialType]}
              </span>
            </div>
            <div>
              <p style={{ fontSize: '14px', fontWeight: 700 }}>
                {reasoning.selectedCard.color}{' '}
                {reasoning.selectedCard.type === CARD_TYPES.NUMBER
                  ? reasoning.selectedCard.value
                  : TYPE_LABELS[reasoning.selectedCard.specialType]}
              </p>
              <p style={{ fontSize: '12px', color: '#B088D4', fontWeight: 600 }}>Score: {reasoning.selectedScore.toFixed(1)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        {[
          { label: 'Search Depth', value: reasoning.depth || depth, color: '#FFF3E0' },
          { label: 'Nodes Explored', value: (reasoning.totalNodes || 0).toLocaleString(), color: '#FFF3E0' },
          { label: 'Branches Pruned', value: `~${(reasoning.prunedNodes || 0).toLocaleString()}`, color: '#7BC67E' },
          { label: 'Minimax Value', value: reasoning.minimaxScore?.toFixed(1) || '—', color: '#5BBFB5' },
        ].map((s, i) => (
          <div key={i} style={{ padding: '8px', background: 'rgba(90, 50, 40, 0.4)', borderRadius: '8px', textAlign: 'center' }}>
            <p style={{ fontSize: '9px', color: '#A89080', marginBottom: '2px' }}>{s.label}</p>
            <p style={{ fontSize: '13px', fontWeight: 700, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Complexity */}
      {reasoning.complexity && (
        <div style={infoBoxStyle}>
          <p style={{ fontSize: '10px', color: '#E8935A', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>Time Complexity</p>
          <div style={{ fontSize: '11px', lineHeight: 1.8 }}>
            <p><span style={{ color: '#A89080' }}>Without pruning:</span> <span style={{ color: '#E8695A' }}>{reasoning.complexity.time}</span></p>
            <p><span style={{ color: '#A89080' }}>With α-β pruning:</span> <span style={{ color: '#7BC67E' }}>{reasoning.complexity.prunedTime}</span></p>
            <p><span style={{ color: '#A89080' }}>Space:</span> <span style={{ color: '#5BBFB5' }}>{reasoning.complexity.space}</span></p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── STATE-SPACE TAB ───
function StateSpaceTab({ reasoning, cardColors }) {
  if (!reasoning) return <p style={emptyStyle}>No data yet</p>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={infoBoxStyle}>
        <p style={{ fontSize: '10px', color: '#5BBFB5', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>What is State-Space?</p>
        <p style={{ fontSize: '11px', color: '#D4B8A8', lineHeight: 1.6 }}>
          The state-space is the set of all possible configurations of the game. Each state includes both players' hands, the top card, active color, and whose turn it is. The AI searches through this space to find the best move.
        </p>
      </div>

      {/* Current State */}
      {reasoning.currentState && (
        <div style={highlightBoxStyle}>
          <p style={{ fontSize: '10px', color: '#B088D4', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>Current Game State</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {Object.entries(reasoning.currentState).map(([key, val]) => (
              <div key={key} style={{ padding: '6px 8px', background: 'rgba(90, 50, 40, 0.3)', borderRadius: '6px' }}>
                <p style={{ fontSize: '9px', color: '#A89080', textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                <p style={{ fontSize: '12px', fontWeight: 700, color: '#FFF3E0' }}>{val}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* State Space Size */}
      <div style={infoBoxStyle}>
        <p style={{ fontSize: '10px', color: '#E8935A', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>Branching Factor</p>
        <p style={{ fontSize: '24px', fontWeight: 800, color: '#E8935A', textAlign: 'center' }}>
          b = {reasoning.branchingFactor || 0}
        </p>
        <p style={{ fontSize: '11px', color: '#D4B8A8', textAlign: 'center', marginTop: '4px' }}>
          {reasoning.branchingFactor || 0} valid moves from current state
        </p>
      </div>

      {/* State Transition */}
      {reasoning.selectedCard && (
        <div style={infoBoxStyle}>
          <p style={{ fontSize: '10px', color: '#7BC67E', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>State Transition</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px' }}>
            <div style={{ padding: '6px 10px', background: 'rgba(232, 105, 90, 0.2)', borderRadius: '6px', border: '1px solid rgba(232, 105, 90, 0.3)' }}>
              <span style={{ color: '#E8695A' }}>S₀ (current)</span>
            </div>
            <span style={{ color: '#5BBFB5' }}>→ play card →</span>
            <div style={{ padding: '6px 10px', background: 'rgba(123, 198, 126, 0.2)', borderRadius: '6px', border: '1px solid rgba(123, 198, 126, 0.3)' }}>
              <span style={{ color: '#7BC67E' }}>S₁ (next)</span>
            </div>
          </div>
          <p style={{ fontSize: '10px', color: '#A89080', marginTop: '8px' }}>
            Each move transitions the game from one state to another. The AI searches for the optimal path through state-space to reach the goal state (0 cards).
          </p>
        </div>
      )}
    </div>
  );
}

// ─── GAME TREE TAB ───
function GameTreeTab({ reasoning }) {
  if (!reasoning?.gameTree) {
    return <p style={emptyStyle}>Game tree visualization not available</p>;
  }

  const { nodes, edges, totalNodes, maxDepthReached } = reasoning.gameTree;

  // Simple tree visualization
  const renderTree = () => {
    const root = nodes.find(n => n.depth === 0);
    if (!root) return null;

    const renderNode = (node, x, y, availableWidth) => {
      const children = edges.filter(e => e.from === node.id).map(e => nodes.find(n => n.id === e.to)).filter(Boolean);
      const childWidth = availableWidth / Math.max(children.length, 1);

      return (
        <div key={node.id} style={{ textAlign: 'center' }}>
          <div style={{
            display: 'inline-block', padding: '4px 8px', borderRadius: '6px',
            background: node.isMaximizing ? 'rgba(91, 191, 181, 0.2)' : 'rgba(232, 105, 90, 0.2)',
            border: `1px solid ${node.isMaximizing ? 'rgba(91, 191, 181, 0.4)' : 'rgba(232, 105, 90, 0.4)'}`,
            fontSize: '9px', fontWeight: 600, marginBottom: '4px',
            color: node.isMaximizing ? '#5BBFB5' : '#E8695A',
          }}>
            {node.isMaximizing ? '▲ MAX' : '▼ MIN'}
            <span style={{ marginLeft: '4px', color: '#FFF3E0' }}>V={node.value}</span>
          </div>
          {children.length > 0 && (
            <div style={{
              display: 'flex', justifyContent: 'center', gap: '4px',
              paddingTop: '4px', borderTop: '1px solid rgba(212, 85, 58, 0.15)',
            }}>
              {children.map(child => renderNode(child, 0, 0, childWidth))}
            </div>
          )}
        </div>
      );
    };

    return renderNode(root, 0, 0, 100);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={infoBoxStyle}>
        <p style={{ fontSize: '10px', color: '#5BBFB5', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>What is a Game Tree?</p>
        <p style={{ fontSize: '11px', color: '#D4B8A8', lineHeight: 1.6 }}>
          A game tree represents all possible sequences of moves. Each node is a game state, edges are moves. MAX nodes (▲) represent AI's turn — it tries to maximize the score. MIN nodes (▼) represent your turn — the AI assumes you'll minimize its advantage.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
        <div style={{ padding: '8px', background: 'rgba(90, 50, 40, 0.4)', borderRadius: '8px', textAlign: 'center' }}>
          <p style={{ fontSize: '9px', color: '#A89080' }}>Total Nodes</p>
          <p style={{ fontSize: '16px', fontWeight: 800, color: '#FFF3E0' }}>{totalNodes}</p>
        </div>
        <div style={{ padding: '8px', background: 'rgba(90, 50, 40, 0.4)', borderRadius: '8px', textAlign: 'center' }}>
          <p style={{ fontSize: '9px', color: '#A89080' }}>MAX Nodes</p>
          <p style={{ fontSize: '16px', fontWeight: 800, color: '#5BBFB5' }}>{nodes.filter(n => n.isMaximizing).length}</p>
        </div>
        <div style={{ padding: '8px', background: 'rgba(90, 50, 40, 0.4)', borderRadius: '8px', textAlign: 'center' }}>
          <p style={{ fontSize: '9px', color: '#A89080' }}>MIN Nodes</p>
          <p style={{ fontSize: '16px', fontWeight: 800, color: '#E8695A' }}>{nodes.filter(n => !n.isMaximizing).length}</p>
        </div>
      </div>

      {/* Tree Visualization */}
      <div style={{
        padding: '12px', background: 'rgba(61, 30, 22, 0.5)', borderRadius: '10px',
        border: '1px solid rgba(212, 85, 58, 0.15)', overflowX: 'auto',
      }}>
        {renderTree()}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', fontSize: '10px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '3px', background: 'rgba(91, 191, 181, 0.3)', border: '1px solid rgba(91, 191, 181, 0.5)' }}></span>
          MAX (AI)
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '3px', background: 'rgba(232, 105, 90, 0.3)', border: '1px solid rgba(232, 105, 90, 0.5)' }}></span>
          MIN (You)
        </span>
      </div>
    </div>
  );
}

// ─── ALPHA-BETA PRUNING TAB ───
function PruningTab({ reasoning }) {
  if (!reasoning) return <p style={emptyStyle}>No data yet</p>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={infoBoxStyle}>
        <p style={{ fontSize: '10px', color: '#5BBFB5', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>What is Alpha-Beta Pruning?</p>
        <p style={{ fontSize: '11px', color: '#D4B8A8', lineHeight: 1.6 }}>
          Alpha (α) is the best value the maximizer (AI) can guarantee. Beta (β) is the best value the minimizer (you) can guarantee. When β ≤ α, the branch is pruned — it can't affect the final decision. This cuts search time roughly in half!
        </p>
      </div>

      {/* Pruning Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        <div style={{ padding: '10px', background: 'rgba(123, 198, 126, 0.1)', borderRadius: '8px', border: '1px solid rgba(123, 198, 126, 0.3)', textAlign: 'center' }}>
          <p style={{ fontSize: '9px', color: '#A89080' }}>Branches Pruned</p>
          <p style={{ fontSize: '20px', fontWeight: 800, color: '#7BC67E' }}>{reasoning.prunedNodes || 0}</p>
        </div>
        <div style={{ padding: '10px', background: 'rgba(91, 191, 181, 0.1)', borderRadius: '8px', border: '1px solid rgba(91, 191, 181, 0.3)', textAlign: 'center' }}>
          <p style={{ fontSize: '9px', color: '#A89080' }}>Nodes Explored</p>
          <p style={{ fontSize: '20px', fontWeight: 800, color: '#5BBFB5' }}>{reasoning.totalNodes || 0}</p>
        </div>
      </div>

      {/* Efficiency */}
      {reasoning.totalNodes > 0 && reasoning.prunedNodes > 0 && (
        <div style={highlightBoxStyle}>
          <p style={{ fontSize: '10px', color: '#E8935A', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>Pruning Efficiency</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ flex: 1, height: '8px', background: 'rgba(90, 50, 40, 0.5)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{
                width: `${Math.min(100, (reasoning.prunedNodes / (reasoning.totalNodes + reasoning.prunedNodes)) * 100)}%`,
                height: '100%', background: 'linear-gradient(90deg, #7BC67E, #5BBFB5)', borderRadius: '4px',
                transition: 'width 0.5s',
              }} />
            </div>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#7BC67E' }}>
              {((reasoning.prunedNodes / (reasoning.totalNodes + reasoning.prunedNodes)) * 100).toFixed(0)}%
            </span>
          </div>
        </div>
      )}

      {/* Pruning Details */}
      {reasoning.pruningInfo && reasoning.pruningInfo.length > 0 && (
        <div>
          <p style={{ fontSize: '10px', color: '#B088D4', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>Pruned Branches</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '200px', overflowY: 'auto' }}>
            {reasoning.pruningInfo.slice(0, 10).map((p, i) => (
              <div key={i} style={{
                padding: '6px 8px', background: 'rgba(232, 105, 90, 0.1)', borderRadius: '6px',
                border: '1px solid rgba(232, 105, 90, 0.2)', fontSize: '10px',
              }}>
                <span style={{ color: '#E8695A' }}>✂ Depth {p.depth}:</span>{' '}
                <span style={{ color: '#FFF3E0' }}>{p.card}</span>{' '}
                <span style={{ color: '#A89080' }}>{p.reason}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Alpha-Beta Visualization */}
      <div style={infoBoxStyle}>
        <p style={{ fontSize: '10px', color: '#E8935A', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>How It Works</p>
        <div style={{ fontSize: '11px', lineHeight: 1.8 }}>
          <p><span style={{ color: '#7BC67E', fontWeight: 700 }}>α (alpha):</span> Best value for AI (maximizer). Starts at -∞, only increases.</p>
          <p><span style={{ color: '#E8695A', fontWeight: 700 }}>β (beta):</span> Best value for you (minimizer). Starts at +∞, only decreases.</p>
          <p><span style={{ color: '#B088D4', fontWeight: 700 }}>Prune:</span> When β ≤ α, stop searching — this branch can't change the result.</p>
        </div>
      </div>
    </div>
  );
}

// ─── UTILITY TAB ───
function UtilityTab({ reasoning }) {
  if (!reasoning?.utilityValue) return <p style={emptyStyle}>No data yet</p>;

  const { cardAdvantage, specialCardAdvantage, totalUtility, aiHandSize, playerHandSize, aiSpecialCards, playerSpecialCards } = reasoning.utilityValue;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={infoBoxStyle}>
        <p style={{ fontSize: '10px', color: '#5BBFB5', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>What is Utility?</p>
        <p style={{ fontSize: '11px', color: '#D4B8A8', lineHeight: 1.6 }}>
          The utility function assigns a numerical value to each game state, representing how "good" that state is for the AI. Higher values mean the AI is in a better position. It considers card count, special cards, and proximity to winning.
        </p>
      </div>

      {/* Total Utility */}
      <div style={{
        padding: '16px', background: 'rgba(176, 136, 212, 0.1)', borderRadius: '12px',
        border: '1px solid rgba(176, 136, 212, 0.3)', textAlign: 'center',
      }}>
        <p style={{ fontSize: '10px', color: '#B088D4', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>Total Utility Value</p>
        <p style={{
          fontSize: '32px', fontWeight: 900,
          color: totalUtility > 0 ? '#7BC67E' : totalUtility < 0 ? '#E8695A' : '#FFF3E0',
        }}>
          {totalUtility > 0 ? '+' : ''}{totalUtility}
        </p>
        <p style={{ fontSize: '11px', color: '#A89080', marginTop: '4px' }}>
          {totalUtility > 0 ? 'AI has the advantage' : totalUtility < 0 ? 'You have the advantage' : 'Evenly matched'}
        </p>
      </div>

      {/* Utility Breakdown */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {[
          { label: 'Card Advantage', value: cardAdvantage, max: 10, color: '#5BBFB5', desc: `${playerHandSize} - ${aiHandSize} = ${cardAdvantage}` },
          { label: 'Special Card Advantage', value: specialCardAdvantage, max: 5, color: '#E8935A', desc: `${aiSpecialCards} - ${playerSpecialCards} = ${specialCardAdvantage}` },
        ].map((item, i) => (
          <div key={i} style={{ padding: '10px', background: 'rgba(90, 50, 40, 0.4)', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: 600 }}>{item.label}</span>
              <span style={{ fontSize: '12px', fontWeight: 700, color: item.color }}>
                {item.value > 0 ? '+' : ''}{item.value * (item.label === 'Card Advantage' ? 10 : 5)}
              </span>
            </div>
            <div style={{ height: '6px', background: 'rgba(90, 50, 40, 0.8)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{
                width: `${Math.max(0, Math.min(100, 50 + item.value * 10))}%`,
                height: '100%', background: item.color, borderRadius: '3px', transition: 'width 0.5s',
              }} />
            </div>
            <p style={{ fontSize: '10px', color: '#A89080', marginTop: '4px' }}>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Utility Function Formula */}
      <div style={infoBoxStyle}>
        <p style={{ fontSize: '10px', color: '#E8935A', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>Utility Function</p>
        <div style={{
          padding: '10px', background: 'rgba(61, 30, 22, 0.8)', borderRadius: '8px',
          fontFamily: 'monospace', fontSize: '12px', color: '#5BBFB5', textAlign: 'center',
        }}>
          U(s) = (P_cards - AI_cards) × 10 + (AI_special - P_special) × 5
        </div>
      </div>
    </div>
  );
}

// ─── AGENT TAB ───
function AgentTab({ reasoning }) {
  if (!reasoning?.agentModel) return <p style={emptyStyle}>No data yet</p>;

  const { performance, environment, actuators, sensors, type } = reasoning.agentModel;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={infoBoxStyle}>
        <p style={{ fontSize: '10px', color: '#5BBFB5', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>What is an Intelligent Agent?</p>
        <p style={{ fontSize: '11px', color: '#D4B8A8', lineHeight: 1.6 }}>
          An intelligent agent perceives its environment through sensors and acts upon it through actuators to achieve its goals. The PEAS framework (Performance, Environment, Actuators, Sensors) is used to formally define an agent.
        </p>
      </div>

      {/* Agent Type */}
      <div style={highlightBoxStyle}>
        <p style={{ fontSize: '10px', color: '#B088D4', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>Agent Type</p>
        <p style={{ fontSize: '13px', fontWeight: 700, color: '#B088D4' }}>{type}</p>
      </div>

      {/* PEAS */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {[
          { letter: 'P', label: 'Performance Measure', value: performance, color: '#7BC67E', icon: '🎯' },
          { letter: 'E', label: 'Environment', value: environment, color: '#5BBFB5', icon: '🌍' },
          { letter: 'A', label: 'Actuators', value: actuators.join(', '), color: '#E8935A', icon: '🎮' },
          { letter: 'S', label: 'Sensors', value: sensors.join(', '), color: '#B088D4', icon: '👁' },
        ].map((item, i) => (
          <div key={i} style={{
            padding: '10px', background: 'rgba(90, 50, 40, 0.4)', borderRadius: '8px',
            borderLeft: `3px solid ${item.color}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ fontSize: '16px' }}>{item.icon}</span>
              <span style={{ fontSize: '10px', fontWeight: 700, color: item.color, textTransform: 'uppercase' }}>
                {item.letter}: {item.label}
              </span>
            </div>
            <p style={{ fontSize: '11px', color: '#D4B8A8', lineHeight: 1.5 }}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Agent Architecture */}
      <div style={infoBoxStyle}>
        <p style={{ fontSize: '10px', color: '#E8935A', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>Agent Architecture</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ padding: '4px 8px', background: 'rgba(91, 191, 181, 0.2)', borderRadius: '4px', color: '#5BBFB5', fontSize: '10px', fontWeight: 600 }}>1. Perceive</span>
            <span style={{ color: '#A89080' }}>Read game state (hands, top card, color)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ padding: '4px 8px', background: 'rgba(176, 136, 212, 0.2)', borderRadius: '4px', color: '#B088D4', fontSize: '10px', fontWeight: 600 }}>2. Evaluate</span>
            <span style={{ color: '#A89080' }}>Score all valid moves with heuristic function</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ padding: '4px 8px', background: 'rgba(232, 147, 90, 0.2)', borderRadius: '4px', color: '#E8935A', fontSize: '10px', fontWeight: 600 }}>3. Search</span>
            <span style={{ color: '#A89080' }}>Run minimax with α-β pruning</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ padding: '4px 8px', background: 'rgba(123, 198, 126, 0.2)', borderRadius: '4px', color: '#7BC67E', fontSize: '10px', fontWeight: 600 }}>4. Act</span>
            <span style={{ color: '#A89080' }}>Play the highest-scoring card</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MOVES TAB ───
function MovesTab({ reasoning, expandedMove, setExpandedMove, cardColors }) {
  if (!reasoning?.movesConsidered?.length) return <p style={emptyStyle}>No moves to show</p>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <p style={{ fontSize: '10px', color: '#5BBFB5', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>
        All Moves Evaluated ({reasoning.movesConsidered.length})
      </p>
      {[...reasoning.movesConsidered]
        .sort((a, b) => b.score - a.score)
        .map((ms, i) => (
          <div key={ms.card.id}>
            <button
              onClick={() => setExpandedMove(expandedMove === ms.card.id ? null : ms.card.id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 10px', borderRadius: '8px',
                border: i === 0 ? '1px solid rgba(176, 136, 212, 0.4)' : '1px solid transparent',
                background: i === 0 ? 'rgba(176, 136, 212, 0.15)' : 'rgba(90, 50, 40, 0.2)',
                cursor: 'pointer', transition: 'all 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(90, 50, 40, 0.4)'}
              onMouseLeave={e => e.currentTarget.style.background = i === 0 ? 'rgba(176, 136, 212, 0.15)' : 'rgba(90, 50, 40, 0.2)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '9px', fontWeight: 700, color: i === 0 ? '#B088D4' : '#6A5040', fontFamily: 'var(--font-display)' }}>#{i + 1}</span>
                <div style={{ width: '24px', height: '32px', borderRadius: '4px', background: cardColors[ms.card.color] || '#5B8FE8' }} />
                <span style={{ fontSize: '12px', fontWeight: 600 }}>
                  {ms.card.color}{' '}
                  {ms.card.type === CARD_TYPES.NUMBER
                    ? ms.card.value
                    : (TYPE_LABELS[ms.card.specialType] || ms.card.specialType)?.split(' ')[0]}
                </span>
              </div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: i === 0 ? '#B088D4' : '#A89080' }}>
                {ms.score.toFixed(1)}
              </span>
            </button>

            <AnimatePresence>
              {expandedMove === ms.card.id && (
                <motion.div
                  style={{
                    marginLeft: '24px', marginTop: '4px', marginBottom: '8px',
                    padding: '10px', background: 'rgba(61, 30, 22, 0.6)',
                    borderRadius: '8px', fontSize: '10px', color: '#D4B8A8', lineHeight: 1.6,
                  }}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  {ms.scoreBreakdown?.map((sb, j) => (
                    <div key={j} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', paddingBottom: '4px', borderBottom: '1px solid rgba(212, 85, 58, 0.1)' }}>
                      <span style={{ color: '#FFF3E0', fontWeight: 600 }}>{sb.category}</span>
                      <span style={{ color: sb.score >= 0 ? '#7BC67E' : '#E8695A', fontWeight: 700 }}>
                        {sb.score >= 0 ? '+' : ''}{sb.score.toFixed(1)}
                      </span>
                    </div>
                  ))}
                  {ms.reasons?.map((r, j) => (
                    <p key={j} style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                      <span style={{ color: '#5BBFB5' }}>•</span>{r}
                    </p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
    </div>
  );
}

// ─── Shared Styles ───
const sectionTitleStyle = { fontSize: '10px', color: '#5BBFB5', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '1px' };
const tagStyle = { padding: '4px 10px', background: 'rgba(91, 191, 181, 0.1)', border: '1px solid rgba(91, 191, 181, 0.3)', borderRadius: '8px', fontSize: '10px', color: '#5BBFB5', fontWeight: 600 };
const infoBoxStyle = { padding: '12px', background: 'rgba(90, 50, 40, 0.5)', borderRadius: '12px', border: '1px solid rgba(212, 85, 58, 0.2)' };
const highlightBoxStyle = { padding: '12px', background: 'rgba(176, 136, 212, 0.1)', borderRadius: '12px', border: '1px solid rgba(176, 136, 212, 0.3)' };
const emptyStyle = { fontSize: '12px', color: '#A89080', textAlign: 'center', padding: '20px 0' };

export default AIReasoningPanel;
