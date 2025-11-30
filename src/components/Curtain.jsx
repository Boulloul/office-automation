import React from 'react';
import { motion } from 'framer-motion';

const Curtain = ({ isOpen, onClick, style, rotation = 0 }) => {
    return (
        <div
            className="absolute cursor-pointer group"
            style={{
                ...style,
                transform: `rotate(${rotation}deg)`,
            }}
            onClick={onClick}
        >
            {/* Window Frame/Guide */}
            <div className="w-16 h-2 bg-gray-300/50 rounded-full mb-1 backdrop-blur-sm border border-white/30" />

            {/* Curtain Fabric */}
            <motion.div
                initial={false}
                animate={{
                    width: isOpen ? '10%' : '100%',
                    opacity: isOpen ? 0.5 : 0.9,
                }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className={`h-20 bg-gradient-to-b from-indigo-500 to-indigo-700 shadow-lg rounded-sm mx-auto ${isOpen ? 'opacity-50' : 'opacity-90'}`}
                style={{
                    transformOrigin: 'top center',
                }}
            />

            {/* Hover Indicator */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/75 text-white text-xs px-2 py-1 rounded pointer-events-none whitespace-nowrap">
                {isOpen ? 'Close' : 'Open'}
            </div>
        </div>
    );
};

export default Curtain;
