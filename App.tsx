
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { AppState } from './types';

// --- SVG Icon Components ---

const RabbitIcon: React.FC<{ variant: 'happy' | 'crying' | 'choice' }> = ({ variant }) => {
    if (variant === 'crying') {
        return (
            <svg viewBox="0 0 100 100" className="w-48 h-48">
                <path d="M50 90 C30 90 20 70 20 50 C20 30 30 10 50 10 C70 10 80 30 80 50 C80 70 70 90 50 90 Z" fill="#F3E8FF" stroke="#A855F7" strokeWidth="2"/>
                <path d="M35 15 C30 5 40 5 45 15" fill="#F3E8FF" stroke="#A855F7" strokeWidth="2"/>
                <path d="M65 15 C70 5 60 5 55 15" fill="#F3E8FF" stroke="#A855F7" strokeWidth="2"/>
                <circle cx="40" cy="55" r="5" fill="#A855F7"/>
                <circle cx="60" cy="55" r="5" fill="#A855F7"/>
                <path d="M45 70 Q50 60 55 70" stroke="#A855F7" strokeWidth="2" fill="none"/>
                <path d="M38 60 Q40 65 42 60 T40 75" fill="#60A5FA"/>
                <path d="M58 60 Q60 65 62 60 T60 75" fill="#60A5FA"/>
            </svg>
        );
    }
     if (variant === 'choice') {
        return (
            <svg viewBox="0 0 100 100" className="w-24 h-24">
                <path d="M50 90 C30 90 20 70 20 50 C20 30 30 10 50 10 C70 10 80 30 80 50 C80 70 70 90 50 90 Z" fill="#FFF7ED" stroke="#FB923C" strokeWidth="2"/>
                <path d="M35 15 C30 5 40 5 45 15" fill="#FFF7ED" stroke="#FB923C" strokeWidth="2"/>
                <path d="M65 15 C70 5 60 5 55 15" fill="#FFF7ED" stroke="#FB923C" strokeWidth="2"/>
                <circle cx="40" cy="55" r="5" fill="#FB923C"/>
                <circle cx="60" cy="55" r="5" fill="#FB923C"/>
                <path d="M40 70 Q50 80 60 70" stroke="#FB923C" strokeWidth="2" fill="none"/>
            </svg>
        );
    }
    return (
        <svg viewBox="0 0 100 100" className="w-48 h-48">
            <path d="M50 90 C30 90 20 70 20 50 C20 30 30 10 50 10 C70 10 80 30 80 50 C80 70 70 90 50 90 Z" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2"/>
            <path d="M35 15 C30 5 40 5 45 15" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2"/>
            <path d="M65 15 C70 5 60 5 55 15" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2"/>
            <circle cx="40" cy="55" r="5" fill="#EC4899"/>
            <circle cx="60" cy="55" r="5" fill="#EC4899"/>
            <path d="M40 70 Q50 85 60 70" stroke="#EC4899" strokeWidth="2" fill="none"/>
            <circle cx="28" cy="65" r="7" fill="#FBCFE8"/>
            <circle cx="72" cy="65" r="7" fill="#FBCFE8"/>
        </svg>
    );
};

const BrokenHeartIcon: React.FC = () => (
    <svg viewBox="0 0 100 100" className="w-24 h-24 absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/2">
        <path d="M50 30 C 20 0, 20 50, 50 70 L 52 68 L 48 64 L 54 60 L 50 56 L 58 50 L 50 46 L 55 40 L 50 30" fill="#E11D48"/>
        <path d="M50 30 C 80 0, 80 50, 50 70 L 48 68 L 52 64 L 46 60 L 50 56 L 42 50 L 50 46 L 45 40 L 50 30" fill="#E11D48"/>
    </svg>
);

const RoseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 100" className={`w-12 h-12 ${className}`}>
        <circle cx="50" cy="50" r="25" fill="#F43F5E"/>
        <circle cx="50" cy="50" r="18" fill="#F9A8D4"/>
        <circle cx="50" cy="50" r="10" fill="#FDF2F8"/>
    </svg>
);

// --- Child Components ---

const MovingButton: React.FC = () => {
    const positions = useMemo(() => [
        'top-[15%] left-[10%]', 'top-[20%] left-[65%]', 'top-[70%] left-[50%]',
        'top-[45%] left-[25%]', 'top-[55%] left-[75%]', 'top-[30%] left-[40%]',
        'top-[80%] left-[20%]', 'top-[65%] left-[5%]', 'top-[10%] left-[80%]'
    ], []);

    const [position, setPosition] = useState(positions[0]);

    const moveButton = useCallback(() => {
        let newPosition;
        do {
            newPosition = positions[Math.floor(Math.random() * positions.length)];
        } while (newPosition === position);
        setPosition(newPosition);
    }, [position, positions]);

    return (
        <button onMouseEnter={moveButton} className={`absolute transition-all duration-300 ease-in-out ${position} bg-rose-500 text-white font-bold py-4 px-8 rounded-full shadow-lg transform hover:scale-105`}>
            Never
        </button>
    );
};

interface RoseParticleProps {
    left: string;
    animation: string;
    delay: number;
}
const RoseParticle: React.FC<RoseParticleProps> = ({ left, animation, delay }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), delay);
        return () => clearTimeout(timer);
    }, [delay]);

    if (!visible) return null;

    return (
        <div className={`absolute ${left} ${animation}`}>
            <RoseIcon />
        </div>
    );
};


// --- Screen Components ---

const WelcomeScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    useEffect(() => {
        const timer = setTimeout(onComplete, 2500);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className="flex items-center justify-center h-full">
            <h1 className="text-5xl md:text-7xl font-pacifico text-purple-500 animate-fade-in-scale-up">
                welcome, my Durllaaa
            </h1>
        </div>
    );
};

const HappyEndingScreen: React.FC = () => {
    const roses = useMemo(() => {
        return Array.from({ length: 40 }).map((_, i) => ({
            id: i,
            left: `left-[${Math.floor(Math.random() * 95)}%]`,
            animation: `animate-fall-${(i % 4) + 1}`,
            delay: Math.random() * 4000
        }));
    }, []);

    return (
        <div className="relative w-full h-full overflow-hidden">
            {roses.map(rose => <RoseParticle key={rose.id} {...rose} />)}
            <div className="z-10 relative flex flex-col items-center justify-center h-full space-y-8">
                <RabbitIcon variant="happy" />
                <p className="text-4xl md:text-6xl font-pacifico text-pink-500 text-center animate-fade-in-scale-up">
                    honsan loves you too<br />sooooo much!
                </p>
            </div>
        </div>
    );
};

const SadScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
     useEffect(() => {
        const timer = setTimeout(onComplete, 3000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className="flex items-center justify-center h-full">
            <div className="relative animate-fade-in-scale-up">
                <RabbitIcon variant="crying" />
                <BrokenHeartIcon />
            </div>
        </div>
    );
};


// --- Main App Component ---

const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>(AppState.WELCOME);

    const handleSelectLove = useCallback(() => setAppState(AppState.HAPPY_ENDING), []);
    const handleSelectDontLove = useCallback(() => setAppState(AppState.SAD_RABBIT_TRANSITION), []);

    const renderContent = () => {
        switch (appState) {
            case AppState.WELCOME:
                return <WelcomeScreen onComplete={() => setAppState(AppState.FIRST_CHOICE)} />;
            
            case AppState.FIRST_CHOICE:
                return (
                    <div className="flex flex-col items-center justify-center h-full space-y-12">
                         <h2 className="text-3xl md:text-5xl text-center text-gray-700 font-bold">A very important question...</h2>
                         <div className="flex flex-col md:flex-row gap-8">
                            <button onClick={handleSelectLove} className="group bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2 flex flex-col items-center space-y-4">
                                <RabbitIcon variant="choice"/>
                                <span className="text-xl font-semibold text-orange-500">I love Honsan</span>
                            </button>
                             <button onClick={handleSelectDontLove} className="group bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2 flex flex-col items-center space-y-4">
                                <div className="text-5xl transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">🤔</div>
                                <span className="text-xl font-semibold text-gray-600 text-center">I don't know him, and I will not love him</span>
                            </button>
                         </div>
                    </div>
                );

            case AppState.SAD_RABBIT_TRANSITION:
                return <SadScreen onComplete={() => setAppState(AppState.SECOND_CHANCE)} />;

            case AppState.SECOND_CHANCE:
                return (
                    <div className="relative w-full h-full">
                         <div className="absolute inset-0 flex flex-col items-center justify-center pt-16">
                           <h2 className="text-3xl md:text-5xl text-center text-purple-600 font-bold mb-12">Will you give honsan another chance?</h2>
                            <button onClick={handleSelectLove} className="bg-emerald-400 text-white font-bold py-4 px-8 rounded-full shadow-lg transform hover:scale-105 transition-transform mb-8 animate-beat">
                                Absolutely
                            </button>
                        </div>
                        <MovingButton />
                    </div>
                );

            case AppState.HAPPY_ENDING:
                return <HappyEndingScreen />;

            default:
                return <div>Something went wrong!</div>;
        }
    };

    return (
        <main className="w-screen h-screen bg-gradient-to-br from-pink-100 to-purple-200">
            {renderContent()}
        </main>
    );
};

export default App;
