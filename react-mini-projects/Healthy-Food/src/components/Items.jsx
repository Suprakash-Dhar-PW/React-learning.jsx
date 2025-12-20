import styles from "./Item.module.css";
let Items = ({ item, bought, handleonClick }) => {
  return (
    <>
      <li className={`${styles.sdItem} list-group-item ${bought && 'active' }`}>
        <span className={styles.sdSpan}>{item}</span>
        <button
          className={` btn btn-info text-white ${styles.button}`}
          onClick={handleonClick}
        >
          Buy
        </button>
      </li>
    </>
  );
};

export default Items;
