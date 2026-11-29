# COMP3123 Lab Exercise 10: Redux and JWT

**Student:** Nicholas Lee (101303788)

A small full-stack app that demonstrates **Redux** (React front end) and **JWT** (Express back end).

## Project structure

```
server/   Express API that signs and verifies JWTs (port 5000)
client/   React app that uses Redux (port 3000)
```

## How to run

Terminal 1 (API):
```
cd server
npm install
npm start
```

Terminal 2 (React):
```
cd client
npm install
npm start
```

Open http://localhost:3000. Demo login: **nicholas / password123**.
The client uses `"proxy": "http://localhost:5000"` so requests to `/api/...` reach the server.

## Part 1: Redux concepts

| Concept | What it is | Where in this project |
|---|---|---|
| **State** | One plain object that holds everything the app remembers: `{ counter, history, auth }` | `client/src/store/reducer.js` (`initialState`) |
| **Store** | The single object that holds the state. It offers `getState()`, `dispatch()` and `subscribe()` | `client/src/store/store.js` |
| **Reducer** | A pure function `(state, action) => newState`. It never edits the old state, it returns a new object | `client/src/store/reducer.js` |
| **Action** | A plain object with a `type` (and optional `payload`) that describes what happened, e.g. `{ type: 'counter/ADD_AMOUNT', payload: 5 }` | `client/src/store/actions.js` |
| **Dispatch** | The way to send an action to the store so the reducer runs | `useDispatch()` in `CounterDemo.js` and `AuthDemo.js` |
| **Subscribe** | Registers a function that runs every time the state changes | `store.subscribe` in `client/src/index.js` (console log) and `StateViewer.js` (notification counter) |

Data flow: **button click -> dispatch(action) -> reducer -> new state in the store -> subscribers notified -> UI re-renders**.

`react-redux` connects Redux to React: `<Provider store={store}>` makes the store available, `useSelector` reads state, and `useDispatch` sends actions.

## Part 2: JWT concepts

A **JSON Web Token** is a signed string in three parts separated by dots: `header.payload.signature`.

- **Header**: the algorithm and type, e.g. `{ "alg": "HS256", "typ": "JWT" }`
- **Payload**: the claims, e.g. user id, username, role, `iat` (issued at) and `exp` (expires)
- **Signature**: made from the header, payload and a secret key. If anyone changes the token, the signature no longer matches and the server rejects it.

The payload is only base64 encoded, not encrypted, so never put passwords in it.

Flow used in this app:
1. The client sends the username and password to `POST /api/login`.
2. The server checks them and returns a token signed with `jsonwebtoken` (`expiresIn: '2m'`).
3. The client dispatches `LOGIN_SUCCESS` so Redux keeps the token in state.
4. For protected data the client sends `Authorization: Bearer <token>` to `GET /api/profile`.
5. The `verifyToken` middleware checks the signature and expiry. It returns **401** for a missing, invalid or expired token.

## API

| Method | Route | Description |
|---|---|---|
| POST | `/api/login` | Body `{ username, password }`, returns `{ token }` or 401 |
| GET | `/api/profile` | Protected. Needs the Bearer token |

## What to try in the app

1. Press +1, -1, Add amount and Reset, and watch the state panel and the browser console (`[subscribe] state changed`).
2. Log in with a wrong password to see the error stored in Redux.
3. Log in correctly and look at the decoded header, payload and signature.
4. Press "Call protected route" (200). Wait 2 minutes and press it again to see "Token expired" (401).
5. Log out to clear the token from the store.

## Technologies

React 19, Redux 5, react-redux 9, Express 5, jsonwebtoken 9, cors.
