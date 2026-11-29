import {
  INCREMENT, DECREMENT, ADD_AMOUNT, RESET,
  LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT,
} from './actions';

// STATE: one plain object that holds everything the app needs to remember
export const initialState = {
  counter: 0,
  history: [],                      // list of every action type that was dispatched
  auth: { token: null, error: null },
};

// REDUCER: a pure function (state, action) => new state. It never changes the old state;
// it returns a new object each time.
export default function reducer(state = initialState, action) {
  const history = [...state.history, action.type].slice(-8); // keep the last 8 actions

  switch (action.type) {
    case INCREMENT:
      return { ...state, counter: state.counter + 1, history };
    case DECREMENT:
      return { ...state, counter: state.counter - 1, history };
    case ADD_AMOUNT:
      return { ...state, counter: state.counter + action.payload, history };
    case RESET:
      return { ...state, counter: 0, history };
    case LOGIN_SUCCESS:
      return { ...state, auth: { token: action.payload, error: null }, history };
    case LOGIN_FAILURE:
      return { ...state, auth: { token: null, error: action.payload }, history };
    case LOGOUT:
      return { ...state, auth: { token: null, error: null }, history };
    default:
      return state;
  }
}
