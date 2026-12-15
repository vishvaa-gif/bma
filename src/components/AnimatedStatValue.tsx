import { useEffect, useMemo, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

interface AnimatedStatValueProps {
  value: string;
  className?: string;
}

const UPPER_ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER_ALPHA = 'abcdefghijklmnopqrstuvwxyz';

function getInitialDisplay(value: string): string {
  const numericMatch = value.match(/^(\d+)(.*)$/);
  if (numericMatch) {
    return `0${numericMatch[2] ?? ''}`;
  }
  return Array.from(value)
    .map((char) => {
      if (char >= 'A' && char <= 'Z') return 'A';
      if (char >= 'a' && char <= 'z') return 'a';
      return char;
    })
    .join('');
}

/**
 * Smoothly counts numeric stats up from 0 to their target value (e.g. 1992, 500+, 150+)
 * and rolls alphabetic stats (e.g. Pan-India) monotonically from A/a to each target letter
 * once scrolled into view, with zero flicker or layout jump.
 */
export function AnimatedStatValue({ value, className = '' }: AnimatedStatValueProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const hasStartedRef = useRef(false);
  const rafRef = useRef<number>(0);

  const initialText = useMemo(() => getInitialDisplay(value), [value]);
  const [display, setDisplay] = useState<string>(initialText);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion === true) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setDisplay(value);
      hasStartedRef.current = true;
      return;
    }

    if (!isInView || hasStartedRef.current) return;
    hasStartedRef.current = true;

    const startTime = performance.now();
    const numericMatch = value.match(/^(\d+)(.*)$/);

    if (numericMatch) {
      const target = Number(numericMatch[1]);
      const suffix = numericMatch[2] ?? '';
      const duration = target >= 1000 ? 2100 : 1850;
      let lastRendered = `0${suffix}`;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 2.4);
        const current = Math.round(eased * target);
        const nextText = progress >= 1 ? value : `${current}${suffix}`;

        if (nextText !== lastRendered) {
          lastRendered = nextText;
          setDisplay(nextText);
        }

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    } else {
      const chars = Array.from(value);
      const duration = 2000;
      let lastRendered = initialText;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const nextText =
          progress >= 1
            ? value
            : chars
                .map((char, index) => {
                  const isUpper = char >= 'A' && char <= 'Z';
                  const isLower = char >= 'a' && char <= 'z';
                  if (!isUpper && !isLower) return char;

                  const alphabet = isUpper ? UPPER_ALPHA : LOWER_ALPHA;
                  const targetIdx = alphabet.indexOf(char);

                  // Smooth left-to-right staggered progression with no wrap-around glitch
                  const charStart = (index / Math.max(chars.length, 1)) * 0.42;
                  const charEnd = Math.min(charStart + 0.58, 1);

                  if (progress <= charStart) return isUpper ? 'A' : 'a';
                  if (progress >= charEnd) return char;

                  const local = (progress - charStart) / (charEnd - charStart);
                  const eased = 1 - Math.pow(1 - local, 2);
                  const letterIdx = Math.min(
                    targetIdx,
                    Math.round(eased * targetIdx)
                  );
                  return alphabet[letterIdx];
                })
                .join('');

        if (nextText !== lastRendered) {
          lastRendered = nextText;
          setDisplay(nextText);
        }

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    }
  }, [isInView, prefersReducedMotion, value, initialText]);

  return (
    <p
      ref={ref}
      className={`whitespace-nowrap ${className}`}
      aria-label={value}
    >
      <span aria-hidden="true">{display}</span>
    </p>
  );
}
