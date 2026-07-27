import { useState, useEffect } from 'react';
import { Heart, ArrowRight, AlertTriangle } from 'lucide-react';
import './App.css';

type Screen = 'welcome' | 'progress' | 'compliments' | 'letter' | 'final';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigateTo = (screen: Screen) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentScreen(screen);
      setIsTransitioning(false);
    }, 500);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-[#0a0a0a] to-[#1a0a12] dot-pattern relative overflow-hidden">
      {/* Watermark */}
      <div className="fixed bottom-4 right-4 text-white/30 text-sm z-50">
        
      </div>

      {/* Main Content */}
      <main className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div
          className={`w-full max-w-md transition-all duration-500 ${
            isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          {currentScreen === 'welcome' && <WelcomeScreen onNavigate={() => navigateTo('progress')} />}
          {currentScreen === 'progress' && <ProgressScreen onNavigate={() => navigateTo('compliments')} />}
          {currentScreen === 'compliments' && <ComplimentsScreen onNavigate={() => navigateTo('letter')} />}
          {currentScreen === 'letter' && <LetterScreen onNavigate={() => navigateTo('final')} />}
          {currentScreen === 'final' && <FinalScreen />}
        </div>
      </main>
    </div>
  );
}

// Welcome Screen Component
function WelcomeScreen({ onNavigate }: { onNavigate: () => void }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`flex flex-col items-center text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      {/* Character Image */}
      <div className="relative mb-8 animate-float">
        <div className="w-48 h-48 rounded-full character-glow flex items-center justify-center bg-black/30 backdrop-blur-sm border border-pink/20">
          <img
            src={`${import.meta.env.BASE_URL}cute-character.png`}
            alt="Cute character"
            className="w-40 h-40 object-contain"
          />
        </div>
      </div>

      {/* Title */}
      <h1 className="font-cursive text-5xl md:text-6xl text-pink mb-4 drop-shadow-lg">
        Hey Beautiful
      </h1>

      {/* Subtitle */}
      <p className="text-gray-400 text-lg mb-10">
        Do you even know how cute you are?
      </p>

      {/* Button */}
      <button
        onClick={onNavigate}
        className="btn-pink-gradient text-white font-medium px-10 py-4 rounded-full flex items-center gap-3 text-lg"
      >
        Open My Heart
        <Heart className="w-5 h-5 fill-white" />
      </button>
    </div>
  );
}

// Progress Screen Component
function ProgressScreen({ onNavigate }: { onNavigate: () => void }) {
  const [progress, setProgress] = useState(0);
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 120) {
          clearInterval(interval);
          setTimeout(onNavigate, 2000);
          return 120;
        }
        if (prev >= 100 && !showWarning) {
          setShowWarning(true);
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onNavigate, showWarning]);

  return (
    <div className="flex flex-col items-center text-center px-6">
      {/* Progress Card */}
      <div className="w-full bg-[#1a1a1a]/80 backdrop-blur-sm rounded-3xl p-8 border border-pink/20 shadow-glow">
        <p className="text-gray-300 text-lg mb-4">Measuring your cuteness...</p>

        {/* Percentage */}
        <div className="font-cursive text-6xl text-pink mb-6 animate-pulse">
          {progress}%
        </div>

        {/* Progress Bar */}
        <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden mb-4">
          <div
            className="h-full progress-gradient rounded-full transition-all duration-100 ease-out"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        {/* Status Text */}
        <p className="text-pink-light text-base">
          {showWarning ? (
            <span className="flex items-center justify-center gap-2 animate-warning text-pink">
              <AlertTriangle className="w-5 h-5" />
              WARNING: TOO CUTE TO HANDLE
            </span>
          ) : (
            'Calculating cuteness...'
          )}
        </p>
      </div>
    </div>
  );
}

// Compliments Screen Component
function ComplimentsScreen({ onNavigate }: { onNavigate: () => void }) {
  const [revealedCards, setRevealedCards] = useState<number[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const compliments = [
    'You look adorable',
    'You have the sweetest vibe',
    'You make things feel lighter',
    'You are naturally charming',
    'You make everything feel more special',
  ];

  const revealCard = (index: number) => {
    if (!revealedCards.includes(index)) {
      setRevealedCards([...revealedCards, index]);
    }
  };

  const allRevealed = revealedCards.length === compliments.length;

  return (
    <div className={`flex flex-col items-center text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      {/* Heart Icon */}
      <div className="w-24 h-24 rounded-full bg-pink/10 border border-pink/30 flex items-center justify-center mb-6 animate-heart-beat">
        <Heart className="w-12 h-12 text-pink fill-pink" />
      </div>

      {/* Title */}
      <h2 className="font-cursive text-4xl text-white mb-2">Just for you</h2>
      <p className="text-gray-400 text-sm mb-8">Tap each one to reveal</p>

      {/* Compliment Cards */}
      <div className="w-full space-y-3 mb-8">
        {compliments.map((compliment, index) => (
          <button
            key={index}
            onClick={() => revealCard(index)}
            className={`w-full py-4 px-6 rounded-2xl transition-all duration-500 ${
              revealedCards.includes(index)
                ? 'bg-[#2a2a2a] text-white'
                : 'bg-[#1a1a1a] text-pink hover:bg-[#222]'
            }`}
          >
            {revealedCards.includes(index) ? (
              <span className="animate-fade-in">{compliment}</span>
            ) : (
              <Heart className="w-6 h-6 mx-auto" />
            )}
          </button>
        ))}
      </div>

      {/* See More Button */}
      <button
        onClick={onNavigate}
        className={`btn-pink-gradient text-white font-medium px-10 py-4 rounded-full flex items-center gap-3 text-lg transition-all duration-500 ${
          allRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        See more
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}

// Letter Screen Component
function LetterScreen({ onNavigate }: { onNavigate: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [showButton, setShowButton] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const letterText = `I just wanted to tell you something... you really are special in a way that's hard to explain.

There's a softness in the way you talk, a sweetness in the way you smile, and something genuine about you that just feels good to be around.

You don't try to be anything extra, you're just you, and that's what makes you so lovely.`;

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index < letterText.length) {
        setDisplayedText(letterText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowButton(true), 500);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isOpen, letterText]);

  return (
    <div className={`flex flex-col items-center text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      {/* Title */}
      <h2 className="font-cursive text-4xl text-white mb-8">A little note for you</h2>

      {!isOpen ? (
        // Closed Envelope
        <button
          onClick={() => setIsOpen(true)}
          className="relative w-72 h-48 bg-gradient-to-b from-pink-300 to-pink-200 rounded-2xl shadow-pink-lg hover:scale-105 transition-transform duration-300"
        >
          {/* Hearts decoration */}
          <Heart className="absolute top-3 left-4 w-6 h-6 text-pink fill-pink" />
          <Heart className="absolute top-3 right-4 w-6 h-6 text-pink fill-pink" />

          {/* Ribbon and Heart */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="relative">
              <Heart className="w-16 h-16 text-pink fill-pink-dark" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-12 bg-pink-dark/80 rotate-45" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-12 bg-pink-dark/80 -rotate-45" />
            </div>
            <p className="text-pink-dark font-medium mt-4">Tap to open</p>
          </div>
        </button>
      ) : (
        // Open Letter
        <div className="w-full max-w-sm bg-gradient-to-b from-pink-200 to-pink-300 rounded-3xl p-6 shadow-pink-lg animate-scale-in">
          {/* Heart at top */}
          <div className="flex justify-center mb-4">
            <Heart className="w-10 h-10 text-pink fill-pink" />
          </div>

          {/* Letter Content */}
          <div className="text-left text-gray-800 text-base leading-relaxed min-h-[280px]">
            {displayedText.split('\n').map((line, i) => (
              <p key={i} className={line.trim() === '' ? 'h-4' : 'mb-2'}>
                {line}
                {i === displayedText.split('\n').length - 1 && displayedText.length < letterText.length && (
                  <span className="typewriter-cursor" />
                )}
              </p>
            ))}
          </div>

          {/* One More Thing Button */}
          {showButton && (
            <button
              onClick={onNavigate}
              className="mt-6 btn-pink-gradient text-white font-medium px-8 py-3 rounded-full flex items-center gap-2 mx-auto animate-fade-in"
            >
              One more thing
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// Final Screen Component
function FinalScreen() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`flex flex-col items-center text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      {/* Character Image */}
      <div className="relative mb-8 animate-float">
        <div className="w-48 h-48 rounded-full character-glow flex items-center justify-center bg-black/30 backdrop-blur-sm border border-pink/20">
          <img
            src={`${import.meta.env.BASE_URL}green-character.png`}
            alt="Green character"
            className="w-40 h-40 object-contain"
          />
        </div>
      </div>

      {/* Message */}
      <h2 className="font-cursive text-4xl md:text-5xl text-white drop-shadow-lg">
        You'll always be special to me
      </h2>
    </div>
  );
}

export default App;
