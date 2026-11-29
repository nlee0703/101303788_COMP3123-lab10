import CounterDemo from './components/CounterDemo';
import StateViewer from './components/StateViewer';
import AuthDemo from './components/AuthDemo';
import History from './components/History';

function App() {
  return (
    <div className="app">
      <h1>Lab Exercise 10: Redux and JWT</h1>
      <p className="sub">Nicholas Lee - 101303788 - COMP3123</p>
      <CounterDemo />
      <StateViewer />
      <AuthDemo />
      <History />
    </div>
  );
}

export default App;
