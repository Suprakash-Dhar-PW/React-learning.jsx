import Items from "./Items";
import { useState } from "react";
let FoodItems = ({ foodItems }) => {
  let [activeItems, setActiveItems] = useState([]);

  let onBuyButton = (item)=>{
    let newItems = [...activeItems, item];
    setActiveItems(newItems);
  };

  return (
    <ul className="list-group">
      {foodItems.map((item) => (
        <Items
          key={item}
          item={item}
          bought={activeItems.includes(item)}
          handleonClick={(e) => onBuyButton(item, e) }
        ></Items>
      ))}
    </ul>
  );
};

export default FoodItems;
