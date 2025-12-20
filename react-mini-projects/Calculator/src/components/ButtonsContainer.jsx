import styles from "./ButtonsContainer.module.css";
import Button from "./Button";

let ButtonsContainer = ({ onButtonClick, data }) => {
  return (
    <div className={`${styles.buttonsContainer} pb-3 pt-3 bg-dark`}>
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
