import { useEffect, useState } from 'react';

const BUBBLE_COUNT = 45;
const DURATION_MS = 3600; // longest bubble: 1.2s delay + 2.4s rise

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
    <div className="bubble-intro" aria-hidden="true">
      {bubbles.map((style, i) => (
        <span className="bubble" style={style} key={i} />
      ))}
    </div>
  );
}

export default BubbleIntro;
