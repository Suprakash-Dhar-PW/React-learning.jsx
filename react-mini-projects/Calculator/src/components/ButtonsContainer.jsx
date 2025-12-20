import styles from "./ButtonsContainer.module.css";
import Button from "./Button";

let ButtonsContainer = ({ onButtonClick, data }) => {
  return (
    <div className={styles.buttonsContainer}>
      {data.map((item) => {
        return (
          <Button
            data={item.btnData}
            key={item.btnData}
            onButtonClick={onButtonClick}
          />
        );
      })}
    </div>
  );
};

export default ButtonsContainer;
