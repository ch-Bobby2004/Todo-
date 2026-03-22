import styles from "./footer.module.css";

export default function Footer({ completedTodos, totalTodos }) {
  return (
    <div className={styles.footer}>
  <span className={styles.footerText}>
  <span className={styles.label}>Completed Todos: {completedTodos}</span> <br />
  <span className={styles.label}>Total Todos: {totalTodos}</span>
</span>
    </div>
  );
}