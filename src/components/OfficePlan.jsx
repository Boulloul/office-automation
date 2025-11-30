import React from 'react';
import Curtain from './Curtain';

const OfficePlan = ({ curtains, onToggle }) => {
    return (
        <div className="relative w-full max-w-6xl mx-auto aspect-[2/1] bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white">
            <img
                src="/office-plan.png"
                alt="Office Plan"
                className="w-full h-full object-contain pointer-events-none select-none"
            />

            {/* Overlay Layer */}
            <div className="absolute inset-0">
                {curtains.map((curtain) => (
                    <Curtain
                        key={curtain.id}
                        {...curtain}
                        onClick={() => onToggle(curtain.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default OfficePlan;
