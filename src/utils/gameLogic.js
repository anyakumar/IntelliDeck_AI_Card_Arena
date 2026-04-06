export const COLORS = ['red', 'blue', 'green', 'yellow'];

export const CARD_TYPES = {
  NUMBER: 'number',
  ACTION: 'action',
  STRATEGY: 'strategy',
  CONTROL: 'control',
};

export const ACTION_TYPES = {
  DRAW_TWO: 'draw_two',
  SKIP: 'skip',
  REVERSE: 'reverse',
};

export const STRATEGY_TYPES = {
  PEEK: 'peek',
  PREDICT: 'predict',
  SHIELD: 'shield',
};

export const CONTROL_TYPES = {
  COLOR_CHANGE: 'color_change',
  CLONE: 'clone',
  RANDOMIZE: 'randomize',
  DRAW_FOUR: 'draw_four',
};

export const COLOR_MAP = {
  red: { hex: '#E8695A', dark: '#C94E3F' },
  blue: { hex: '#5BBFB5', dark: '#419E94' },
  green: { hex: '#7BC67E', dark: '#5EA661' },
  yellow: { hex: '#F4C542', dark: '#D4A832' },
  purple: { hex: '#B088D4', dark: '#8E6AB5' },
  orange: { hex: '#E8935A', dark: '#C97A42' },
};

export const TYPE_ICONS = {
  [ACTION_TYPES.DRAW_TWO]: '+2',
  [ACTION_TYPES.SKIP]: '⊘',
  [ACTION_TYPES.REVERSE]: '⇄',
  [STRATEGY_TYPES.PEEK]: '👁',
  [STRATEGY_TYPES.PREDICT]: '🔮',
  [STRATEGY_TYPES.SHIELD]: '🛡',
  [CONTROL_TYPES.COLOR_CHANGE]: '🎨',
  [CONTROL_TYPES.CLONE]: '⧉',
  [CONTROL_TYPES.RANDOMIZE]: '🎲',
  [CONTROL_TYPES.DRAW_FOUR]: '+4',
};

export const TYPE_LABELS = {
  [ACTION_TYPES.DRAW_TWO]: 'Draw Two',
  [ACTION_TYPES.SKIP]: 'Skip',
  [ACTION_TYPES.REVERSE]: 'Reverse',
  [STRATEGY_TYPES.PEEK]: 'Peek',
  [STRATEGY_TYPES.PREDICT]: 'Predict',
  [STRATEGY_TYPES.SHIELD]: 'Shield',
  [CONTROL_TYPES.COLOR_CHANGE]: 'Color Change',
  [CONTROL_TYPES.CLONE]: 'Clone',
  [CONTROL_TYPES.RANDOMIZE]: 'Randomize',
  [CONTROL_TYPES.DRAW_FOUR]: 'Draw Four',
};

// ============================================
// DECK DESIGN — optimized for fast ~2min games
// ============================================
// Number cards: 4 colors × values 1-5 × 2 copies = 40 cards
// Action cards: 4 colors × 1 skip = 4 cards
// Action cards: 4 colors × 1 draw_two = 4 cards
// Control: 2 color changes (wild) + 1 draw four = 3 cards
// Total: 51 cards
// Deal 5 each + 1 top = 41 remaining
// With heavy number weighting, color matches are very likely.

export function createDeck() {
  const deck = [];
  let id = 0;

  COLORS.forEach(color => {
    // Number cards: 1-5, TWO copies each (high match probability)
    for (let i = 1; i <= 5; i++) {
      deck.push({ id: id++, color, type: CARD_TYPES.NUMBER, value: i, specialType: null });
      deck.push({ id: id++, color, type: CARD_TYPES.NUMBER, value: i, specialType: null });
    }

    // Skip: 1 per color
    deck.push({ id: id++, color, type: CARD_TYPES.ACTION, value: 0, specialType: ACTION_TYPES.SKIP });

    // Draw Two: 1 per color
    deck.push({ id: id++, color, type: CARD_TYPES.ACTION, value: 0, specialType: ACTION_TYPES.DRAW_TWO });
  });

  // Wild cards — color is null so they DON'T poison the activeColor
  for (let i = 0; i < 2; i++) {
    deck.push({ id: id++, color: null, type: CARD_TYPES.CONTROL, value: 0, specialType: CONTROL_TYPES.COLOR_CHANGE });
  }
  deck.push({ id: id++, color: null, type: CARD_TYPES.CONTROL, value: 0, specialType: CONTROL_TYPES.DRAW_FOUR });

  return shuffleDeck(deck);
}

export function shuffleDeck(deck) {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Matching rules (more lenient for faster play):
// - Control/wild cards can ALWAYS be played
// - Same color as active color
// - Same number value (number cards match across colors)
// - Same special type
export function canPlayCard(card, topCard, activeColor) {
  if (card.type === CARD_TYPES.CONTROL) return true;
  if (card.color === activeColor) return true;
  if (card.type === CARD_TYPES.NUMBER && topCard.type === CARD_TYPES.NUMBER && card.value === topCard.value) return true;
  if (card.specialType && card.specialType === topCard.specialType) return true;
  return false;
}

export function getValidMoves(hand, topCard, activeColor) {
  return hand.filter(card => canPlayCard(card, topCard, activeColor));
}

// Pick the best color from the player's hand (most common game color)
export function pickBestColor(hand) {
  const counts = { red: 0, blue: 0, green: 0, yellow: 0 };
  hand.forEach(c => {
    if (c.color && counts[c.color] !== undefined) {
      counts[c.color]++;
    }
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return sorted[0][0]; // always returns a valid game color
}

export function createInitialState(difficulty = 'medium') {
  const deck = createDeck();
  const playerHand = deck.splice(0, 5);
  const aiHand = deck.splice(0, 5);
  let topCard = deck.shift();

  // Make sure the first card is a playable number card
  while (topCard.type !== CARD_TYPES.NUMBER) {
    deck.push(topCard);
    topCard = deck.shift();
  }

  return {
    deck,
    playerHand,
    aiHand,
    discardPile: [topCard],
    topCard,
    activeColor: topCard.color,
    currentPlayer: 'player',
    gameOver: false,
    winner: null,
    effects: {
      skipNext: false,
      drawCards: 0,
      shieldActive: false,
      peekRevealed: null,
    },
    stats: {
      playerMoves: 0,
      aiMoves: 0,
      playerCardsPlayed: 0,
      aiCardsPlayed: 0,
      turnsElapsed: 0,
    },
    difficulty,
    aiExplanation: null,
    lastPlayedCard: null,
    lastPlayedBy: null,
    floatingText: null,
    screenTint: null,
    gameStartTime: Date.now(),
  };
}
