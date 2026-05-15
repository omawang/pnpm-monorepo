import type { Todo } from "@repo/shared";
import { readFileSync } from "node:fs";

const todosFile = new URL("./todos.json", import.meta.url);
const todos: Todo[] = JSON.parse(readFileSync(todosFile, "utf-8")) as Todo[];

export function getTodos(): Todo[] {
  return todos;
}
