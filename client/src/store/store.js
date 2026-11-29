import { legacy_createStore as createStore } from 'redux';
import reducer from './reducer';

// STORE: holds the state, lets you read it (getState), change it (dispatch) and watch it (subscribe)
const store = createStore(reducer);

export default store;
