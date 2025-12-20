import styles from "./ButtonsContainer.module.css";
import Button from "./Button";

let ButtonsContainer = ({data})=>{

  return(

    <div className={styles.buttonsContainer}>
      {data.map((item) => {
            return <Button data={item.btnData} key={item.btnData} />; 
          })}
    </div>

  );

}

export default ButtonsContainer;