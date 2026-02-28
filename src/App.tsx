/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Gift, MessageSquare, Sparkles } from 'lucide-react';

// --- Components ---

const FloatingHearts = ({ active }: { active: boolean }) => {
  const [hearts, setHearts] = useState<{ id: number; left: string; duration: string; size: string }[]>([]);

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        left: Math.random() * 100 + '%',
        duration: (Math.random() * 3 + 3) + 's',
        size: (Math.random() * 1 + 1) + 'rem'
      };
      setHearts(prev => [...prev, newHeart]);
      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, 6000);
    }, 400);
    return () => clearInterval(interval);
  }, [active]);

  return (
    <>
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="heart text-romantic-rose"
          style={{
            left: heart.left,
            animationDuration: heart.duration,
            fontSize: heart.size,
            bottom: '-50px'
          }}
        >
          ❤️
        </div>
      ))}
    </>
  );
};

export default function App() {
  const [surpriseActive, setSurpriseActive] = useState(false);

  const handleSurprise = () => {
    setSurpriseActive(true);
    setTimeout(() => setSurpriseActive(false), 10000);
  };

  return (
    <div className="min-h-screen selection:bg-romantic-rose selection:text-white">
      <FloatingHearts active={surpriseActive} />
      
      {/* 1. Landing Page */}
      <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="text-center z-10"
        >
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-romantic-rose font-serif italic text-xl md:text-2xl mb-4"
          >
            Today is a special day...
          </motion.h2>
          <motion.h1 
            className="text-5xl md:text-8xl font-display text-romantic-dark mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 100 }}
          >
            Happy Birthday, <span className="text-romantic-rose">Saranya</span> 🎉💖
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="text-romantic-dark/60 max-w-md mx-auto text-lg"
          >
            Scroll down to see a little something I made for you.
          </motion.p>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 text-romantic-rose/40"
        >
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-current rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* 2. Personal Message Section */}
      <section className="py-24 px-6 bg-white/30">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 relative"
          >
            <Heart className="absolute -top-6 -left-6 text-romantic-rose fill-romantic-rose w-12 h-12 opacity-20" />
            <h3 className="font-serif text-3xl text-romantic-rose mb-8 flex items-center gap-3">
              <MessageSquare className="w-6 h-6" /> A Letter for You
            </h3>
            <div className="space-y-6 text-lg leading-relaxed text-romantic-dark/80 font-serif italic">
              <p>Dear Saranya,</p>
              <p>
                On this beautiful day, I wanted to take a moment to tell you how much of a difference you make just by being yourself. 
                Your smile has a way of brightening up even the dullest moments, and your kindness is something I truly admire.
              </p>
              <p>
                I hope this year brings you as much joy as you bring to those around you. May you achieve everything you've ever dreamed of, 
                and may your day be filled with laughter, love, and all your favorite things.
              </p>
              <p>
                You deserve the world, and I hope this small surprise brings a smile to your face today.
              </p>
              <p className="pt-4">With warmth and respect,</p>
              <p className="font-display text-3xl text-romantic-rose">Someone who thinks you're amazing</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Memory / Wishes Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-center font-display text-5xl text-romantic-dark mb-16">Birthday Wishes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Happiness", text: "May your heart always be full of joy and your face always wearing a smile.", icon: <Sparkles /> },
              { title: "Success", text: "Wishing you the strength to chase your dreams and the wisdom to achieve them.", icon: <Gift /> },
              { title: "Love", text: "May you be surrounded by people who cherish you as much as you deserve.", icon: <Heart /> }
            ].map((wish, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="glass-card p-8 text-center"
              >
                <div className="inline-flex p-4 rounded-full bg-romantic-rose/10 text-romantic-rose mb-6">
                  {wish.icon}
                </div>
                <h4 className="text-xl font-serif font-bold mb-4">{wish.title}</h4>
                <p className="text-romantic-dark/70">{wish.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Surprise Element */}
      <section className="py-24 text-center bg-romantic-rose/5">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block"
        >
          <button
            onClick={handleSurprise}
            className="px-10 py-4 bg-romantic-rose text-white rounded-full text-xl font-bold shadow-xl hover:shadow-romantic-rose/40 transition-shadow flex items-center gap-3"
          >
            <Gift className="animate-bounce" /> Click for a Surprise 🎁
          </button>
        </motion.div>
        <AnimatePresence>
          {surpriseActive && (
            <motion.p
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-8 text-2xl font-display text-romantic-rose"
            >
              You're the best! ✨💖
            </motion.p>
          )}
        </AnimatePresence>
      </section>


      {/* 7. Final Section */}
      <footer className="py-32 px-6 text-center bg-romantic-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 text-4xl">✨</div>
          <div className="absolute bottom-20 right-20 text-4xl">💖</div>
          <div className="absolute top-1/2 left-1/4 text-4xl">🌸</div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="relative z-10"
        >
          <h2 className="text-4xl md:text-6xl font-display mb-8">
            Happy Birthday once again, Saranya!
          </h2>
          <p className="text-xl md:text-2xl font-serif italic text-white/70 max-w-2xl mx-auto">
            "I hope this small surprise made you smile today 💫"
          </p>
          <div className="mt-12 flex justify-center gap-4">
            <div className="w-12 h-1 bg-romantic-rose rounded-full" />
            <Heart className="text-romantic-rose fill-romantic-rose" />
            <div className="w-12 h-1 bg-romantic-rose rounded-full" />
          </div>
        </motion.div>
      </footer>
    </div>
  );
}
