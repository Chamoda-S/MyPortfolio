'use client';

import { useEffect, useState } from 'react';

const particles = Array.from({ length: 42 }, (_, index) => {
  const duration = 9 + ((index * 7) % 10);
  const isFlake = index % 4 === 0;
  const size = isFlake ? 12 + ((index * 5) % 9) : 2 + ((index * 3) % 4);

  return {
    id: index,
    left: `${(index * 37) % 100}%`,
    duration: `${duration}s`,
    delay: `${-((index * 13) % duration)}s`,
    size: `${size}px`,
    type: isFlake ? 'flake' : 'snow',
    symbol: ['❄', '❅', '❆'][(index / 4) % 3],
  };
});

function isSnowfallSeason(date: Date) {
  return date.getMonth() === 11;
}

export function Snowfall() {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const updateSeason = () => {
      const now = new Date();
      const isWinterSeason = isSnowfallSeason(now);
      setIsActive(isWinterSeason);
      document.documentElement.classList.toggle(
        'winter-season',
        isWinterSeason,
      );

      const nextMidnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
      );
      timeoutId = setTimeout(
        updateSeason,
        nextMidnight.getTime() - now.getTime(),
      );
    };

    updateSeason();
    return () => {
      clearTimeout(timeoutId);
      document.documentElement.classList.remove('winter-season');
    };
  }, []);

  if (!isActive) return null;

  return (
    <div className="snowfall" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className={`snowfall__particle snowfall__particle--${particle.type}`}
          style={{
            left: particle.left,
            animationDuration: particle.duration,
            animationDelay: particle.delay,
            fontSize: particle.type === 'flake' ? particle.size : undefined,
            width: particle.type === 'snow' ? particle.size : undefined,
            height: particle.type === 'snow' ? particle.size : undefined,
          }}
        >
          {particle.type === 'flake' ? particle.symbol : null}
        </span>
      ))}
    </div>
  );
}
