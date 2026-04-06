import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from './Card';

const DiscardPile = ({ topCard, currentColor }) => {
    
    return (
        <div className="relative w-[120px] sm:w-[140px] aspect-[5/7]">
            <AnimatePresence mode="popLayout">
                {topCard && (
                    <motion.div
                        key={topCard.id}
                        initial={{ scale: 1.5, opacity: 0, rotate: -20, y: -100 }}
                        animate={{ scale: 1, opacity: 1, rotate: 0, y: 0 }}
                        transition={{ 
                            type: 'spring', 
                            stiffness: 260, 
                            damping: 20, 
                            mass: 1 
                        }}
                        className="absolute inset-0 z-10"
                    >
                        <Card 
                            card={topCard} 
                            isFaceDown={false} 
                            isPlayable={false}
                            style={{ pointerEvents: 'none' }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Current Color Indicator Ring for Wilds */}
            {currentColor && (
                <div 
                    className={`absolute -inset-4 border-4 rounded-3xl opacity-50
                    ${currentColor === 'Red' ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)]' : ''}
                    ${currentColor === 'Blue' ? 'border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]' : ''}
                    ${currentColor === 'Green' ? 'border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]' : ''}
                    ${currentColor === 'Yellow' ? 'border-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.5)]' : ''}
                `} />
            )}
        </div>
    );
};

export default DiscardPile;
