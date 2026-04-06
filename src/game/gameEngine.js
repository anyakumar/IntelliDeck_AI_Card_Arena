import { TYPES } from './cardData';

export const isValidMove = (card, topCard, currentColor) => {
    // Wild cards (Control) can always be played
    if (card.type === TYPES.CONTROL) return true;
    
    // Must match either the active color or the exact card value
    if (card.color === currentColor) return true;
    if (card.value === topCard.value) return true;
    
    return false;
};

// Pure logic for applying a card effect to the state
export const applyCardEffect = (state, card) => {
    let newState = { ...state };
    
    // Remove card from active player's hand
    if (newState.turn === 'PLAYER') {
        newState.playerHand = newState.playerHand.filter(c => c.id !== card.id);
    } else {
        newState.aiHand = newState.aiHand.filter(c => c.id !== card.id);
    }

    // Move top card to discard, set new top card
    newState.discardPile = [newState.topCard, ...newState.discardPile];
    newState.topCard = card;

    // Update active color
    if (card.type !== TYPES.CONTROL) {
        newState.currentColor = card.color;
    } else {
        // AI auto-picks color, Player picks via UI (handled separately)
        if (state.turn === 'AI') {
             // AI picks color with most cards in its hand
             const colorCounts = { Red: 0, Blue: 0, Green: 0, Yellow: 0 };
             newState.aiHand.forEach(c => { if(c.color) colorCounts[c.color]++; });
             newState.currentColor = Object.keys(colorCounts).reduce((a, b) => colorCounts[a] > colorCounts[b] ? a : b);
        } else {
            // Pause state for player color selection
            newState.awaitingColorSelection = true;
            return newState; 
        }
    }

    // Apply specific effects (Draw, Skip, Reverse are handled by advancing turn logic)
    // Strategy cards (Peek, Swap) set flags for UI overlays
    if (card.value === 'Peek' && state.turn === 'PLAYER') {
        newState.activeEffects = [...newState.activeEffects, 'PEEK_AI_HAND'];
    }

    return advanceTurn(newState, card);
};

export const drawCards = (state, playerKey, count) => {
    let newState = { ...state };
    const drawn = newState.drawDeck.splice(0, count);
    
    // Reshuffle discard into draw if empty
    if (newState.drawDeck.length < count) {
        const top = newState.discardPile.shift(); // Keep top card
        newState.drawDeck = [...newState.drawDeck, ...newState.discardPile].sort(() => Math.random() - 0.5);
        newState.discardPile = [top];
        const extra = newState.drawDeck.splice(0, count - drawn.length);
        drawn.push(...extra);
    }

    newState[playerKey] = [...newState[playerKey], ...drawn];
    return newState;
};

// Logic to determine next player and handle Draw/Skip penalties
const advanceTurn = (state, playedCard) => {
    let newState = { ...state };
    const nextPlayer = state.turn === 'PLAYER' ? 'AI' : 'PLAYER';
    const nextPlayerKey = state.turn === 'PLAYER' ? 'aiHand' : 'playerHand';

    // Handle penalties BEFORE switching turn
    if (playedCard.value === 'Draw 2') {
        newState = drawCards(newState, nextPlayerKey, 2);
        // Skip turn
        return newState; 
    }
    if (playedCard.value === 'Wild Draw 4') {
        newState = drawCards(newState, nextPlayerKey, 4);
        // Skip turn
        return newState; 
    }
    if (playedCard.value === 'Skip' || playedCard.value === 'Reverse') { // Reverse acts as Skip in 2-player
        // Turn stays same
        return newState; 
    }

    // Normal play, switch turn
    newState.turn = nextPlayer;
    return newState;
};
