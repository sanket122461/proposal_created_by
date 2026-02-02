import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Target } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FloatingHearts } from './FloatingHearts';

export function ProposalPage() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [isNoButtonMoving, setIsNoButtonMoving] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [showMessage, setShowMessage] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  // Messages shown BEFORE clicking NO (convincing messages)
  const beforeMessages = [
    "Think carefully... 🤔💕",
    "Are you really sure about this? 🥺",
    "My heart is in your hands! 💝",
    "This is a big decision... 💭",
    "Take your time, but choose wisely! ⏰",
  ];

  // Messages shown AFTER clicking/catching NO (funny & romantic)
  const afterMessages = [
    "HA! Caught the NO button! But why so mean? 😢",
    "You actually clicked it?! My heart! 💔",
    "Ouch! That hurt! But I'm not giving up! 💪❤️",
    "Really? You're breaking my heart here! 😭",
    "The NO button escaped! But my love won't! 💕",
    "You're making this hard for me! 😅",
    "I see you like games! Let's play more! 🎮",
    "Nice try! But I'm persistent! 😏",
    "You're testing my patience! But I'll wait! ⏰",
    "That was cold! But I still love you! ❄️❤️",
    "The button ran away again! Just like my hopes! 🏃💨",
    "You're enjoying this, aren't you? 😤",
    "My love is faster than your NO! 🏃‍♂️💨",
    "Clicked again?! You're trouble! 😈",
    "This is torture! Beautiful torture! 😅",
    "You're really making me work for this! 💦",
    "I'm not giving up! NEVER! 🔥",
    "The NO button is tired of running! 😴",
    "You and this button have something in common... both running from love! 🏃‍♀️💕",
    "Fine! Play hard to get! I love a challenge! 😎",
    "My finger is tired but my heart isn't! 💪❤️",
    "You're like a ninja with that NO button! 🥷",
    "This is like trying to catch a butterfly! 🦋",
    "Your resistance only makes you more attractive! 😍",
    "I'll chase this NO button around the world! 🌍",
    "You clicked it AGAIN?! You're mean but cute! 😤💕",
    "The NO button is your best friend now! 😂",
    "I'm starting to think you LIKE clicking NO! 🤔",
    "This is our first game together! Fun right? 🎯",
    "Every NO brings you closer to YES! 🎯",
    "The NO button is getting dizzy! 😵",
    "You're really good at this game! Too good! 🏆",
    "I admire your dedication to clicking NO! 😅",
    "The NO button needs a break! And so do I! 😴",
    "Plot twist: I'm enjoying this chase! 🏃",
    "You're the boss of the NO button! 👑",
    "This is the longest conversation we've had! 😂",
    "The NO button: 'Please stop clicking me!' 🙏",
    "You're one click away from YES! (Just 100 more NOs!) 😏",
    "I'm impressed by your commitment to NO! 💪",
    "The NO button is getting smaller... see? 👀",
    "YES button getting bigger... it's a sign! 🔮",
    "You're making me laugh with all these NOs! 😂",
    "This is like a workout for your finger! 💪",
    "The universe wants you to say YES! ✨",
    "Even the NO button wants you to click YES! 😅",
    "You're so stubborn! But I like that! 😏",
    "Fine! One more NO... then YES? 🥺",
    "The NO button is crying! Look what you did! 😭",
    "You're legendary at clicking NO! Hall of fame! 🏆",
    "This is getting ridiculous! In a cute way! 😊"
  ];

  const getRandomMessage = (messages: string[]) => {
    return messages[Math.floor(Math.random() * messages.length)];
  };

  const moveNoButton = () => {
    if (yesPressed) return;
    
    const button = noButtonRef.current;
    if (!button) return;

    setIsNoButtonMoving(true);

    // Calculate safe area to move button
    const padding = 50;
    const maxX = window.innerWidth - button.offsetWidth - padding;
    const maxY = window.innerHeight - button.offsetHeight - padding;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    setNoButtonPos({ x: randomX, y: randomY });
    
    // Make YES button bigger with each attempt
    setYesButtonSize(prev => Math.min(prev + 0.15, 4));

    setTimeout(() => setIsNoButtonMoving(false), 500);
  };

  const handleNoHover = () => {
    if (yesPressed || isNoButtonMoving) return;
    
    // Show message BEFORE clicking
    setCurrentMessage(getRandomMessage(beforeMessages));
    setShowMessage(true);
    
    // Move button away before click
    moveNoButton();
    
    setTimeout(() => setShowMessage(false), 3000);
  };

  const handleNoClick = () => {
    if (yesPressed) return;
    
    // Increment counter
    setNoCount(prev => prev + 1);
    
    // Show funny message AFTER catching the button
    const message = afterMessages[noCount % afterMessages.length];
    setCurrentMessage(message);
    setShowMessage(true);
    
    // Immediately move button to new position
    moveNoButton();
    
    // Small confetti burst for clicking NO
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#94a3b8', '#64748b', '#475569'],
      scalar: 0.8
    });
    
    setTimeout(() => setShowMessage(false), 3000);
  };

  const handleYesClick = () => {
    setYesPressed(true);
    
    // Epic confetti celebration
    const duration = 5000;
    const end = Date.now() + duration;
    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#feca57', '#ff6348', '#ee5a6f', '#ff1744', '#f50057'];

    (function frame() {
      confetti({
        particleCount: 10,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 10,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());

    // Multiple big bursts
    [300, 800, 1500, 2200].forEach(delay => {
      setTimeout(() => {
        confetti({
          particleCount: 150,
          spread: 180,
          origin: { y: 0.6 },
          colors: colors,
          shapes: ['circle', 'square'],
          scalar: 1.2
        });
      }, delay);
    });
  };

  if (yesPressed) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-pink-500 via-rose-500 to-red-500 overflow-hidden">
        <FloatingHearts />
        
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 1 }}
          className="text-center z-10 px-4"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: 0.5,
              repeat: Infinity,
              repeatDelay: 1
            }}
            className="text-9xl mb-8"
          >
            💖
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-5xl md:text-7xl font-black text-white mb-6"
          >
            YESSSS! 🎉
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-2xl md:text-4xl text-white/90 mb-4"
          >
            Finally! You said YES! ❤️
          </motion.p>

          {noCount > 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-xl md:text-2xl text-white/80 mb-8"
            >
              After {noCount} attempt{noCount !== 1 ? 's' : ''}! 😂
              <br />
              You really made me work for it! 💪
            </motion.p>
          )}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8"
          >
            You just made me the happiest person alive! 
            I promise to always make you smile and cherish every moment with you! 💕✨
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="flex flex-col gap-4 items-center"
          >
            <div className="flex gap-4 text-6xl">
              <motion.span animate={{ rotate: [0, 20, -20, 0] }} transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.5 }}>
                💑
              </motion.span>
              <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.6, repeat: Infinity }}>
                ❤️
              </motion.span>
              <motion.span animate={{ rotate: [0, -20, 20, 0] }} transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.3 }}>
                💝
              </motion.span>
            </div>

            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-4 space-y-2"
            >
              <p className="text-white text-lg font-semibold">
                Best decision ever made! 🌟
              </p>
              <p className="text-white/90 text-md">
                Get ready for amazing adventures together! 🚀
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 overflow-hidden">
      <FloatingHearts />
      
      {/* Sparkle Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
            className="absolute"
          >
            <Sparkles className="text-white" size={20} />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Main Content */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white/95 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          {/* Animated Heart Icon */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-8xl md:text-9xl mb-6"
          >
            💝
          </motion.div>

          {/* Question */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"
          >
            Will You Be My Girlfriend?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-700 mb-8"
          >
            I promise to make you the happiest! 🌹
          </motion.p>

          {/* Message Display */}
          <AnimatePresence mode="wait">
            {showMessage && (
              <motion.div
                key={currentMessage}
                initial={{ scale: 0.8, opacity: 0, y: -20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 20 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="mb-8 p-6 bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl border-2 border-pink-300 shadow-lg"
              >
                <p className="text-lg md:text-2xl font-bold text-pink-700">
                  {currentMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center relative min-h-[140px]">
            {/* YES Button */}
            <motion.button
              onClick={handleYesClick}
              whileHover={{ scale: yesButtonSize * 1.1 }}
              whileTap={{ scale: yesButtonSize * 0.95 }}
              animate={{ scale: yesButtonSize }}
              transition={{ type: 'spring' }}
              className="relative px-12 py-6 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-2xl md:text-3xl font-black rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all z-20"
            >
              <motion.span
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                YES! ❤️
              </motion.span>
              
              {/* Glow Effect */}
              <motion.div
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.7, 0.4]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-pink-400 rounded-full blur-xl -z-10"
              />
            </motion.button>

            {/* NO Button - Moves when hovered AND clicked */}
            <motion.button
              ref={noButtonRef}
              onMouseEnter={handleNoHover}
              onClick={handleNoClick}
              animate={noCount > 0 ? {
                x: noButtonPos.x,
                y: noButtonPos.y,
              } : {}}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
              style={noCount > 0 ? { position: 'fixed' } : {}}
              className={`px-8 py-4 bg-gradient-to-r from-gray-400 to-gray-500 text-white text-xl md:text-2xl font-bold rounded-full shadow-lg hover:shadow-xl transition-all ${
                noCount > 10 ? 'opacity-60 scale-90' : ''
              } ${noCount > 20 ? 'opacity-40 scale-75' : ''}`}
            >
              <span className="flex items-center gap-2">
                {noCount > 5 && <Target size={20} />}
                No 😢
                {noCount > 5 && '💨'}
              </span>
            </motion.button>
          </div>

          {/* Game Instructions */}
          {noCount > 2 && noCount < 10 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 text-sm text-purple-600 font-semibold italic"
            >
              🎮 The NO button is playing hard to get! Catch it if you can! 😏
            </motion.p>
          )}

          {noCount >= 10 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 text-sm text-rose-600 font-bold"
            >
              🎯 You're a pro at this game! But the YES button is getting HUGE! 👀
            </motion.p>
          )}

          {/* Stats Counter */}
          {noCount > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 flex flex-col md:flex-row gap-4 justify-center items-center text-sm"
            >
              <div className="px-6 py-3 bg-red-100 rounded-full border-2 border-red-300">
                <span className="font-bold text-red-700">
                  NO clicked: {noCount} time{noCount !== 1 ? 's' : ''} 🎯
                </span>
              </div>
              <div className="px-6 py-3 bg-green-100 rounded-full border-2 border-green-300">
                <span className="font-bold text-green-700">
                  YES button size: {(yesButtonSize * 100).toFixed(0)}% 📈
                </span>
              </div>
            </motion.div>
          )}

          {/* Encouraging message */}
          {noCount > 15 && (
            <motion.p
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring' }}
              className="mt-6 text-lg font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text"
            >
              💪 {noCount} attempts! You're really testing me! But I won't give up! 🔥
            </motion.p>
          )}
        </motion.div>

        {/* Bottom Emoji Decorations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex justify-center gap-6 text-6xl"
        >
          {['💕', '💖', '💗', '💓', '💝'].map((emoji, i) => (
            <motion.span
              key={i}
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
