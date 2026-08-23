export type Todo = {
  id: string;
  text: string;
  done: boolean;
};

const STORAGE_KEY = "todo-app:todos";

type Listener = () => void;
const listeners = new Set<Listener>();
let cache: Todo[] | null = null;

function readFromStorage(): Todo[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Todo[]) : [];
  } catch {
    return [];
  }
}

function current(): Todo[] {
  if (cache === null) cache = readFromStorage();
  return cache;
}

function commit(todos: Todo[]) {
  cache = todos;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function getSnapshot(): Todo[] {
  return current();
}

export function getServerSnapshot(): Todo[] {
  return [];
}

export function addTodo(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return;
  commit([{ id: crypto.randomUUID(), text: trimmed, done: false }, ...current()]);
}

export function toggleTodo(id: string) {
  commit(current().map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
}

export function deleteTodo(id: string) {
  commit(current().filter((t) => t.id !== id));
}
