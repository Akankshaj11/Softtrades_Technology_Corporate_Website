import { useEffect, useState } from "react";

type ParsedStat = {
  value: number;
  prefix: string;
  suffix: string;
  decimals: number;
};

export const parseStatValue = (raw: string): ParsedStat | null => {
  const match = raw.match(/^([^0-9.-]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numStr, suffix] = match;
  const value = Number(numStr);
  if (Number.isNaN(value)) return null;

  const decimals = numStr.includes(".") ? numStr.split(".")[1]?.length ?? 0 : 0;
  return { value, prefix, suffix, decimals };
};

export const useCountUp = (
  target: number,
  active: boolean,
  duration = 1400,
  decimals = 0,
) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!active) {
      setCurrent(0);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCurrent(Number((target * eased).toFixed(decimals)));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration, decimals]);

  return current;
};
