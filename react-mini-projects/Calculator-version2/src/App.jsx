import InputSection from "./components/InputSection";
import Container from "./components/Container";
import styles from "./App.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import ButtonsContainer from "./components/ButtonsContainer";
import { useEffect, useState } from "react";

function App() {
  const allowedKeys = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "+",
    "-",
    "*",
    "/",
    "=",
    ".",
    "Enter",
    "Backspace",
  ];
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
    {
      btnData: "⌫",
    },
  ];

  let [calVal, setCalVal] = useState("");
  const [justEvaluated, setJustEvaluated] = useState(false);
  const onButtonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
      setJustEvaluated(false);
      return;
    } else if (buttonText === "=") {
      let result = eval(calVal);
      setCalVal(result.toString());
      setJustEvaluated(true);
    } else if (buttonText === "⌫") {
      setCalVal((prev) => {
        if (prev === "") return "";
        if (justEvaluated) return "";
        return prev.slice(0, -1);
      });
      setJustEvaluated(false);
      return;
    } else {
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!allowedKeys.includes(e.key)) return;

      if (e.key === "Enter") {
        onButtonClick("=");
      } else if (e.key === "Backspace") {
        e.preventDefault(); // very important
        onButtonClick("⌫");
      } else {
        onButtonClick(e.key);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onButtonClick]);

  return (
    <Container>
      <div>
        <h1 className="text-center">Calculator</h1>
        <div className={`${styles.calculator} bg-dark`}>
          <InputSection displayVal={calVal}></InputSection>
          <ButtonsContainer
            onButtonClick={onButtonClick}
            data={data}
          ></ButtonsContainer>
        </div>
      </div>
    </Container>
  );
}

export default App;
