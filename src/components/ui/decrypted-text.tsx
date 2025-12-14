'use client';

import { useEffect, useState, useRef } from 'react';

interface DecryptedTextProps {
  text: string;
  speed?: number;
  className?: string;
  characters?: string;
  revealDirection?: 'start' | 'end' | 'center';
}

export function DecryptedText({
  text,
  speed = 50,
  className = '',
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*',
  revealDirection = 'start',
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(ref.current!);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;

    let iteration = 0;
    const totalLength = text.length;

    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            
            let revealed = false;
            if (revealDirection === 'start') {
              revealed = index < iteration;
            } else if (revealDirection === 'end') {
              revealed = index >= totalLength - iteration;
            } else {
              const center = Math.floor(totalLength / 2);
              const distance = Math.abs(index - center);
              revealed = distance < iteration / 2;
            }

            if (revealed) return char;
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join('')
      );

      if (iteration >= totalLength) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, speed);

    return () => clearInterval(interval);
  }, [isInView, text, speed, characters, revealDirection]);

  return (
    <span ref={ref} className={`font-mono ${className}`}>
      {displayText || text.split('').map(() => characters[0]).join('')}
    </span>
  );
}
