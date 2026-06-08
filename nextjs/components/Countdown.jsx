'use client';

import { useState, useEffect, Fragment } from 'react';

const PARTS = [
  ['d', 'Dagen'],
  ['h', 'Uur'],
  ['m', 'Min'],
  ['s', 'Sec'],
];

export default function Countdown() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const target = new Date('2026-09-26T08:00:00').getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="countdown" aria-label="Aftellen tot het evenement">
      {PARTS.map(([k, label], i) => (
        <Fragment key={k}>
          {i > 0 && <div className="cd-sep">:</div>}
          <div className="cd-box">
            <div className="cd-num">{String(t[k]).padStart(2, '0')}</div>
            <div className="cd-lab">{label}</div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
