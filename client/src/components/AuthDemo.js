import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loginSuccess, loginFailure, logout } from '../store/actions';

// Turn one base64url piece of a JWT back into an object (this is only decoding, not verifying).
function decodePart(part) {
  const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(atob(base64));
}

export default function AuthDemo() {
  const { token, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [username, setUsername] = useState('nicholas');
  const [password, setPassword] = useState('password123');
  const [profile, setProfile] = useState(null);

  const login = async (e) => {
    e.preventDefault();
    setProfile(null);
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (res.ok) dispatch(loginSuccess(data.token));
    else dispatch(loginFailure(data.message));
  };

  const getProfile = async () => {
    const res = await fetch('/api/profile', {
      headers: { Authorization: `Bearer ${token}` }, // the token travels in this header
    });
    const data = await res.json();
    setProfile({ status: res.status, ...data });
  };

  const parts = token ? token.split('.') : null;
  const header = parts ? decodePart(parts[0]) : null;
  const payload = parts ? decodePart(parts[1]) : null;

  return (
    <section className="card">
      <h2>3. JWT demo: login and protected route</h2>

      {!token && (
        <form onSubmit={login}>
          <div className="row">
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" />
            <button type="submit">Log in</button>
          </div>
          {error && <p className="error">{error}</p>}
          <p className="hint">Demo user: nicholas / password123. Try a wrong password too.</p>
        </form>
      )}

      {token && (
        <>
          <p><b>Logged in.</b> The server signed this token and Redux stored it in the state.</p>
          <p className="token">
            <span className="p1">{parts[0]}</span>.<span className="p2">{parts[1]}</span>.<span className="p3">{parts[2]}</span>
          </p>
          <div className="grid">
            <div><h4>Header</h4><pre>{JSON.stringify(header, null, 2)}</pre></div>
            <div>
              <h4>Payload</h4>
              <pre>{JSON.stringify({ ...payload, iat: new Date(payload.iat * 1000).toLocaleTimeString(), exp: new Date(payload.exp * 1000).toLocaleTimeString() }, null, 2)}</pre>
            </div>
            <div><h4>Signature</h4><pre>{parts[2].slice(0, 20)}...{'\n'}(proves the token was not changed)</pre></div>
          </div>
          <div className="row">
            <button onClick={getProfile}>Call protected route</button>
            <button onClick={() => dispatch(logout())}>Log out</button>
          </div>
          {profile && (
            <pre className={profile.status === 200 ? 'ok' : 'error'}>
              {`GET /api/profile -> ${profile.status}\n` + JSON.stringify(profile.status === 200 ? { message: profile.message } : { message: profile.message }, null, 2)}
            </pre>
          )}
          <p className="hint">The token expires after 2 minutes. Wait, then call the route again to see "Token expired".</p>
        </>
      )}
    </section>
  );
}
