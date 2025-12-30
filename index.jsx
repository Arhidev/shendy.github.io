import React, { useState, useEffect, useRef } from 'react';

const ShendyLoveAnimation = () => {
  const [stage, setStage] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [showText1, setShowText1] = useState(false);
  const [showText2, setShowText2] = useState(false);
  const [showText3, setShowText3] = useState(false);
  const [showCTA, setShowCTA] = useState(false);
  const audioRef = useRef(null);

  // Generate floating hearts
  useEffect(() => {
    const generateHeart = () => {
      const id = Date.now() + Math.random();
      const heart = {
        id,
        left: Math.random() * 100,
        size: 20 + Math.random() * 40,
        duration: 4 + Math.random() * 4,
        delay: Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.7,
      };
      setHearts(prev => [...prev.slice(-30), heart]);
    };

    const interval = setInterval(generateHeart, 300);
    return () => clearInterval(interval);
  }, []);

  // Animation sequence
  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),      // Title appears
      setTimeout(() => setStage(2), 2500),     // Character appears
      setTimeout(() => setShowText1(true), 4000),
      setTimeout(() => setShowText2(true), 5500),
      setTimeout(() => setShowText3(true), 7000),
      setTimeout(() => setShowCTA(true), 8500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const HeartIcon = ({ size = 24, color = "#FF4D6D", className = "" }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill={color} 
      className={className}
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  );

  const FloatingHeart = ({ heart }) => (
    <div
      className="absolute pointer-events-none"
      style={{
        left: `${heart.left}%`,
        bottom: '-60px',
        animation: `floatUp ${heart.duration}s ease-out ${heart.delay}s forwards`,
        opacity: 0,
      }}
    >
      <HeartIcon size={heart.size} color={`rgba(255, 77, 109, ${heart.opacity})`} />
    </div>
  );

  const TextBlock = ({ text, show, delay = 0 }) => (
    <div 
      className={`flex items-center gap-3 transition-all duration-700 ${
        show ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={`${show ? 'animate-heartPop' : ''}`}>
        <HeartIcon size={28} color="#FF6B8A" />
      </div>
      <span className="text-xl md:text-2xl font-semibold text-white drop-shadow-lg">
        {text}
      </span>
    </div>
  );

  const StoreButton = ({ store, delay }) => (
    <div 
      className={`${showCTA ? 'animate-bounce-gentle' : 'opacity-0'}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <button className="flex items-center gap-2 bg-white/95 backdrop-blur-sm text-gray-900 px-5 py-3 rounded-xl shadow-xl hover:scale-105 transition-transform duration-300 font-semibold">
        {store === 'apple' ? (
          <>
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            <div className="text-left">
              <div className="text-[10px] opacity-70">Télécharger sur</div>
              <div className="text-sm font-bold -mt-0.5">App Store</div>
            </div>
          </>
        ) : (
          <>
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
            </svg>
            <div className="text-left">
              <div className="text-[10px] opacity-70">Télécharger sur</div>
              <div className="text-sm font-bold -mt-0.5">Google Play</div>
            </div>
          </>
        )}
      </button>
    </div>
  );

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-600">
      {/* Animated background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 via-transparent to-pink-300/20 animate-pulse-slow" />
      
      {/* Sparkle particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden">
        {hearts.map(heart => (
          <FloatingHeart key={heart.id} heart={heart} />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        
        {/* Title "Shendy" */}
        <div 
          className={`transition-all duration-1000 ${
            stage >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`}
        >
          <h1 
            className="text-6xl md:text-8xl font-black text-white drop-shadow-2xl tracking-tight animate-pulse-title"
            style={{ 
              fontFamily: "'Pacifico', 'Dancing Script', cursive",
              textShadow: '0 0 40px rgba(255,255,255,0.5), 0 4px 20px rgba(0,0,0,0.3)'
            }}
          >
            Shendy
          </h1>
          <div className="flex justify-center gap-2 mt-2">
            {[...Array(5)].map((_, i) => (
              <HeartIcon 
                key={i} 
                size={16} 
                color="#FFD700" 
                className="animate-bounce" 
              />
            ))}
          </div>
        </div>

        {/* Character with headphones */}
        <div 
          className={`mt-8 transition-all duration-1000 ${
            stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="relative">
            {/* Character SVG */}
            <svg width="200" height="220" viewBox="0 0 200 220" className="drop-shadow-2xl">
              {/* Body */}
              <ellipse cx="100" cy="180" rx="50" ry="35" fill="#FF8FAB"/>
              
              {/* Neck */}
              <rect x="85" y="115" width="30" height="25" fill="#FFD4A3" rx="5"/>
              
              {/* Head */}
              <circle cx="100" cy="80" r="55" fill="#FFD4A3"/>
              
              {/* Hair */}
              <ellipse cx="100" cy="45" rx="50" ry="30" fill="#4A3728"/>
              <ellipse cx="55" cy="70" rx="15" ry="25" fill="#4A3728"/>
              <ellipse cx="145" cy="70" rx="15" ry="25" fill="#4A3728"/>
              
              {/* Headphones band */}
              <path d="M 35 80 Q 100 10 165 80" stroke="#333" strokeWidth="8" fill="none"/>
              
              {/* Headphones */}
              <ellipse cx="40" cy="85" rx="18" ry="25" fill="#333"/>
              <ellipse cx="40" cy="85" rx="12" ry="18" fill="#FF4D6D"/>
              <ellipse cx="160" cy="85" rx="18" ry="25" fill="#333"/>
              <ellipse cx="160" cy="85" rx="12" ry="18" fill="#FF4D6D"/>
              
              {/* Eyes */}
              <ellipse cx="80" cy="85" rx="8" ry="10" fill="#333"/>
              <ellipse cx="120" cy="85" rx="8" ry="10" fill="#333"/>
              <circle cx="82" cy="82" r="3" fill="white"/>
              <circle cx="122" cy="82" r="3" fill="white"/>
              
              {/* Eyebrows */}
              <path d="M 70 70 Q 80 65 90 70" stroke="#4A3728" strokeWidth="3" fill="none"/>
              <path d="M 110 70 Q 120 65 130 70" stroke="#4A3728" strokeWidth="3" fill="none"/>
              
              {/* Smile */}
              <path d="M 80 105 Q 100 125 120 105" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round"/>
              
              {/* Blush */}
              <ellipse cx="65" cy="100" rx="10" ry="6" fill="#FFB6C1" opacity="0.6"/>
              <ellipse cx="135" cy="100" rx="10" ry="6" fill="#FFB6C1" opacity="0.6"/>
              
              {/* Arm pointing */}
              <path d="M 150 160 Q 180 140 195 150" stroke="#FFD4A3" strokeWidth="15" fill="none" strokeLinecap="round"/>
              <circle cx="195" cy="150" r="8" fill="#FFD4A3"/>
            </svg>
            
            {/* Phone */}
            <div className="absolute right-[-40px] top-[100px] animate-phone-bounce">
              <div className="w-16 h-28 bg-gray-900 rounded-xl border-2 border-gray-700 flex items-center justify-center shadow-xl">
                <div className="w-12 h-22 bg-gradient-to-br from-pink-400 to-rose-500 rounded-lg flex items-center justify-center">
                  <HeartIcon size={20} color="white" className="animate-pulse" />
                </div>
              </div>
              {/* Enthusiasm sparkles */}
              <div className="absolute -top-2 -right-2 text-yellow-300 animate-ping">✨</div>
              <div className="absolute -bottom-1 -left-2 text-yellow-300 animate-ping" style={{animationDelay: '0.5s'}}>✨</div>
            </div>
          </div>
        </div>

        {/* Animated Text Blocks */}
        <div className="mt-10 space-y-4">
          <TextBlock text="Obtenez des conseils amoureux !" show={showText1} />
          <TextBlock text="Trouvez votre âme sœur !" show={showText2} delay={200} />
          <TextBlock text="Vivez le frisson des nouvelles rencontres !" show={showText3} delay={400} />
        </div>

        {/* Call to Action */}
        <div 
          className={`mt-10 text-center transition-all duration-1000 ${
            showCTA ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-lg md:text-xl text-white font-bold mb-6 drop-shadow-lg animate-pulse">
            🌟 Téléchargez maintenant et commencez votre aventure amoureuse ! 🌟
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <StoreButton store="apple" delay={0} />
            <StoreButton store="google" delay={200} />
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&display=swap');
        
        @keyframes floatUp {
          0% {
            opacity: 0;
            transform: translateY(0) rotate(0deg) scale(0.5);
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(-100vh) rotate(360deg) scale(1);
          }
        }
        
        @keyframes pulse-title {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.03);
          }
        }
        
        @keyframes heartPop {
          0% {
            transform: scale(0);
          }
          50% {
            transform: scale(1.3);
          }
          100% {
            transform: scale(1);
          }
        }
        
        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes bounce-gentle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        
        @keyframes phone-bounce {
          0%, 100% {
            transform: rotate(-5deg) translateY(0);
          }
          50% {
            transform: rotate(5deg) translateY(-5px);
          }
        }
        
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        .animate-pulse-title {
          animation: pulse-title 2s ease-in-out infinite;
        }
        
        .animate-heartPop {
          animation: heartPop 0.5s ease-out forwards;
        }
        
        .animate-sparkle {
          animation: sparkle 2s ease-in-out infinite;
        }
        
        .animate-bounce-gentle {
          animation: bounce-gentle 2s ease-in-out infinite;
        }
        
        .animate-phone-bounce {
          animation: phone-bounce 1.5s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default ShendyLoveAnimation;
