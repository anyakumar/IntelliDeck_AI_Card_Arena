import React from 'react';
import { motion } from 'framer-motion';

const DrawDeck = ({ remaining, onDraw, disabled }) => {
    
    // Simulate depth by stacking a few visual cards
    const stackDepth = Math.min(Math.ceil(remaining / 5), 5); // 1 visual card per 5 real cards

    return (
        <div 
            className={`relative w-[120px] sm:w-[140px] aspect-[5/7] ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105 transition-transform'}`}
            onClick={() => !disabled && onDraw()}
        >
            {Array.from({ length: stackDepth }).map((_, i) => (
                <div 
                    key={i}
                    className="absolute inset-0 game-card face-down bg-blue-500 border-4 border-white shadow-xl"
                    style={{ 
                        transform: `translate(${-i * 2}px, ${-i * 2}px)`,
                        zIndex: i
                    }} 
                />
            ))}
            
            {/* The top card that can be clicked */}
            <motion.div 
                className="absolute inset-0 game-card face-down bg-blue-400 border-4 border-white shadow-lg flex items-center justify-center"
                style={{ 
                    transform: `translate(${-stackDepth * 2}px, ${-stackDepth * 2}px)`,
                    zIndex: stackDepth
                }}
                whileHover={!disabled ? { y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)' } : {}}
                whileTap={!disabled ? { scale: 0.95 } : {}}
            >
                {/* Decorative center logo matching Blazing 8s style */}
                <div className="w-16 h-16 rounded-full border-4 border-white/50 flex items-center justify-center rotate-45">
                    <div className="w-12 h-12 bg-white/20 rounded-sm" />
                </div>
                
                {remaining === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white font-bold rounded-xl">
                        EMPTY
                    </div>
                )}
            </motion.div>

            {/* Remaining Count Badge */}
            <div className="absolute -bottom-4 -right-4 bg-gray-800 text-white font-bold px-3 py-1 rounded-full border-2 border-white shadow-lg z-50">
                {remaining}
            </div>
        </div>
    );
};

export default DrawDeck;
