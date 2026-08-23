"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import {
  addTodo,
  deleteTodo,
  getServerSnapshot,
  getSnapshot,
  subscribe,
  toggleTodo,
} from "@/lib/todo-store";

export default function TodoApp() {
  const todos = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    addTodo(input);
    setInput("");
    inputRef.current?.focus();
  }

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="flex min-h-screen w-full items-start justify-center bg-gradient-to-br from-indigo-50 via-white to-rose-50 px-4 py-16 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950 sm:items-center">
      <div className="w-full max-w-md rounded-3xl border border-black/5 bg-white/80 p-8 shadow-xl shadow-indigo-100/50 backdrop-blur-sm dark:border-white/10 dark:bg-neutral-900/80 dark:shadow-none">
        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            ToDo リスト
          </h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            {todos.length === 0
              ? "タスクを追加して始めましょう"
              : `残り ${remaining} 件 / 全 ${todos.length} 件`}
          </p>
        </header>

        <form onSubmit={handleAdd} className="mb-6 flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="新しいタスクを入力"
            className="flex-1 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-50 dark:placeholder:text-neutral-500 dark:focus:ring-indigo-900/40"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-neutral-300 dark:disabled:bg-neutral-700"
          >
            追加
          </button>
        </form>

        {todos.length === 0 ? (
          <p className="rounded-xl border border-dashed border-neutral-200 py-10 text-center text-sm text-neutral-400 dark:border-neutral-700 dark:text-neutral-500">
            タスクはまだありません
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="group flex items-center gap-3 rounded-xl border border-neutral-100 bg-white px-4 py-3 shadow-sm transition hover:border-neutral-200 dark:border-neutral-800 dark:bg-neutral-800/60 dark:hover:border-neutral-700"
              >
                <button
                  type="button"
                  onClick={() => toggleTodo(todo.id)}
                  aria-pressed={todo.done}
                  aria-label={todo.done ? "未完了に戻す" : "完了にする"}
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                    todo.done
                      ? "border-indigo-600 bg-indigo-600 text-white"
                      : "border-neutral-300 text-transparent hover:border-indigo-400 dark:border-neutral-600"
                  }`}
                >
                  <svg
                    viewBox="0 0 12 10"
                    fill="none"
                    className="h-2.5 w-2.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 5L4.5 8.5L11 1"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <span
                  className={`flex-1 truncate text-sm ${
                    todo.done
                      ? "text-neutral-400 line-through dark:text-neutral-500"
                      : "text-neutral-800 dark:text-neutral-100"
                  }`}
                >
                  {todo.text}
                </span>

                <button
                  type="button"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label="削除"
                  className="shrink-0 rounded-lg p-1.5 text-neutral-300 opacity-0 transition hover:bg-red-50 hover:text-red-500 group-hover:opacity-100 dark:text-neutral-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 5L15 15M15 5L5 15"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
