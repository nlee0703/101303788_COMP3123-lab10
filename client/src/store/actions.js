// ACTION TYPES: plain strings that name what happened
export const INCREMENT = 'counter/INCREMENT';
export const DECREMENT = 'counter/DECREMENT';
export const ADD_AMOUNT = 'counter/ADD_AMOUNT';
export const RESET = 'counter/RESET';
export const LOGIN_SUCCESS = 'auth/LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'auth/LOGIN_FAILURE';
export const LOGOUT = 'auth/LOGOUT';

// ACTION CREATORS: functions that return an action, which is a plain object with a "type"
export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });
export const addAmount = (amount) => ({ type: ADD_AMOUNT, payload: amount });
export const reset = () => ({ type: RESET });
export const loginSuccess = (token) => ({ type: LOGIN_SUCCESS, payload: token });
export const loginFailure = (message) => ({ type: LOGIN_FAILURE, payload: message });
export const logout = () => ({ type: LOGOUT });
