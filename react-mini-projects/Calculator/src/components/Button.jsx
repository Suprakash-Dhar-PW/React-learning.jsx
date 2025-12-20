import styles from "./Button.module.css";

let Button = ({ data }) => {
  return <button className={styles.button}>{data}</button>;
};

export default Button;
