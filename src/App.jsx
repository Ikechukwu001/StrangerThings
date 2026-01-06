import React, { useState, useEffect, useRef } from 'react';
import { Tv, Radio, Zap, Eye, Skull, Wifi, AlertTriangle } from 'lucide-react';

export default function StrangerThingsWebsite() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [flickerActive, setFlickerActive] = useState(false);
  const [showPortal, setShowPortal] = useState(false);
  const [portalStage, setPortalStage] = useState(0);
  const [glitchText, setGlitchText] = useState('STRANGER THINGS');
  const [particles, setParticles] = useState([]);
  const [messageFromUpside, setMessageFromUpside] = useState('');
  const [lightsOut, setLightsOut] = useState(false);
  const [demogorgonAppears, setDemogorgonAppears] = useState(false);
  const [screenShake, setScreenShake] = useState(false);
  const audioRef = useRef(null);

  const messages = [
    "RUN...",
    "HE'S COMING...",
    "FIND ELEVEN",
    "CLOSE THE GATE",
    "IT'S NOT SAFE HERE",
    "HELP US"
  ];

  useEffect(() => {
    const flickerInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setFlickerActive(true);
        setTimeout(() => setFlickerActive(false), 100 + Math.random() * 200);
      }
    }, 2000);

    return () => clearInterval(flickerInterval);
  }, []);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        const glitchChars = '!@#$%^&*()';
        const original = 'STRANGER THINGS';
        const glitched = original.split('').map(char => 
          Math.random() > 0.7 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char
        ).join('');
        setGlitchText(glitched);
        setTimeout(() => setGlitchText(original), 50);
      }
    }, 3000);

    return () => clearInterval(glitchInterval);
  }, []);

  useEffect(() => {
    if (showPortal) {
      // Stage 1: Portal opens
      setTimeout(() => setPortalStage(1), 500);
      
      // Stage 2: Particles start flying
      setTimeout(() => {
        setPortalStage(2);
        createParticles();
      }, 1500);
      
      // Stage 3: Screen shake and lights flicker intensely
      setTimeout(() => {
        setPortalStage(3);
        setScreenShake(true);
        setFlickerActive(true);
        setTimeout(() => {
          setScreenShake(false);
          setFlickerActive(false);
        }, 2000);
      }, 3000);
      
      // Stage 4: Lights go out
      setTimeout(() => {
        setPortalStage(4);
        setLightsOut(true);
      }, 5000);
      
      // Stage 5: Message appears
      setTimeout(() => {
        setPortalStage(5);
        setMessageFromUpside(messages[Math.floor(Math.random() * messages.length)]);
      }, 6500);
      
      // Stage 6: Demogorgon silhouette
      setTimeout(() => {
        setPortalStage(6);
        setDemogorgonAppears(true);
      }, 8000);
      
      // Stage 7: Everything resets with final flicker
      setTimeout(() => {
        setFlickerActive(true);
        setTimeout(() => {
          setShowPortal(false);
          setPortalStage(0);
          setLightsOut(false);
          setDemogorgonAppears(false);
          setMessageFromUpside('');
          setParticles([]);
          setFlickerActive(false);
        }, 500);
      }, 11000);
    }
  }, [showPortal]);

  const createParticles = () => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 3 + 2
    }));
    setParticles(newParticles);
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handlePortalClick = () => {
    if (!showPortal) {
      setShowPortal(true);
    }
  };

  return (
    <div className={`min-h-screen bg-black text-red-600 overflow-hidden relative font-mono transition-all duration-500 ${screenShake ? 'animate-shake' : ''} ${lightsOut ? 'brightness-[0.2]' : ''}`}>
      {/* Scanlines effect */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-10">
        <div className="h-full w-full bg-gradient-to-b from-transparent via-white to-transparent animate-pulse" 
             style={{ backgroundSize: '100% 4px', animation: 'scan 8s linear infinite' }} />
      </div>

      {/* Vignette effect */}
      <div className="fixed inset-0 pointer-events-none z-40" 
           style={{ boxShadow: 'inset 0 0 200px rgba(0,0,0,0.9)' }} />

      {/* Flicker overlay */}
      {flickerActive && (
        <div className="fixed inset-0 bg-red-900 opacity-30 z-40 pointer-events-none animate-pulse" />
      )}

      {/* Particles */}
      {particles.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-35">
          {particles.map(particle => (
            <div
              key={particle.id}
              className="absolute bg-red-500 rounded-full opacity-70 animate-float"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animation: `float ${particle.duration}s ease-in-out infinite`,
                boxShadow: '0 0 10px #ef4444'
              }}
            />
          ))}
        </div>
      )}

      {/* Audio element */}
      <audio ref={audioRef} loop>
        <source src="https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.js" type="audio/mpeg" />
      </audio>

      {/* Emergency alert */}
      {portalStage >= 3 && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-red-900 border-2 border-red-500 px-6 py-3 animate-pulse">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 animate-bounce" />
            <span className="text-xl font-bold tracking-wider">DIMENSIONAL BREACH DETECTED</span>
            <AlertTriangle className="w-6 h-6 animate-bounce" />
          </div>
        </div>
      )}

      {/* Header */}
      <header className="relative z-10 p-8 text-center">
        <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-wider animate-pulse"
            style={{ 
              textShadow: '0 0 10px #dc2626, 0 0 20px #dc2626, 0 0 30px #dc2626',
              fontFamily: 'Courier New, monospace'
            }}>
          {glitchText}
        </h1>
        <p className="text-xl text-red-400 tracking-widest">WELCOME TO THE UPSIDE DOWN</p>
        
        {/* Static interference on header during portal */}
        {portalStage >= 2 && (
          <div className="absolute inset-0 bg-black opacity-20 animate-pulse"
               style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' /%3E%3C/svg%3E")' }} />
        )}
      </header>

      {/* Main content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        {/* Interactive cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* TV Card */}
          <div 
            className="border-2 border-red-600 p-6 bg-black hover:bg-red-950 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:rotate-1"
            onClick={() => setFlickerActive(true)}
            style={{ boxShadow: flickerActive ? '0 0 30px #dc2626' : '0 0 10px #dc2626' }}
          >
            <Tv className="w-12 h-12 mb-4 mx-auto animate-bounce" />
            <h2 className="text-2xl font-bold mb-3 text-center">EPISODE GUIDE</h2>
            <p className="text-red-400 text-center">Navigate through the mysteries of Hawkins, Indiana</p>
            <div className="mt-4 text-xs text-red-300 text-center opacity-70">
              <Wifi className="w-4 h-4 inline animate-pulse" /> SIGNAL STRENGTH: {Math.floor(Math.random() * 30 + 70)}%
            </div>
          </div>

          {/* Radio Card */}
          <div 
            className="border-2 border-red-600 p-6 bg-black hover:bg-red-950 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:rotate-1"
            onClick={toggleAudio}
            style={{ boxShadow: '0 0 10px #dc2626' }}
          >
            <Radio className="w-12 h-12 mb-4 mx-auto" style={{ animation: isPlaying ? 'spin 2s linear infinite' : 'none' }} />
            <h2 className="text-2xl font-bold mb-3 text-center">
              {isPlaying ? 'TRANSMISSION ACTIVE' : 'RADIO COMMUNICATION'}
            </h2>
            <p className="text-red-400 text-center">
              {isPlaying ? 'Signal detected...' : 'Click to activate radio'}
            </p>
            <div className="mt-4 flex justify-center gap-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`w-2 h-8 bg-red-600 ${isPlaying ? 'animate-pulse' : 'opacity-30'}`} 
                     style={{ animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
          </div>

          {/* Portal Card - ENHANCED */}
          <div 
            className={`border-2 border-red-600 p-6 bg-black hover:bg-red-950 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:rotate-1 ${showPortal ? 'scale-110 rotate-2' : ''}`}
            onClick={handlePortalClick}
            style={{ boxShadow: showPortal ? '0 0 50px #dc2626, 0 0 100px #dc2626' : '0 0 10px #dc2626' }}
          >
            <Zap className={`w-12 h-12 mb-4 mx-auto ${showPortal ? 'animate-spin' : 'animate-pulse'}`} />
            <h2 className="text-2xl font-bold mb-3 text-center">OPEN THE GATE</h2>
            <p className="text-red-400 text-center">
              {showPortal ? 'PORTAL ACTIVE - DANGER!' : 'Dare to enter the parallel dimension'}
            </p>
            {portalStage > 0 && (
              <div className="mt-4 text-center text-sm">
                <p className="animate-pulse">WARNING: Stage {portalStage}/6</p>
              </div>
            )}
          </div>

          {/* Watch Card */}
          <div 
            className="border-2 border-red-600 p-6 bg-black hover:bg-red-950 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:rotate-1"
            style={{ boxShadow: '0 0 10px #dc2626' }}
          >
            <Eye className="w-12 h-12 mb-4 mx-auto animate-pulse" />
            <h2 className="text-2xl font-bold mb-3 text-center">HAWKINS LAB</h2>
            <p className="text-red-400 text-center">Classified experiments and supernatural phenomena</p>
            <div className="mt-4 text-center text-red-300 text-xs">
              CLEARANCE LEVEL: <span className="text-red-500 font-bold">CLASSIFIED</span>
            </div>
          </div>
        </div>

        {/* Portal effect - MASSIVELY ENHANCED */}
        {showPortal && (
          <div className="fixed inset-0 flex items-center justify-center z-30">
            <div className="relative">
              {/* Multiple expanding rings */}
              <div className="w-96 h-96 rounded-full border-4 border-red-600 animate-ping absolute opacity-75" 
                   style={{ boxShadow: '0 0 60px #dc2626, inset 0 0 60px #dc2626' }} />
              <div className="w-80 h-80 rounded-full border-4 border-red-500 animate-ping absolute opacity-50" 
                   style={{ boxShadow: '0 0 50px #ef4444, inset 0 0 50px #ef4444', animationDelay: '0.3s' }} />
              <div className="w-64 h-64 rounded-full border-4 border-red-400 animate-ping absolute opacity-25" 
                   style={{ boxShadow: '0 0 40px #f87171, inset 0 0 40px #f87171', animationDelay: '0.6s' }} />
              
              {/* Main portal */}
              <div className="w-96 h-96 rounded-full border-8 border-red-600 bg-gradient-radial from-red-950 via-black to-black relative"
                   style={{ boxShadow: '0 0 100px #dc2626, inset 0 0 100px #dc2626' }}>
                
                {/* Spinning energy */}
                <div className="absolute inset-0 rounded-full border-2 border-red-500 animate-spin" style={{ animationDuration: '3s' }} />
                <div className="absolute inset-4 rounded-full border-2 border-red-400 animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
                
                {/* Center vortex */}
                <div className="absolute inset-1/4 rounded-full bg-red-900 animate-pulse flex items-center justify-center"
                     style={{ boxShadow: 'inset 0 0 50px #7f1d1d' }}>
                  <div className="text-center">
                    {portalStage < 5 && (
                      <p className="text-3xl font-bold animate-pulse">THE UPSIDE DOWN</p>
                    )}
                    
                    {/* Message from the upside down */}
                    {messageFromUpside && (
                      <p className="text-4xl font-bold animate-pulse mt-4" 
                         style={{ textShadow: '0 0 20px #dc2626' }}>
                        {messageFromUpside}
                      </p>
                    )}
                    
                    {/* Demogorgon silhouette */}
                    {demogorgonAppears && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Skull className="w-32 h-32 text-red-600 animate-pulse" 
                               style={{ filter: 'drop-shadow(0 0 30px #dc2626)' }} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Alphabet wall */}
        <div className="border-2 border-red-600 p-8 mt-8 relative" style={{ boxShadow: '0 0 15px #dc2626' }}>
          <h3 className="text-3xl font-bold mb-6 text-center">COMMUNICATE WITH THE OTHER SIDE</h3>
          <div className="grid grid-cols-7 gap-2 max-w-2xl mx-auto">
            {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter, i) => (
              <button
                key={i}
                className="border border-red-600 p-3 hover:bg-red-600 hover:text-black transition-all duration-200 text-lg font-bold relative group"
                style={{ textShadow: '0 0 5px #dc2626' }}
                onClick={() => {
                  setFlickerActive(true);
                  setTimeout(() => setFlickerActive(false), 200);
                }}
              >
                {letter}
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse" 
                     style={{ boxShadow: '0 0 10px #facc15' }} />
              </button>
            ))}
          </div>
          <p className="text-center mt-6 text-red-400 text-sm animate-pulse">Click letters to send a message...</p>
        </div>

        {/* Footer message */}
        <div className="text-center mt-16">
          <p className="text-4xl tracking-widest animate-pulse font-bold mb-4" style={{ textShadow: '0 0 20px #dc2626' }}>
            {lightsOut ? "IT'S HERE..." : "RUN"}
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <div className="w-3 h-3 bg-red-600 rounded-full animate-ping" />
            <div className="w-3 h-3 bg-red-600 rounded-full animate-ping" style={{ animationDelay: '0.2s' }} />
            <div className="w-3 h-3 bg-red-600 rounded-full animate-ping" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.7; }
          50% { transform: translateY(-100vh) translateX(50px); opacity: 0; }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        .animate-shake {
          animation: shake 0.5s;
        }
      `}</style>
    </div>
  );
}