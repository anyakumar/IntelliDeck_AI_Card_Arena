import { createDeck } from './cardData';

export const initialState = {
    playerHand: [],
    aiHand: [],
    drawDeck: [],
    discardPile: [],
    topCard: null,
    currentColor: null,
    turn: 'PLAYER', // 'PLAYER' or 'AI'
    gameStatus: 'MENU', // 'MENU', 'PLAYING', 'GAME_OVER'
    winner: null,
    activeEffects: [],
    message: ''
};

export const gameReducer = (state, action) => {
    switch (action.type) {
        case 'START_GAME': {
            let deck = createDeck();
            const playerHand = deck.splice(0, 7);
            const aiHand = deck.splice(0, 7);
            
            // Find a valid starting top card (Number only)
            let topCardIndex = deck.findIndex(c => c.type === 'Number');
            if (topCardIndex === -1) topCardIndex = 0; // Fallback
            
            const topCard = deck.splice(topCardIndex, 1)[0];
            const discardPile = [topCard];

            return {
                ...initialState,
                playerHand,
                aiHand,
                drawDeck: deck,
                discardPile,
                topCard,
                currentColor: topCard.color,
                gameStatus: 'PLAYING',
                turn: 'PLAYER',
                message: "Game Started. Your turn!"
            };
        }

        case 'PLAY_CARD': {
            const { card, player } = action.payload;
            const isPlayer = player === 'PLAYER';
            
            const newHand = isPlayer 
                ? state.playerHand.filter(c => c.id !== card.id)
                : state.aiHand.filter(c => c.id !== card.id);

            const nextTurn = isPlayer ? 'AI' : 'PLAYER';
            
            // Handle win
            if (newHand.length === 0) {
                return {
                    ...state,
                    [isPlayer ? 'playerHand' : 'aiHand']: newHand,
                    topCard: card,
                    discardPile: [card, ...state.discardPile],
                    gameStatus: 'GAME_OVER',
                    winner: player
                };
            }

            return {
                ...state,
                [isPlayer ? 'playerHand' : 'aiHand']: newHand,
                topCard: card,
                discardPile: [card, ...state.discardPile],
                currentColor: card.color || state.currentColor, // Keep previous if wildcard played without color choice yet
                turn: nextTurn,
                message: `${player} played ${card.color || ''} ${card.value}`
            };
        }

        case 'DRAW_CARD': {
             const { player } = action.payload;
             const isPlayer = player === 'PLAYER';
             const drawnCard = state.drawDeck[0];
             const newDeck = state.drawDeck.slice(1);

             return {
                 ...state,
                 [isPlayer ? 'playerHand' : 'aiHand']: [...state[isPlayer ? 'playerHand' : 'aiHand'], drawnCard],
                 drawDeck: newDeck,
                 turn: isPlayer ? 'AI' : 'PLAYER',
                 message: `${player} drew a card.`
             }
        }

        case 'SET_COLOR': {
            return {
                ...state,
                currentColor: action.payload.color,
                message: `Color changed to ${action.payload.color}`
            };
        }

        case 'RESET_GAME':
            return initialState;

        default:
            return state;
    }
};
