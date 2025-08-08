import React, { useEffect, useState, useRef } from 'react';
import CardStack from './components/CardStack';
import Controls from './components/Controls';
import Summary from './components/Summary';
import { makeCatUrl } from './utils/cataas';
import { motion, AnimatePresence } from 'framer-motion';

const DEFAULT_TOTAL = 15;

export default function App() {
  const [total] = useState(DEFAULT_TOTAL);
  const [deck, setDeck] = useState([]);
  const [liked, setLiked] = useState([]);
  const [history, setHistory] = useState([]);
  const [done, setDone] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading] = useState(true); // NEW: loading screen state
  const topRef = useRef(null);

  // Load cats initially
  useEffect(() => {
    loadCats();
  }, []);

  async function loadCats() {
    setLoading(true);
    const list = [];
    for (let i = 0; i < total; i++) {
      const url = makeCatUrl(i);
      await new Promise(res => {
        const img = new Image();
        img.onload = () => res();
        img.onerror = () => res();
        img.src = url;
      });
      list.push({ url });
    }
    setDeck(list);
    setLoading(false);
  }

  function handleSwipe(dir) {
    if (isAnimating) return;
    setIsAnimating(true);
    const top = deck[0];
    if (!top) return;

    setDeck(prev => prev.slice(1));
    setHistory(prev => [{ cat: top, decision: dir }, ...prev]);

    if (dir === 'like') {
      setLiked(prev => [top.url, ...prev]);
    }

    setTimeout(() => {
      setIsAnimating(false);
      if (deck.length <= 1) {
        setDone(true);
      }
    }, 400);
  }

  function handleLike() { handleSwipe('like'); }
  function handleNope() { handleSwipe('nope'); }

  function handleUndo() {
    const last = history[0];
    if (!last) return;

    setDeck(prev => [last.cat, ...prev]);
    setHistory(prev => prev.slice(1));

    if (last.decision === 'like') {
      setLiked(prev => {
        const copy = [...prev];
        const idx = copy.indexOf(last.cat.url);
        if (idx > -1) copy.splice(idx, 1);
        return copy;
      });
    }
    setDone(false);
  }

  function handleRestart() {
    setDeck([]);
    setLiked([]);
    setHistory([]);
    setDone(false);
    loadCats(); // reload with loading screen
  }

  // Show loading screen while cats are preloading
  if (loading) {
    return (
      <div 
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
          fontSize: '1.2rem',
          textAlign: 'center'
        }}
      >
        <div style={{
          border: '6px solid rgba(255,255,255,0.3)',
          borderTop: '6px solid white',
          borderRadius: '50%',
          width: '50px',
          height: '50px',
          animation: 'spin 1s linear infinite',
          marginBottom: '20px'
        }}></div>
        🐾 Finding your purrfect match…
      </div>
    );
  }

  return (
    <div className="app" role="application">
      <header className="header">
        <h1 className="title">Paws & Preferences 🐾</h1>
        <div className="counter">{total - deck.length} / {total}</div>
      </header>

      <main style={{ width: '100%' }}>
        <AnimatePresence>
          {!done ? (
            <motion.div key="game" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CardStack deck={deck} onSwipeTop={(dir) => handleSwipe(dir)} />
              <Controls onLike={handleLike} onNope={handleNope} onUndo={handleUndo} />
              <div style={{ marginTop: 8 }} className="liked-list" aria-live="polite">
                {liked.map((u, i) => <img key={i} src={u} alt={'liked ' + i} />)}
              </div>
            </motion.div>
          ) : (
            <Summary liked={liked} onRestart={handleRestart} />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
