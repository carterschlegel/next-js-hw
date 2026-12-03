'use client';

import { useState } from 'react';

interface CounterProps {
  incrementBy: number;
  buttonColor: string;
}

export default function Counter({ incrementBy, buttonColor }: CounterProps) {
  const [count, setCount] = useState<number>(0);

  const handleIncrement = () => {
    const nextCount = count + incrementBy;
    // Reset to 0 whenever the value exceeds 10
    if (nextCount > 10) {
      setCount(0);
    } else {
      setCount(nextCount);
    }
  };

  return (
    <div style={{ margin: '1rem 0', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <p style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
        Current Count: <strong>{count}</strong>
      </p>
      <button
        onClick={handleIncrement}
        style={{
          backgroundColor: buttonColor,
          color: 'white',
          padding: '0.5rem 1rem',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '1rem',
        }}
      >
        +{incrementBy}
      </button>
    </div>
  );
}