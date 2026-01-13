import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const AIRobot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isWaving, setIsWaving] = useState(true);
  const [showGreeting, setShowGreeting] = useState(true);
  const [message, setMessage] = useState("👋 Hi there! Welcome to my portfolio!");

  const messages = [
    "Looking for my projects? Scroll down! 👇",
    "Want to contact me? Check the Contact section!",
    "Need my resume? Click the Resume section!",
    "I'm here to help you navigate! 🤖",
    "Thanks for visiting! Have a great day! ✨",
  ];

  // Play greeting animation on mount
  useEffect(() => {
    // Show greeting bubble after a short delay
    const greetingTimer = setTimeout(() => {
      setShowGreeting(true);
    }, 500);

    // Stop waving after 3 seconds
    const waveTimer = setTimeout(() => {
      setIsWaving(false);
    }, 3000);

    // Hide greeting after 5 seconds
    const hideTimer = setTimeout(() => {
      setShowGreeting(false);
    }, 5000);

    return () => {
      clearTimeout(greetingTimer);
      clearTimeout(waveTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const handleClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      setShowGreeting(false);
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
      // Play wave animation on click too
      setIsWaving(true);
      setTimeout(() => setIsWaving(false), 1500);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Greeting/Chat bubble */}
      {(showGreeting || isOpen) && (
        <div className="animate-fade-in bg-card border border-border rounded-2xl p-4 shadow-lg max-w-xs">
          <div className="flex items-start gap-2">
            <p className="text-sm text-foreground">{message}</p>
            <button 
              onClick={() => {
                setIsOpen(false);
                setShowGreeting(false);
              }}
              className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
      
      {/* Cute Robot */}
      <button
        onClick={handleClick}
        className="group relative w-20 h-20 animate-robot-float"
        aria-label="AI Assistant"
      >
        {/* Robot shadow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-2 bg-foreground/10 rounded-full blur-sm" />
        
        {/* Robot body */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg 
            viewBox="0 0 100 100" 
            className="w-full h-full drop-shadow-lg"
            style={{ filter: 'drop-shadow(0 4px 12px hsl(172 66% 50% / 0.3))' }}
          >
            {/* Antenna */}
            <line x1="50" y1="12" x2="50" y2="20" stroke="hsl(172, 66%, 50%)" strokeWidth="3" strokeLinecap="round" />
            <circle cx="50" cy="8" r="5" fill="hsl(172, 66%, 50%)" className={isWaving ? 'animate-pulse' : ''} />
            
            {/* Head */}
            <rect x="20" y="20" width="60" height="45" rx="12" fill="hsl(172, 66%, 50%)" />
            <rect x="25" y="25" width="50" height="35" rx="8" fill="hsl(var(--card))" />
            
            {/* Eyes */}
            <g className="robot-eyes">
              <ellipse cx="38" cy="40" rx="6" ry="7" fill="hsl(172, 66%, 40%)" />
              <ellipse cx="62" cy="40" rx="6" ry="7" fill="hsl(172, 66%, 40%)" />
              {/* Eye shine */}
              <circle cx="40" cy="38" r="2" fill="white" opacity="0.8" />
              <circle cx="64" cy="38" r="2" fill="white" opacity="0.8" />
            </g>
            
            {/* Cheeks (blush) */}
            <ellipse cx="28" cy="48" rx="5" ry="3" fill="hsl(350, 80%, 75%)" opacity="0.6" />
            <ellipse cx="72" cy="48" rx="5" ry="3" fill="hsl(350, 80%, 75%)" opacity="0.6" />
            
            {/* Smile */}
            <path 
              d="M 40 52 Q 50 60 60 52" 
              stroke="hsl(172, 66%, 40%)" 
              strokeWidth="3" 
              strokeLinecap="round" 
              fill="none"
            />
            
            {/* Body */}
            <rect x="30" y="68" width="40" height="20" rx="6" fill="hsl(172, 66%, 50%)" />
            <rect x="35" y="73" width="30" height="10" rx="3" fill="hsl(var(--card))" />
            
            {/* Left arm */}
            <g className={isWaving ? 'animate-wave' : ''} style={{ transformOrigin: '25px 75px' }}>
              <rect x="12" y="70" width="15" height="8" rx="4" fill="hsl(172, 66%, 50%)" />
              <circle cx="10" cy="74" r="5" fill="hsl(172, 66%, 45%)" />
            </g>
            
            {/* Right arm (waving) */}
            <g className={isWaving ? 'animate-wave-arm' : ''} style={{ transformOrigin: '75px 75px' }}>
              <rect x="73" y="70" width="15" height="8" rx="4" fill="hsl(172, 66%, 50%)" />
              <circle cx="90" cy="74" r="5" fill="hsl(172, 66%, 45%)" />
            </g>
            
            {/* Buttons on body */}
            <circle cx="42" cy="78" r="2" fill="hsl(0, 70%, 60%)" />
            <circle cx="50" cy="78" r="2" fill="hsl(45, 80%, 55%)" />
            <circle cx="58" cy="78" r="2" fill="hsl(120, 60%, 50%)" />
          </svg>
        </div>
        
        {/* Sparkles around robot when waving */}
        {isWaving && (
          <>
            <div className="absolute -top-2 -right-2 animate-sparkle">✨</div>
            <div className="absolute -top-1 -left-3 animate-sparkle-delay">⭐</div>
            <div className="absolute top-1/2 -right-4 animate-sparkle-delay-2">✨</div>
          </>
        )}
      </button>
    </div>
  );
};

export default AIRobot;
