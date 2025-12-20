import InputSection from "./components/InputSection";
import styles from "./App.module.css";
import ButtonsContainer from "./components/ButtonsContainer";
import { useState } from "react";

function App() {
  let data = [
    {
      btnData: "C",
    },
    {
      btnData: "1",
    },
    {
      btnData: "2",
    },
    {
      btnData: "+",
    },
    {
      btnData: "3",
    },
    {
      btnData: "4",
    },
    {
      btnData: "-",
    },
    {
      btnData: "5",
    },
    {
      btnData: "6",
    },
    {
      btnData: "*",
    },
    {
      btnData: "7",
    },
    {
      btnData: "8",
    },
    {
      btnData: "/",
    },
    {
      btnData: "=",
    },
    {
      btnData: "9",
    },
    {
      btnData: "0",
    },
    {
      btnData: ".",
    },
  ];

  let [calVal, setCalVal] = useState("");
  const onButtonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      let result = eval(calVal);
      setCalVal(result);
    } else {
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  };

  return (
    <>
      <div className={styles.calculator}>
        <InputSection displayVal={calVal}></InputSection>
        <ButtonsContainer
          onButtonClick={onButtonClick}
          data={data}
        ></ButtonsContainer>
      </div>
    </>
  );
}

export default App;
