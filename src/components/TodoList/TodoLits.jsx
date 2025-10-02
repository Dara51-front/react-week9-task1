import { Todo } from "../Todos/Todos";
import { AppContext } from "../../context";
import { useContext } from "react";
import styles from "../../App.module.css";

export const TodoList = () => {
  const { isFoundTodo, getTodoList, toDeleteTodo, onCheckTodoChange } =
    useContext(AppContext);

  return (
    <>
      {isFoundTodo ? (
        <div className={styles.listTodos}>
          {getTodoList().map(({ id, completed, title }) => (
            <Todo
              key={id}
              id={id}
              completed={completed}
              title={title}
              toDeleteTodo={toDeleteTodo}
              onCheckTodoChange={onCheckTodoChange}
            />
          ))}
        </div>
      ) : (
        <div className={styles.notFoundDiv}>{"Ничего не найдено:("}</div>
      )}
    </>
  );
};
