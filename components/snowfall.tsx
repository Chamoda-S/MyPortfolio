'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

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

type ShootingStar = {
  id: number;
  top: string;
  left: string;
  duration: string;
  delay: string;
  direction: 'forward' | 'reverse';
};

function isWinterSeason(date: Date) {
  return date.getMonth() === 11;
}

export function Snowfall() {
  const [isActive, setIsActive] = useState(false);
  const [shootingStars, setShootingStars] = useState<ShootingStar[]>([]);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const updateSeason = () => {
      const now = new Date();
      const shouldAnimate = isWinterSeason(now);
      setIsActive(shouldAnimate);
      document.documentElement.classList.toggle(
        'winter-season',
        shouldAnimate,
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

  useEffect(() => {
    if (!isActive || resolvedTheme !== 'dark') {
      setShootingStars([]);
      return;
    }

    let nextStarId = 0;
    let nextDirection: ShootingStar['direction'] =
      Math.random() < 0.5 ? 'forward' : 'reverse';
    let eventTimeout: ReturnType<typeof setTimeout>;
    const removalTimeouts = new Set<ReturnType<typeof setTimeout>>();

    const scheduleBurst = () => {
      const direction = nextDirection;
      nextDirection = direction === 'forward' ? 'reverse' : 'forward';

      const count = Math.random() < 0.22
        ? 2 + Math.floor(Math.random() * 2)
        : 1;
      const baseTop = direction === 'forward'
        ? Math.random() * 45
        : 35 + Math.random() * 40;
      const baseLeft = direction === 'forward'
        ? 70 + Math.random() * 25
        : 5 + Math.random() * 25;

      const burst = Array.from({ length: count }, (_, index) => {
        const duration = 1.2 + Math.random() * 0.5;
        const offset = (index - (count - 1) / 2) * 4;

        return {
          id: nextStarId++,
          top: `${Math.min(95, Math.max(5, baseTop + offset))}%`,
          left: `${Math.min(95, Math.max(5, baseLeft + offset))}%`,
          duration: `${duration}s`,
          delay: `${index * 0.12}s`,
          direction,
        };
      });

      setShootingStars((current) => [...current, ...burst]);

      const burstIds = new Set(burst.map((star) => star.id));
      const lifetime = Math.max(
        ...burst.map((star) => parseFloat(star.duration) * 1000),
      ) + (count - 1) * 120;
      let removalTimeout: ReturnType<typeof setTimeout>;
      removalTimeout = setTimeout(() => {
        setShootingStars((current) =>
          current.filter((star) => !burstIds.has(star.id)),
        );
        removalTimeouts.delete(removalTimeout);
      }, lifetime);
      removalTimeouts.add(removalTimeout);

      eventTimeout = setTimeout(
        scheduleBurst,
        2800 + Math.random() * 3200,
      );
    };

    eventTimeout = setTimeout(
      scheduleBurst,
      900 + Math.random() * 1400,
    );

    return () => {
      clearTimeout(eventTimeout);
      removalTimeouts.forEach(clearTimeout);
    };
  }, [isActive, resolvedTheme]);

  if (!isActive) return null;

  return (
    <>
      <div className="snowfall snowfall--light" aria-hidden="true">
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
      <div className="shooting-stars" aria-hidden="true">
        {shootingStars.map((star) => (
          <span
            key={star.id}
            className={`shooting-star shooting-star--${star.direction}`}
            style={{
              top: star.top,
              left: star.left,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>
    </>
  );
}
