import Counter from './Counter';

export default function CounterPage() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Counter Component</h1>
      <p>Counters reset to 0 whenever their value exceeds 10.</p>
      
      {/* First instance: increments by +1 */}
      <Counter incrementBy={1} buttonColor="#2563eb" />
      
      {/* Second instance: increments by +2 */}
      <Counter incrementBy={2} buttonColor="#16a34a" />
    </main>
  );
}