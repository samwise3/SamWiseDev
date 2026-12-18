import { useEffect, useState } from 'react';

const BUBBLE_COUNT = 45;
const DURATION_MS = 3600; // longest bubble: 1.2s delay + 2.4s rise (the fish finishes sooner)

// Lives outside the component so the intro plays once per page load,
// not every time the visitor navigates back to the home page.
let hasPlayed = false;

const random = (min, max) => min + Math.random() * (max - min);

const makeBubbles = () =>
  Array.from({ length: BUBBLE_COUNT }, () => ({
    left: `${random(0, 100)}%`,
    // Squaring skews toward small bubbles with a few large ones
    '--size': `${8 + Math.random() ** 2 * 62}px`,
    '--sway': `${random(-40, 40)}px`,
    '--rise': `${random(1.5, 2.4)}s`,
    '--delay': `${random(0, 1.2)}s`,
  }));

// Ionicons "fish-outline", the same drawing as public/favicon.svg. Inlined so it
// is ready on first paint instead of waiting for the ion-icon script to load.
const Fish = () => (
  <div className="intro-fish">
    <svg viewBox="0 0 512 512" fill="none" stroke="currentColor" strokeWidth="32">
      <path strokeLinejoin="round" d="M240 152c-50.71 12.21-94.15 52.31-120.3 73.43a261.14 261.14 0 00-23.81-19.58C59.53 179.29 16 176 16 176s11.37 51.53 41.36 79.83C27.37 284.14 16 335.67 16 335.67s43.53-3.29 79.89-29.85a259.18 259.18 0 0023.61-19.41c26.1 21.14 69.74 61.34 120.5 73.59l-16 56c39.43-6.67 78.86-35.51 94.72-48.25C448 362 496 279 496 256c0-22-48-106-176.89-111.73C303.52 131.78 263.76 102.72 224 96z" />
      <circle cx="416" cy="239.99" r="16" fill="currentColor" stroke="none" />
      <path strokeLinecap="round" strokeMiterlimit="20" d="M378.37 356a199.22 199.22 0 010-200" />
    </svg>
  </div>
);

function BubbleIntro() {
  const [visible, setVisible] = useState(() => !hasPlayed);
  const [bubbles] = useState(makeBubbles);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      hasPlayed = true;
      setVisible(false);
    }, DURATION_MS);
    return () => clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      {/* Behind the page text: ocean backdrop and fish */}
      <div className="bubble-intro bubble-intro-back" aria-hidden="true">
        <Fish />
      </div>
      {/* In front of it: bubbles */}
      <div className="bubble-intro bubble-intro-front" aria-hidden="true">
        {bubbles.map((style, i) => (
          <span className="bubble" style={style} key={i} />
        ))}
      </div>
    </>
  );
}

export default BubbleIntro;
