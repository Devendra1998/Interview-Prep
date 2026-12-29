/**
 * Topic: Mini Redux Store (with Middleware) & Fine-Grained Signals Engine
 * Run: node 02-state-management-redux-and-signals.js
 */
"use strict";

// 1. Mini Redux Store + Middleware
function createStore(reducer, initialState, enhancer) {
  if (enhancer) return enhancer(createStore)(reducer, initialState);
  let state = initialState;
  const listeners = new Set();

  return {
    getState: () => state,
    dispatch(action) {
      state = reducer(state, action);
      for (const l of listeners) l();
      return action;
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

function applyMiddleware(...middlewares) {
  return (createStoreFn) => (reducer, preloaded) => {
    const store = createStoreFn(reducer, preloaded);
    let dispatch = () => {
      throw new Error("Dispatching while constructing middleware is disallowed");
    };
    const api = { getState: store.getState, dispatch: (a) => dispatch(a) };
    const chain = middlewares.map((mw) => mw(api));
    dispatch = chain.reduceRight((next, mw) => mw(next), store.dispatch);
    return { ...store, dispatch };
  };
}

// 2. Mini Signal + Effect Reactivity Engine
let activeEffect = null;

function createSignal(initial) {
  let value = initial;
  const subs = new Set();
  return [
    () => {
      if (activeEffect) subs.add(activeEffect);
      return value;
    },
    (next) => {
      if (Object.is(next, value)) return;
      value = next;
      for (const fn of [...subs]) fn();
    },
  ];
}

function effect(fn) {
  const runner = () => {
    activeEffect = runner;
    try {
      fn();
    } finally {
      activeEffect = null;
    }
  };
  runner();
}

// --- Tests ---
const dispatchedLog = [];
const loggerMw = () => (next) => (action) => {
  dispatchedLog.push(action.type);
  return next(action);
};
const counterReducer = (s = { count: 0 }, a) =>
  a.type === "INC" ? { count: s.count + 1 } : s;

const store = createStore(counterReducer, undefined, applyMiddleware(loggerMw));
store.dispatch({ type: "INC" });
store.dispatch({ type: "INC" });
console.log("Redux state:", store.getState(), "log:", dispatchedLog);

const [count, setCount] = createSignal(1);
const doubled = [];
effect(() => doubled.push(count() * 2));
setCount(5);
setCount(5); // Object.is prevents redundant trigger!
console.log("Signal effect log:", doubled); // [2, 10]
