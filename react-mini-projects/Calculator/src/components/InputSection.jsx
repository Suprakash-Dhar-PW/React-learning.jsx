import styles from "./InputSection.module.css";

let InputSection = ({ displayVal }) => {
  return (
    <input type="text" className={`${styles.display}`} value={displayVal} readOnly />
  );
};

export default InputSection;
