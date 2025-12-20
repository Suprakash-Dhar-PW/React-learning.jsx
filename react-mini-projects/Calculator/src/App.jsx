import InputSection from "./components/InputSection";
import styles from "./App.module.css";
import ButtonsContainer from "./components/ButtonsContainer";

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

  return (
    <>
      <div className={styles.calculator}>
        <InputSection></InputSection>
        <ButtonsContainer data={data}></ButtonsContainer>
      </div>
    </>
  );
}

export default App;
