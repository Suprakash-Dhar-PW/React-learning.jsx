import TodoItem from "./TodoItem";
let TodoItems = ({todoItems}) => {

  return(
    <div className="items-container">
      {todoItems.map((item => {
        return(
        <TodoItem todoName={item.name} todoDate={item.dueDate}></TodoItem>
        );
      }))}
    </div>
  );

}

export default TodoItems;