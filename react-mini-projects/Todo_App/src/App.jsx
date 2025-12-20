import "./App.css";
import Header from "./components/Header";
import Info from "./components/Info";
import TodoItems from "./components/TodoItems";

function App() {
  const todoItems = [
    {
      name: "Buy Milk",
      dueDate: "4/10/2025"
    },
    {
      name: "Go to College",
      dueDate: "5/10/2023"
    },
    {
      name: "Like this video",
      dueDate: "right now"
    }
  ];

  return (
    <div className="container text-center">
      <Header />
      <Info/>
      <div className="items-container text-start">
        <TodoItems todoItems={todoItems}></TodoItems>
      </div>
    </div>
  );
}
export default App;