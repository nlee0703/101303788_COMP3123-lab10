import { useEffect, useState } from 'react';
import { useStore } from 'react-redux';

// Shows the live state and uses store.subscribe directly to count how often the store notifies us.
export default function StateViewer() {
  const store = useStore();
  const [notifications, setNotifications] = useState(0);
  const [snapshot, setSnapshot] = useState(store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setNotifications((n) => n + 1);
      setSnapshot(store.getState());
    });
    return unsubscribe; // stop listening when the component goes away
  }, [store]);

  const shown = {
    ...snapshot,
    auth: { ...snapshot.auth, token: snapshot.auth.token ? snapshot.auth.token.slice(0, 25) + '...' : null },
  };

  return (
    <section className="card">
      <h2>2. Live state and subscribe</h2>
      <p>This panel called <code>store.subscribe</code>. It has been notified <b>{notifications}</b> time(s).</p>
      <pre>{JSON.stringify(shown, null, 2)}</pre>
    </section>
  );
}
