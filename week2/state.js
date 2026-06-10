export let state = {
  employees: [
    { id: 1, name: "Harshini", score: 70, present: true },
    { id: 2, name: "Sree", score: 85, present: false }
  ]
};

let listeners = [];

export function subscribe(fn) {
  listeners.push(fn);
}

export function setState(newState) {
  state = { ...state, ...newState };
  listeners.forEach(fn => fn());
}