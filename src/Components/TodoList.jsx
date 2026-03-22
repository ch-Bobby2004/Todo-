import Todoitem from "./Todoitem";
import styles from "./todolist.module.css";

export default function TodoList({ todos ,setTodos}) {
  const sortedTodos = todos.slice().sort((a,b)=>Number(a.done - b.done))
  return (
    <div className={styles.container}>
      {todos.length === 0 ? (
        <p className={styles.empty}>No tasks yet 🚀</p>
      ) : (
        sortedTodos.map((item) => (
          <Todoitem key={item.name} item={item} todos={todos} setTodos={setTodos} />
        ))
      )}
    </div>
  );
}