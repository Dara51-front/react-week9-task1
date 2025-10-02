import { TodoList } from "./components/TodoList/TodoLits.jsx";
import { ToAddTodo } from "./components/ToAddTodo/ToAddTodo.jsx";
import { ControlPanel } from "./components/ControlPanel/ControlPanel.jsx";
import { TodoListProvider } from "./context.jsx";

export default function App() {
  return (
    <TodoListProvider>
      <ControlPanel />
      <ToAddTodo />
      <TodoList />
    </TodoListProvider>
  );
}
