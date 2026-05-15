import { useEffect, useState } from "react";

import type { Todo } from "@repo/shared";

const TODOS_API_URL = "http://localhost:4000/todos";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTodos() {
      try {
        setIsLoading(true);
        setErrorMessage(null);

        const response = await fetch(TODOS_API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = (await response.json()) as Todo[];
        setTodos(data);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const message =
          error instanceof Error
            ? error.message
            : "Something went wrong while fetching todos.";

        setErrorMessage(message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadTodos();

    return () => {
      controller.abort();
    };
  }, []);

  const completedCount = todos.filter((todo) => todo.done).length;

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(254,240,138,0.35),_transparent_35%),linear-gradient(180deg,_#fffdf8_0%,_#f5efe3_100%)] text-stone-900">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-5 py-8 sm:px-8 lg:px-10">
        <header className="overflow-hidden rounded-[2rem] border border-stone-200/70 bg-white/80 p-6 shadow-[0_20px_70px_-40px_rgba(120,53,15,0.35)] backdrop-blur sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">
                Monorepo Learning Project
              </p>
              <h1 className="mt-3 font-['Georgia','Times_New_Roman',serif] text-4xl leading-tight text-stone-950 sm:text-5xl">
                Todo list from the Express API
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-stone-600">
                This screen fetches shared todo data from the backend and renders
                it with a small, responsive UI powered by React, Vite, and
                TailwindCSS.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                  Total
                </p>
                <p className="mt-2 text-3xl font-semibold text-amber-950">
                  {todos.length}
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  Done
                </p>
                <p className="mt-2 text-3xl font-semibold text-emerald-950">
                  {completedCount}
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="mt-8 flex-1 rounded-[2rem] border border-stone-200/70 bg-white/85 p-6 shadow-[0_20px_70px_-40px_rgba(41,37,36,0.25)] backdrop-blur sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-5">
            <div>
              <h2 className="font-['Georgia','Times_New_Roman',serif] text-2xl text-stone-950">
                Current todos
              </h2>
              <p className="mt-1 text-sm text-stone-500">
                Endpoint: <code className="rounded bg-stone-100 px-2 py-1 text-stone-700">{TODOS_API_URL}</code>
              </p>
            </div>

            <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-sm font-medium text-stone-600">
              Shared type: <code>@repo/shared</code>
            </span>
          </div>

          {isLoading ? (
            <div className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-stone-50/80 text-center">
              <div className="h-11 w-11 animate-spin rounded-full border-4 border-stone-200 border-t-amber-600" />
              <p className="mt-5 text-lg font-medium text-stone-700">
                Loading todos...
              </p>
              <p className="mt-2 max-w-md text-sm leading-6 text-stone-500">
                Waiting for the frontend to receive data from the Express API.
              </p>
            </div>
          ) : errorMessage ? (
            <div className="min-h-72 rounded-3xl border border-red-200 bg-red-50 p-6 text-center sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">
                Fetch failed
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-red-950">
                The API could not be reached.
              </h3>
              <p className="mt-3 text-sm leading-6 text-red-800">
                Make sure the backend is running on <code>http://localhost:4000</code>.
              </p>
              <p className="mt-4 rounded-2xl border border-red-200 bg-white/80 px-4 py-3 text-left font-mono text-sm text-red-900">
                {errorMessage}
              </p>
            </div>
          ) : (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {todos.map((todo) => (
                <li
                  key={todo.id}
                  className="group rounded-3xl border border-stone-200 bg-[linear-gradient(180deg,_rgba(255,255,255,0.98),_rgba(250,247,242,0.96))] p-5 shadow-[0_15px_35px_-30px_rgba(41,37,36,0.8)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-400">
                        Todo #{todo.id}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold text-stone-950">
                        {todo.title}
                      </h3>
                    </div>

                    <span
                      className={
                        todo.done
                          ? "rounded-full border border-emerald-300 bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800"
                          : "rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800"
                      }
                    >
                      {todo.done ? "Done" : "In progress"}
                    </span>
                  </div>

                  <div className="mt-6 h-2 overflow-hidden rounded-full bg-stone-200">
                    <div
                      className={
                        todo.done
                          ? "h-full w-full rounded-full bg-emerald-500"
                          : "h-full w-2/3 rounded-full bg-amber-500"
                      }
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
