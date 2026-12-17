// ======================================================================
//  src/todo.ts  --  THE ONE SHARED FILE
//
//  Person A, B and C ALL edit this same file on different branches.
//  That is on purpose: it is how you will meet merge conflicts.
//
//  RULES
//   1. Only write code at the ">>> ADD YOUR ... BELOW THIS LINE <<<" markers.
//   2. Do NOT delete or move the marker lines. Do not reformat the file.
//   3. Do NOT copy code from your teammates. Build your own part.
// ======================================================================

// ---------- 1. SHARED TYPES ------------------------------------------

// A "union type": a Priority can only be one of these three strings.
export type Priority = "low" | "medium" | "high";

// An "interface": describes the shape of one todo item.
export interface Todo {
  id: number;
  title: string;
  done: boolean;
  priority: Priority;
}

// >>> ADD YOUR NEW TYPES BELOW THIS LINE <<<
//   B: TodoFilter  (see your task card)
//   C: TodoUpdate  (see your task card)
// Person C: fields that can be updated
export type TodoUpdate = Partial<Omit<Todo, "id">>;
export interface TodoFilter {
  done?: boolean;
  priority?: Priority;
  search?: string;
}

// ---------- 2. PROGRESS TRACKER --------------------------------------
// When your feature is finished, edit THIS line and add your feature name.
//   A -> "add"     B -> "filter"     C -> "update-delete"
// (Yes, all three of you edit the same line. Expect a conflict!)
export const FEATURES_DONE: string[] = ["add", "filter", "update-delete"];


// ---------- 3. THE TODO MANAGER --------------------------------------
export class TodoManager {
  // "private" means only code inside this class can touch these.
  private todos: Todo[] = [];
  private nextId = 1;

  // ---- Helpers provided for you (do not edit) ----
  // Put ready-made todos into the manager. Used by the tests so that
  // B and C can test their code without waiting for A's add().
  seed(items: Todo[]): void {
    this.todos = items.map((t) => ({ ...t }));
    const biggest = this.todos.reduce((max, t) => Math.max(max, t.id), 0);
    this.nextId = biggest + 1;
  }

  // Returns a copy of the list so tests can look inside.
  dump(): Todo[] {
    return this.todos.map((t) => ({ ...t }));
  }
    // ----- Person C: update / delete -----

  update(id: number, changes: TodoUpdate): Todo {
    const todo = this.todos.find((t) => t.id === id);

    if (todo === undefined) {
      throw new Error(`Todo ${id} not found`);
    }

    if (changes.title !== undefined) {
      todo.title = changes.title;
    }

    if (changes.done !== undefined) {
      todo.done = changes.done;
    }

    if (changes.priority !== undefined) {
      todo.priority = changes.priority;
    }

    return todo;
  }

  toggle(id: number): Todo {
    const todo = this.todos.find((t) => t.id === id);

    if (todo === undefined) {
      throw new Error(`Todo ${id} not found`);
    }

    todo.done = !todo.done;

    return todo;
  }
  remove(id: number): boolean {
  const before = this.todos.length;

  this.todos = this.todos.filter((t) => t.id !== id);

  return this.todos.length < before;
}
removeCompleted(): number {
  const before = this.todos.length;

  this.todos = this.todos.filter((t) => !t.done);

  return before - this.todos.length;
}
markAllDone(): number {
  let count = 0;

  for (const todo of this.todos) {
    if (!todo.done) {
      todo.done = true;
      count++;
    }
  }

  return count;
}
clearAll(): void {
  this.todos = [];
}

  // ----- end of Person C -----

  // >>> ADD YOUR METHODS BELOW THIS LINE <<<
  add(title: string, priority: Priority = "medium"): Todo {
    const trimmedTitle = title.trim();

    if (trimmedTitle === "") {
      throw new Error("Title cannot be empty");
    }

    const todo: Todo = {
      id: this.nextId,
      title: trimmedTitle,
      done: false,
      priority: priority
    };

    this.nextId++;

    this.todos.push(todo);

    return todo;
  }
  
  addMany(titles: string[]): Todo[] {
    const addedTodos: Todo[] = [];

    for (const title of titles) {
      if (title.trim() === "") {
        continue;
      }

      addedTodos.push(this.add(title));
    }

    return addedTodos;
  }
  //   A: add(), addMany()
  //   B: getAll(), getById(), filter()
    // ----- Person B: get / filter -----
  getAll(): Todo[] {
    return [...this.todos];
  }

  getById(id: number): Todo | undefined {
    return this.todos.find((t) => t.id === id);
  }

  filter(options: TodoFilter = {}): Todo[] {
    return this.todos.filter((t) => {
      if (options.done !== undefined && t.done !== options.done) return false;
      if (options.priority !== undefined && t.priority !== options.priority) return false;
      if (options.search !== undefined && !t.title.toLowerCase().includes(options.search.toLowerCase())) return false;
      return true;
    });
  }
  // ----- end of Person B -----
  //   C: update(), toggle(), remove(), removeCompleted(), markAllDone(), clearAll()
  //
  //   Start your block with   // ----- Person X: what you built -----
  //   End your block with     // ----- end of Person X -----
  //   (the end line keeps your code in one piece when Git merges it)
}
