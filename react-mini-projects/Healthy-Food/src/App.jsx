import FoodItems from "./components/FoodItems";
import ErrorMessage from "./components/ErrorMessage";
import FoodInput from "./components/FoodInput";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import Container from "./components/Container";
import styles from "./App.module.css";
import { useState } from "react";

function App() {
  let [foodItems, setFoodItems] = useState([]);

  let onkeydown = (e) => {
    if(e.key==="Enter"){
      let newFoodItems = e.target.value;
      e.target.value = "";
      let newItems = [...foodItems, newFoodItems];
      setFoodItems(newItems);

    }
  };

  return (
    <>
      <Container>
        <h1 className={styles.header}>Healthy Food</h1>
        <ErrorMessage foodItems={foodItems}></ErrorMessage>
        <FoodInput handleOnKeyDown={onkeydown}></FoodInput>
        <FoodItems foodItems={foodItems}></FoodItems>
      </Container>

      <Container>
        <p>
          Above is the list of food items that are Healthy and good for your
          health and well being!
        </p>
      </Container>
    </>
  );
}

export default App;
