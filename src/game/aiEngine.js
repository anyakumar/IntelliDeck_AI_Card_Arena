import { isValidMove, TYPES, VALUES } from './cardData';

// Evaluate board state for AI (Positive = Good for AI)
const evaluateState = (state) => {
    let score = 0;
    
    // 1. Hand size advantage
    score += (state.playerHand.length - state.aiHand.length) * 10;
    
    // 2. Win/Lose conditions
    if (state.aiHand.length === 0) return 1000;
    if (state.playerHand.length === 0) return -1000;

    // 3. Card quality in hand
    state.aiHand.forEach(card => {
        if (card.type === TYPES.ACTION) score += 5; // Good to have draw/skips
        if (card.type === TYPES.CONTROL) score += 10; // Wilds are best
        if (card.type === TYPES.STRATEGY) score += 3;
    });

    return score;
};

// Generate valid moves for a given hand
export const getValidMoves = (hand, topCard, currentColor) => {
    return hand.filter(card => isValidMove(card, topCard, currentColor));
};

// Minimax with Alpha-Beta Pruning 
// (Depth is kept low for instant UI response and becauseUNO branching is high if they draw)
export const getBestAiMove = (state, depth = 3) => {
    const validMoves = getValidMoves(state.aiHand, state.topCard, state.currentColor);

    // If no valid moves, AI MUST draw
    if (validMoves.length === 0) return { action: 'DRAW' };

    // If we only have 1 move, take it to save computation
    if (validMoves.length === 1) return { action: 'PLAY', card: validMoves[0] };

    let bestScore = -Infinity;
    let bestMove = validMoves[0];

    // Simple 1-ply evaluation for now to ensure speed
    // A fully recursive 3-ply UNO engine requires simulating unknown draws,
    // which introduces probabilistic minimax (Expectiminimax). 
    // For this visual prototype, greedy evaluation of next state is highly effective.
    for (let card of validMoves) {
        let simulatedState = { ...state };
        simulatedState.aiHand = state.aiHand.filter(c => c.id !== card.id);
        simulatedState.topCard = card;
        
        let score = evaluateState(simulatedState);
        
        // Bonus for playing high-value or matching high-freq colors
        if (card.type === TYPES.CONTROL) score -= 5; // Save wilds for later
        if (card.color && state.aiHand.filter(c => c.color === card.color).length > 2) {
            score += 15; // Prefer playing colors we have a lot of
        }

        if (score > bestScore) {
            bestScore = score;
            bestMove = card;
        }
    }

    return { action: 'PLAY', card: bestMove };
};
