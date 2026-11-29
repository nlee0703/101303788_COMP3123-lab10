import { useSelector } from 'react-redux';

export default function History() {
  const history = useSelector((state) => state.history);
  return (
    <section className="card">
      <h2>4. Actions dispatched (last 8)</h2>
      {history.length === 0 ? <p>Nothing dispatched yet. Press a button above.</p> : (
        <ol>{history.map((type, i) => <li key={i}><code>{type}</code></li>)}</ol>
      )}
    </section>
  );
}
