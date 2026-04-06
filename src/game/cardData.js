// Card Types & Colors
export const COLORS = ['Red', 'Blue', 'Green', 'Yellow'];
export const TYPES = {
    NUMBER: 'Number',
    ACTION: 'Action',
    STRATEGY: 'Strategy',
    CONTROL: 'Control' // Wilds
};

export const VALUES = {
    // Numbers
    NUM_0: '0', NUM_1: '1', NUM_2: '2', NUM_3: '3', NUM_4: '4', NUM_5: '5', NUM_6: '6', NUM_7: '7', NUM_8: '8', NUM_9: '9',
    // Actions
    SKIP: 'Skip', REVERSE: 'Reverse', DRAW_2: 'Draw 2',
    // Strategy
    PEEK: 'Peek', SWAP: 'Swap',
    // Control
    WILD: 'Wild', WILD_DRAW_4: 'Wild Draw 4', NULLIFY: 'Nullify'
};

// Deck Builder
export const createDeck = () => {
    let deck = [];
    let idCounter = 0;

    const addCard = (type, color, value) => {
        deck.push({ id: `c_${idCounter++}`, type, color, value });
    };

    // 1. Numbers (1 zero, 2 of each 1-9 per color)
    COLORS.forEach(color => {
        addCard(TYPES.NUMBER, color, VALUES.NUM_0);
        for (let i = 1; i <= 9; i++) {
            addCard(TYPES.NUMBER, color, i.toString());
            addCard(TYPES.NUMBER, color, i.toString());
        }
    });

    // 2. Actions (2 of each per color)
    COLORS.forEach(color => {
        [VALUES.SKIP, VALUES.REVERSE, VALUES.DRAW_2].forEach(val => {
            addCard(TYPES.ACTION, color, val);
            addCard(TYPES.ACTION, color, val);
        });
    });

    // 3. Strategy (1 of each per color)
    COLORS.forEach(color => {
        [VALUES.PEEK, VALUES.SWAP].forEach(val => {
            addCard(TYPES.STRATEGY, color, val);
        });
    });

    // 4. Control (Wilds - no initial color, 4 of each)
    for (let i = 0; i < 4; i++) {
        addCard(TYPES.CONTROL, null, VALUES.WILD);
        addCard(TYPES.CONTROL, null, VALUES.WILD_DRAW_4);
        addCard(TYPES.CONTROL, null, VALUES.NULLIFY);
    }

    // Shuffle
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    return deck;
};
