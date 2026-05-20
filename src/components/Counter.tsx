import { useEffect, useState } from 'react';

interface CounterProps {
  target: number;
  label: string;
  duration?: number;
}

export default function Counter({ target, label, duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(target * progress));
        animationId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [target, duration]);

  return (
    <div className="text-center">
      <p className="text-3xl font-bold font-mono text-neon">{count}</p>
      <p className="text-gray-400 text-xs font-mono">{label}</p>
    </div>
  );
}
