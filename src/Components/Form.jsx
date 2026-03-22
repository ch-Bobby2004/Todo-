import { useState } from "react";
import styles from "./form.module.css";

export default function Form({ todos, setTodos }) {
  // const [todo, setTodo] = useSt"");
  const [todo, setTodo] = useState({name:"", done:false});

  function handleSubmit(event) {
    event.preventDefault();

    setTodos([...todos, todo]);
    setTodo({name:"", done:false});
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          className={styles.input}
          onChange={(e) => setTodo({name:e.target.value , done:false})}
          value={todo.name}
          type="text"
          placeholder="Add your task..."
        />
        <button className={styles.button} type="submit">
          Add
        </button>
      </form>
    </div>
  );
}