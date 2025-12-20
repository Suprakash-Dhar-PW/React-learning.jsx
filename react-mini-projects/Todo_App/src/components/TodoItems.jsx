import TodoItem from "./TodoItem";

let TodoItems = ({todoItems, onDeleteClick}) => {

  return(
    <div className="items-container">
      {todoItems.map((item => {
        return(
        <TodoItem key={item} todoName={item.name} todoDate={item.dueDate} onDeleteClick={onDeleteClick}></TodoItem>
        );
      }))}
    </div>
  );

}

export default TodoItems;