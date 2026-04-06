import { CARD_TYPES, ACTION_TYPES, STRATEGY_TYPES, CONTROL_TYPES, COLORS, canPlayCard, shuffleDeck } from './gameLogic.js';

export class IntelliDeckAI {
  constructor(difficulty = 'medium') {
    this.difficulty = difficulty;
    this.depthMap = { easy: 2, medium: 4, hard: 6 };
    this.lastReasoning = null;
  }

  getBestMove(aiHand, topCard, activeColor, deck, playerHand) {
    const depth = this.depthMap[this.difficulty] || 4;
    const validMoves = aiHand.filter(card => canPlayCard(card, topCard, activeColor));

    // State-Space Representation
    const currentState = {
      aiCards: aiHand.length,
      playerCards: playerHand.length,
      topCard: topCard ? `${topCard.color} ${topCard.type === CARD_TYPES.NUMBER ? topCard.value : topCard.specialType}` : 'none',
      activeColor,
      deckSize: deck.length,
    };

    if (validMoves.length === 0) {
      this.lastReasoning = {
        selectedCard: null,
        selectedScore: 0,
        concept: 'No Valid Moves',
        conceptDesc: 'No cards match the current top card by color or type. The AI must draw from the deck.',
        movesConsidered: [],
        aiCards: aiHand.length,
        playerCards: playerHand.length,
        isDraw: true,
        currentState,
        stateSpaceSize: 0,
        gameTree: null,
        pruningInfo: null,
        heuristicBreakdown: null,
        utilityValue: this.computeUtility(aiHand, playerHand),
        agentModel: this.getAgentModel(aiHand, playerHand, topCard, activeColor),
        branchingFactor: 0,
        complexity: null,
      };
      return { type: 'draw', card: null };
    }

    if (this.difficulty === 'easy' && Math.random() < 0.3) {
      const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
      this.lastReasoning = {
        selectedCard: randomMove,
        selectedScore: 0,
        concept: 'Random Selection (Easy Mode)',
        conceptDesc: 'In Easy mode, the AI occasionally picks a random valid move instead of searching the game tree, simulating a less intelligent agent.',
        movesConsidered: validMoves.map(c => ({ card: c, score: 0, reasons: ['Random choice'] })),
        aiCards: aiHand.length,
        playerCards: playerHand.length,
        isDraw: false,
        currentState,
        stateSpaceSize: validMoves.length,
        gameTree: null,
        pruningInfo: null,
        heuristicBreakdown: null,
        utilityValue: this.computeUtility(aiHand, playerHand),
        agentModel: this.getAgentModel(aiHand, playerHand, topCard, activeColor),
        branchingFactor: validMoves.length,
        complexity: null,
      };
      return { type: 'play', card: randomMove };
    }

    const moveScores = [];

    for (const move of validMoves) {
      const { score, reasons, scoreBreakdown } = this.evaluateMove(move, aiHand, topCard, activeColor, playerHand, depth);
      moveScores.push({ card: move, score, reasons, scoreBreakdown });
    }

    let bestScore = -Infinity;
    let bestMove = validMoves[0];
    let bestReasons = [];
    let bestBreakdown = null;

    for (const ms of moveScores) {
      if (ms.score > bestScore) {
        bestScore = ms.score;
        bestMove = ms.card;
        bestReasons = ms.reasons;
        bestBreakdown = ms.scoreBreakdown;
      }
    }

    // Run minimax with detailed tracking
    const minimaxResult = this.runMinimax(aiHand, topCard, activeColor, playerHand, depth);

    // Build game tree visualization
    const gameTree = this.buildGameTree(aiHand, topCard, activeColor, playerHand, Math.min(depth, 3));

    const conceptsUsed = this.extractConcepts(bestMove, bestScore, depth, minimaxResult.value);

    this.lastReasoning = {
      selectedCard: bestMove,
      selectedScore: bestScore,
      concept: conceptsUsed.primary,
      conceptDesc: conceptsUsed.description,
      conceptsList: conceptsUsed.all,
      movesConsidered: moveScores.map(ms => ({
        card: ms.card,
        score: ms.score,
        reasons: ms.reasons,
        scoreBreakdown: ms.scoreBreakdown,
      })),
      minimaxScore: minimaxResult.value,
      depth,
      totalNodes: minimaxResult.nodesExplored,
      prunedNodes: minimaxResult.pruned,
      aiCards: aiHand.length,
      playerCards: playerHand.length,
      isDraw: false,
      currentState,
      stateSpaceSize: validMoves.length,
      gameTree,
      pruningInfo: minimaxResult.pruningDetails,
      heuristicBreakdown: bestBreakdown,
      utilityValue: this.computeUtility(aiHand, playerHand),
      agentModel: this.getAgentModel(aiHand, playerHand, topCard, activeColor),
      branchingFactor: validMoves.length,
      complexity: {
        time: `O(b^d) = O(${validMoves.length}^${depth}) ≈ ${Math.pow(validMoves.length, depth).toLocaleString()}`,
        space: `O(b × d) = O(${validMoves.length} × ${depth}) ≈ ${validMoves.length * depth}`,
        prunedTime: `O(b^(d/2)) ≈ ${Math.pow(validMoves.length, depth / 2).toLocaleString()} (with α-β)`,
      },
    };

    return { type: 'play', card: bestMove };
  }

  extractConcepts(card, score, depth, minimaxVal) {
    const concepts = [];

    if (card.type === CARD_TYPES.NUMBER) {
      concepts.push('Greedy Strategy');
    }
    if (card.specialType === ACTION_TYPES.SKIP) {
      concepts.push('Turn Manipulation');
    }
    if (card.specialType === ACTION_TYPES.DRAW_TWO) {
      concepts.push('Resource Denial');
    }
    if (card.specialType === CONTROL_TYPES.DRAW_FOUR) {
      concepts.push('Maximum Resource Denial');
    }
    if (card.specialType === CONTROL_TYPES.COLOR_CHANGE) {
      concepts.push('State Space Restriction');
    }
    if (card.specialType === STRATEGY_TYPES.PEEK) {
      concepts.push('Information Gathering');
    }
    if (card.specialType === STRATEGY_TYPES.SHIELD) {
      concepts.push('Defensive Strategy');
    }

    concepts.push('Minimax Search');
    concepts.push('Alpha-Beta Pruning');
    concepts.push('Heuristic Evaluation');

    const descriptions = {
      'Greedy Strategy': 'The AI prioritizes reducing its own card count by playing the highest-value number card first, a greedy heuristic that works well in endgame states.',
      'Turn Manipulation': 'The AI uses Skip to deny the opponent a turn — a classic adversarial search technique that reduces the opponent\'s state-space options.',
      'Resource Denial': 'The AI forces the opponent to draw cards, increasing their hand size and expanding their state space, making it harder for them to win.',
      'Maximum Resource Denial': 'Draw Four is the most aggressive denial tactic — forcing 4 cards onto the opponent while the AI also picks a favorable color.',
      'State Space Restriction': 'By changing the active color to one the AI has more of, it restricts the opponent\'s valid move space while expanding its own.',
      'Information Gathering': 'Peek would reveal opponent cards, reducing uncertainty — a key concept in partially observable game states (POMDPs).',
      'Defensive Strategy': 'Shield protects against future attacks, a risk-mitigation strategy in the evaluation function.',
      'Minimax Search': `The AI explores the game tree to depth ${depth}, simulating alternating moves to find the optimal path using the minimax algorithm.`,
      'Alpha-Beta Pruning': 'The AI eliminates branches that cannot influence the final decision, reducing computation from O(b^d) to roughly O(b^(d/2)).',
      'Heuristic Evaluation': 'Each game state is scored using a heuristic function that weighs card count, special card value, color distribution, and win proximity.',
    };

    return {
      primary: concepts[0] || 'Minimax Search',
      description: descriptions[concepts[0]] || descriptions['Minimax Search'],
      all: concepts,
    };
  }

  evaluateMove(card, aiHand, topCard, activeColor, playerHand, depth) {
    let score = 0;
    const reasons = [];
    const scoreBreakdown = [];

    if (card.type === CARD_TYPES.NUMBER) {
      const base = 10;
      const valueBonus = (10 - card.value) * 0.5;
      score += base + valueBonus;
      reasons.push(`Number card: base +${base}, value bonus +${valueBonus.toFixed(1)}`);
      scoreBreakdown.push({ category: 'Base Value', score: base, detail: 'Standard card play' });
      scoreBreakdown.push({ category: 'Card Value', score: valueBonus, detail: `Value ${card.value}: lower is better to save` });
    }

    if (card.specialType === ACTION_TYPES.DRAW_TWO) {
      const base = 25;
      const pressureBonus = playerHand.length < 3 ? 15 : 0;
      score += base + pressureBonus;
      reasons.push(`Draw Two: +${base}${pressureBonus ? ` + ${pressureBonus} (opponent has few cards)` : ''}`);
      scoreBreakdown.push({ category: 'Resource Denial', score: base, detail: 'Force opponent to draw 2 cards' });
      if (pressureBonus) scoreBreakdown.push({ category: 'Pressure Bonus', score: pressureBonus, detail: `Opponent has ${playerHand.length} cards — high pressure` });
    }

    if (card.specialType === ACTION_TYPES.SKIP) {
      const base = 30;
      const urgencyBonus = playerHand.length <= 3 ? 20 : 0;
      score += base + urgencyBonus;
      reasons.push(`Skip: +${base}${urgencyBonus ? ` + ${urgencyBonus} (opponent close to winning)` : ''}`);
      scoreBreakdown.push({ category: 'Turn Denial', score: base, detail: 'Skip opponent\'s turn entirely' });
      if (urgencyBonus) scoreBreakdown.push({ category: 'Urgency Bonus', score: urgencyBonus, detail: `Opponent has ${playerHand.length} cards — critical!` });
    }

    if (card.specialType === ACTION_TYPES.REVERSE) {
      score += 15;
      reasons.push('Reverse: +15');
      scoreBreakdown.push({ category: 'Turn Control', score: 15, detail: 'Reverse turn order' });
    }

    if (card.specialType === STRATEGY_TYPES.PEEK) {
      score += 12;
      reasons.push('Peek: +12 (information gain)');
      scoreBreakdown.push({ category: 'Information Gain', score: 12, detail: 'Reduce uncertainty about opponent hand' });
    }

    if (card.specialType === STRATEGY_TYPES.SHIELD) {
      const base = 18;
      const penalty = aiHand.length > 5 ? -5 : 0;
      score += base + penalty;
      reasons.push(`Shield: +${base}${penalty ? ` ${penalty} (hand already large)` : ''}`);
      scoreBreakdown.push({ category: 'Defense', score: base, detail: 'Protect against future attacks' });
      if (penalty) scoreBreakdown.push({ category: 'Hand Size Penalty', score: penalty, detail: `AI has ${aiHand.length} cards — too many` });
    }

    if (card.specialType === STRATEGY_TYPES.PREDICT) {
      score += 14;
      reasons.push('Predict: +14');
      scoreBreakdown.push({ category: 'Prediction', score: 14, detail: 'Anticipate opponent moves' });
    }

    if (card.specialType === CONTROL_TYPES.DRAW_FOUR) {
      const base = 35;
      const pressureBonus = playerHand.length < 4 ? 20 : 0;
      score += base + pressureBonus;
      reasons.push(`Draw Four: +${base}${pressureBonus ? ` + ${pressureBonus} (opponent vulnerable)` : ''}`);
      scoreBreakdown.push({ category: 'Maximum Denial', score: base, detail: 'Force opponent to draw 4 cards' });
      if (pressureBonus) scoreBreakdown.push({ category: 'Pressure Bonus', score: pressureBonus, detail: `Opponent has ${playerHand.length} cards — devastating!` });
    }

    if (card.specialType === CONTROL_TYPES.COLOR_CHANGE) {
      const colorCounts = {};
      aiHand.forEach(c => { if (c.color && c !== card) colorCounts[c.color] = (colorCounts[c.color] || 0) + 1; });
      const bestColor = Object.entries(colorCounts).sort((a, b) => b[1] - a[1])[0];
      const colorBonus = bestColor ? 20 + bestColor[1] * 5 : 10;
      score += colorBonus;
      reasons.push(`Color Change: +${colorBonus} (best color: ${bestColor?.[0] || 'none'})`);
      scoreBreakdown.push({ category: 'State Restriction', score: colorBonus, detail: `Switch to ${bestColor?.[0] || 'any'} — AI has ${bestColor?.[1] || 0} of that color` });
    }

    if (card.specialType === CONTROL_TYPES.CLONE) {
      score += 15;
      reasons.push('Clone: +15');
      scoreBreakdown.push({ category: 'Card Duplication', score: 15, detail: 'Copy a previously played card' });
    }

    if (card.specialType === CONTROL_TYPES.RANDOMIZE) {
      score += 8;
      reasons.push('Randomize: +8');
      scoreBreakdown.push({ category: 'Controlled Randomness', score: 8, detail: 'Introduce stochastic element' });
    }

    const remainingAfterPlay = aiHand.length - 1;
    const cardCountBonus = (5 - remainingAfterPlay) * 5;
    score += cardCountBonus;
    reasons.push(`Card count: +${cardCountBonus} (${remainingAfterPlay} remaining)`);
    scoreBreakdown.push({ category: 'Progress to Win', score: cardCountBonus, detail: `${remainingAfterPlay} cards left after play` });

    if (remainingAfterPlay === 1) { score += 60; reasons.push('ONE CARD LEFT: +60!'); scoreBreakdown.push({ category: 'Near Win', score: 60, detail: 'One card from victory!' }); }
    if (remainingAfterPlay === 0) { score += 200; reasons.push('WINNING MOVE: +200!'); scoreBreakdown.push({ category: 'Winning Move', score: 200, detail: 'This wins the game!' }); }

    const colorCounts = {};
    aiHand.forEach(c => { if (c.color && c !== card) colorCounts[c.color] = (colorCounts[c.color] || 0) + 1; });
    const hasMatchingColor = colorCounts[activeColor] > 0;
    if (!hasMatchingColor && card.color !== activeColor) {
      score -= 10;
      reasons.push('Color mismatch penalty: -10');
      scoreBreakdown.push({ category: 'Color Mismatch', score: -10, detail: 'No cards match active color after play' });
    }

    return { score, reasons, scoreBreakdown };
  }

  computeUtility(aiHand, playerHand) {
    // Utility = AI advantage over opponent
    const cardDiff = playerHand.length - aiHand.length;
    const aiSpecial = aiHand.filter(c => c.type === CARD_TYPES.CONTROL || c.type === CARD_TYPES.ACTION).length;
    const playerSpecial = playerHand.filter(c => c.type === CARD_TYPES.CONTROL || c.type === CARD_TYPES.ACTION).length;
    const specialDiff = aiSpecial - playerSpecial;

    return {
      cardAdvantage: cardDiff,
      specialCardAdvantage: specialDiff,
      totalUtility: cardDiff * 10 + specialDiff * 5,
      aiHandSize: aiHand.length,
      playerHandSize: playerHand.length,
      aiSpecialCards: aiSpecial,
      playerSpecialCards: playerSpecial,
    };
  }

  getAgentModel(aiHand, playerHand, topCard, activeColor) {
    return {
      performance: 'Win the game with fewest turns',
      environment: `2-player card game. Top: ${topCard?.color} ${topCard?.type === CARD_TYPES.NUMBER ? topCard.value : topCard?.specialType}. Active color: ${activeColor}`,
      actuators: ['Play card', 'Draw card', 'Change color', 'Apply effects'],
      sensors: ['Own hand', 'Top card', 'Active color', 'Deck size', 'Opponent card count'],
      type: 'Utility-based agent with adversarial search',
    };
  }

  runMinimax(aiHand, topCard, activeColor, playerHand, depth) {
    const state = {
      aiHand: [...aiHand],
      playerHand: [...playerHand],
      topCard,
      activeColor,
    };
    return this.minimax(state, depth, -Infinity, Infinity, true, 0, { nodesExplored: 0, pruned: 0, pruningDetails: [] });
  }

  minimax(state, depth, alpha, beta, isMaximizing, currentDepth, tracker) {
    tracker.nodesExplored++;

    if (depth === 0 || state.aiHand.length === 0 || state.playerHand.length === 0) {
      return { value: this.evaluateState(state), nodesExplored: tracker.nodesExplored, pruned: tracker.pruned, pruningDetails: tracker.pruningDetails };
    }

    if (isMaximizing) {
      let maxEval = -Infinity;
      const validMoves = state.aiHand.filter(card => canPlayCard(card, state.topCard, state.activeColor));

      for (const card of validMoves) {
        const newState = this.simulateMove(state, card, 'ai');
        const evalScore = this.minimax(newState, depth - 1, alpha, beta, false, currentDepth + 1, tracker);
        maxEval = Math.max(maxEval, evalScore.value);
        alpha = Math.max(alpha, evalScore.value);
        if (beta <= alpha) {
          tracker.pruned++;
          tracker.pruningDetails.push({
            depth: currentDepth,
            card: `${card.color} ${card.type === CARD_TYPES.NUMBER ? card.value : card.specialType}`,
            alpha: alpha.toFixed(1),
            beta: beta.toFixed(1),
            reason: `β(${beta.toFixed(1)}) ≤ α(${alpha.toFixed(1)})`,
          });
          break;
        }
      }

      return { value: maxEval === -Infinity ? this.evaluateState(state) : maxEval, nodesExplored: tracker.nodesExplored, pruned: tracker.pruned, pruningDetails: tracker.pruningDetails };
    } else {
      let minEval = Infinity;
      const validMoves = state.playerHand.filter(card => canPlayCard(card, state.topCard, state.activeColor));

      for (const card of validMoves) {
        const newState = this.simulateMove(state, card, 'player');
        const evalScore = this.minimax(newState, depth - 1, alpha, beta, true, currentDepth + 1, tracker);
        minEval = Math.min(minEval, evalScore.value);
        beta = Math.min(beta, evalScore.value);
        if (beta <= alpha) {
          tracker.pruned++;
          tracker.pruningDetails.push({
            depth: currentDepth,
            card: `${card.color} ${card.type === CARD_TYPES.NUMBER ? card.value : card.specialType}`,
            alpha: alpha.toFixed(1),
            beta: beta.toFixed(1),
            reason: `β(${beta.toFixed(1)}) ≤ α(${alpha.toFixed(1)})`,
          });
          break;
        }
      }

      return { value: minEval === Infinity ? this.evaluateState(state) : minEval, nodesExplored: tracker.nodesExplored, pruned: tracker.pruned, pruningDetails: tracker.pruningDetails };
    }
  }

  buildGameTree(aiHand, topCard, activeColor, playerHand, maxDepth) {
    const nodes = [];
    const edges = [];
    let nodeId = 0;

    const traverse = (state, depth, parentId, isMaximizing) => {
      if (depth > maxDepth) return;

      const id = nodeId++;
      const hand = isMaximizing ? state.aiHand : state.playerHand;
      const validMoves = hand.filter(card => canPlayCard(card, state.topCard, state.activeColor));

      const node = {
        id,
        depth,
        isMaximizing,
        moveCount: validMoves.length,
        value: this.evaluateState(state),
        label: isMaximizing ? `AI (${state.aiHand.length} cards)` : `You (${state.playerHand.length} cards)`,
      };
      nodes.push(node);

      if (parentId !== null) {
        edges.push({ from: parentId, to: id });
      }

      if (depth < maxDepth && validMoves.length > 0) {
        const limitedMoves = validMoves.slice(0, 3);
        for (const card of limitedMoves) {
          const newState = this.simulateMove(state, card, isMaximizing ? 'ai' : 'player');
          traverse(newState, depth + 1, id, !isMaximizing);
        }
      }
    };

    traverse({ aiHand: [...aiHand], playerHand: [...playerHand], topCard, activeColor }, 0, null, true);

    return { nodes, edges, totalNodes: nodes.length, maxDepthReached: Math.min(maxDepth, nodes.length > 1 ? Math.max(...nodes.map(n => n.depth)) : 0) };
  }

  evaluateState(state) {
    let score = 0;
    score += (state.playerHand.length - state.aiHand.length) * 10;
    score += state.aiHand.filter(c => c.type === CARD_TYPES.CONTROL).length * 5;
    score += state.aiHand.filter(c => c.specialType === ACTION_TYPES.SKIP).length * 8;
    score += state.aiHand.filter(c => c.specialType === ACTION_TYPES.DRAW_TWO).length * 6;
    if (state.aiHand.length === 0) score += 100;
    if (state.playerHand.length === 0) score -= 100;
    return score;
  }

  simulateMove(state, card, player) {
    const newState = {
      ...state,
      aiHand: [...state.aiHand],
      playerHand: [...state.playerHand],
      topCard: card,
      activeColor: card.color || state.activeColor,
    };

    if (player === 'ai') {
      newState.aiHand = newState.aiHand.filter(c => c.id !== card.id);
    } else {
      newState.playerHand = newState.playerHand.filter(c => c.id !== card.id);
    }

    return newState;
  }

  getCardDescription(card) {
    if (card.type === CARD_TYPES.NUMBER) return `${card.color} ${card.value}`;
    const labels = {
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
    return `${card.color} ${labels[card.specialType] || card.type}`;
  }

  getReasoning() {
    return this.lastReasoning;
  }
}
