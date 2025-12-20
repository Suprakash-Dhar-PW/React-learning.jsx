import styles from "./Button.module.css";

let Button = ({ onButtonClick, data }) => {
  return (
    <button className={styles.button} onClick={() => onButtonClick(data)}>
      {data}
    </button>
  );
};

export default Button;
