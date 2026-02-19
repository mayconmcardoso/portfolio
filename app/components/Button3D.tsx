import styles from "./Button3D.module.scss";

export default function Button3D(props: { children: React.ReactNode }) {
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        className={`${styles.button} ${styles["button3d-bottom"]}`}
        aria-hidden="true"
        tabIndex={-1}
      >
        {props.children}
      </button>
      <button
        className={`${styles.button} ${styles["button3d-middle"]}`}
        aria-hidden="true"
        tabIndex={-1}
      >
        {props.children}
      </button>
      <button
        className={`${styles.button} ${styles["button3d-top"]}`}
      >
        {props.children}
      </button>
    </div>
  );
}