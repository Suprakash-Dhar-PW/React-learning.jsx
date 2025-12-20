import styles from "./FoodItem.module.css";

let FoodInput = ({handleOnKeyDown}) => {
  return (
    <>
      <input
        type="text"
        placeholder="Enter food item"
        className={`${styles.foodInput} form-control mb-3`}
        onKeyDown={handleOnKeyDown}
      />
    </>
  );
};

export default FoodInput;
