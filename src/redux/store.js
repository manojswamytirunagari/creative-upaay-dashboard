import { createStore } from "redux";
import tasksReducer from "./tasksReducer";

// Save state to LocalStorage
const saveToLocalStorage = (state) => {
  try {
    localStorage.setItem("appState", JSON.stringify(state));
  } catch (e) {
    // ignore
  }
};

// Load state from LocalStorage
const loadFromLocalStorage = () => {
  try {
    const data = localStorage.getItem("appState");
    return data ? JSON.parse(data) : undefined;
  } catch (e) {
    return undefined;
  }
};

const persisted = loadFromLocalStorage();
const store = createStore(tasksReducer, persisted);

store.subscribe(() => saveToLocalStorage(store.getState()));

export default store;
