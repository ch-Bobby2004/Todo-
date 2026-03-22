import styles from "./todoitem.module.css";

export default function Todoitem({ item , todos , setTodos }) {
  function onDelete(item){
    setTodos( todos.filter((todo)=>todo!==item));
  }
  function handleClick(name){
   
    setTodos(todos.map((todo)=>todo.name === name ? {...todo,done:!todo.done}:todo));
    
  }
  const className = item.done ? styles.completed : "";
  return (
    <div className={styles.item}>
      <h3 className={className}  onClick={()=>handleClick(item.name)}>{item.name}</h3>
        <button
        className={styles.deleteBtn}
        onClick={() => onDelete(item)}
        title="Delete"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 24 24"
          width="20"
          height="20"
        >
          <path d="M3 6h18v2H3V6zm2 3h14l-1.5 12H6.5L5 9zm5 2v8h2v-8H10zm4 0v8h2v-8h-2zM9 4V2h6v2h5v2H4V4h5z"/>
        </svg>
      </button>
    </div>
  );
}