import { motion } from 'framer-motion';

const AIIndicator = ({ isThinking, explanation, difficulty }) => {
  return (
    <div className="absolute top-16 right-4 w-64 bg-dark-800/80 backdrop-blur-md rounded-xl border border-dark-600 p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
          <span className="text-xs">AI</span>
        </div>
        <div>
          <span className="text-sm font-game font-semibold">IntelliDeck AI</span>
          <span className="text-xs text-gray-400 ml-2 capitalize">({difficulty})</span>
        </div>
      </div>

      {isThinking ? (
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="w-2 h-2 bg-neon-blue rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
          <motion.div
            className="w-2 h-2 bg-neon-blue rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
          />
          <motion.div
            className="w-2 h-2 bg-neon-blue rounded-full"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
          />
          <span className="text-xs text-neon-blue ml-2">Evaluating moves...</span>
        </motion.div>
      ) : explanation ? (
        <motion.p
          className="text-xs text-gray-300 leading-relaxed"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {explanation}
        </motion.p>
      ) : (
        <p className="text-xs text-gray-500">Waiting for turn...</p>
      )}

      <div className="mt-3 pt-3 border-t border-dark-600">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Algorithm:</span>
          <span className="text-neon-blue">Minimax + α-β</span>
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>Depth:</span>
          <span className="text-neon-blue">{difficulty === 'easy' ? 2 : difficulty === 'medium' ? 4 : 6}</span>
        </div>
      </div>
    </div>
  );
};

export default AIIndicator;
