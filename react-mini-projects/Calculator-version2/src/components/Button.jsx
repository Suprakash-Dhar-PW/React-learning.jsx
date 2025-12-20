import styles from "./Button.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
let Button = ({ onButtonClick, data }) => {
  return (
    <button className={`${styles.button} btn btn-primary`} onClick={() => onButtonClick(data)}>
      {data}
    </button>
  );
};

export default Button;
