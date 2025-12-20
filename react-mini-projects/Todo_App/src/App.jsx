import "./App.css";
import Header from "./components/Header";
import Info from "./components/Info";
import WelcomeMessage from "./components/WelcomeMessage";
import { useState } from "react";
import TodoItems from "./components/TodoItems";

function App() {

  let [todoItems, setTodoItems] = useState([]);

  const handleDeleteItem = (todoItem)=>{
    const newTodoItems = todoItems.filter(item=>item.name!=todoItem);
    setTodoItems(newTodoItems);
  }

  const handleOnNewItem = (itemName, itemDate)=>{
    const newTodoItems = [...todoItems, {name: itemName, dueDate: itemDate}];
    setTodoItems(newTodoItems);
  }

  return (
    <div className="container text-center">
      <Header />
      <Info onNewItem={handleOnNewItem}/>
      {todoItems.length===0 && <WelcomeMessage></WelcomeMessage>}
      <div className="items-container text-start">
        <TodoItems todoItems={todoItems} onDeleteClick={handleDeleteItem}></TodoItems>
      </div>
    </div>
  );
}
export default App;