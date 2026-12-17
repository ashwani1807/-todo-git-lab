// A tiny demo program. Run it with:  npm start
import { TodoManager, FEATURES_DONE } from "./todo";

const manager = new TodoManager();

console.log("Features done so far:", FEATURES_DONE);

// >>> ADD YOUR DEMO LINES BELOW THIS LINE <<<
// Person C Demo

manager.seed([
  {
    id: 1,
    title: "Buy milk",
    done: false,
    priority: "low"
  },
  {
    id: 2,
    title: "Pay rent",
    done: true,
    priority: "high"
  }
]);

manager.toggle(1);
manager.remove(2);

console.log("C's demo:", manager.dump());
//   Use console.log(...) to show your feature working.
manager.seed([
  { id: 1, title: "Buy milk", done: false, priority: "low" },
  { id: 2, title: "Pay rent", done: true, priority: "high" },
]);
console.log("B's demo:", manager.filter({ done: false }));
manager.add("Learn TypeScript", "high");

manager.addMany([
    "Buy milk",
    "Walk dog",
    "Read a book"
]);

console.log("A's demo:", manager.dump());
