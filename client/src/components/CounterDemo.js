import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, addAmount, reset } from '../store/actions';

export default function CounterDemo() {
  const counter = useSelector((state) => state.counter);  // read from the store
  const dispatch = useDispatch();                         // dispatch sends an action to the store
  const [amount, setAmount] = useState(5);

  return (
    <section className="card">
      <h2>1. Redux demo: counter</h2>
      <p className="big">{counter}</p>
      <div className="row">
        <button onClick={() => dispatch(decrement())}>- 1</button>
        <button onClick={() => dispatch(increment())}>+ 1</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>
      <div className="row">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <button onClick={() => dispatch(addAmount(amount))}>Add amount</button>
      </div>
    </section>
  );
}
