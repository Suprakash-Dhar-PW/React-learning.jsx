import { MdDelete } from "react-icons/md";

let TodoItem = ({ todoName, todoDate, onDeleteClick }) => {
  return (
    <div className="container row mt-4 g-2">
      <div className="col-6">{todoName}</div>
      <div className="col-3">{todoDate}</div>
      <div className="col-3">
        <button
          className="btn btn-danger w-100"
          onClick={() => onDeleteClick(todoName)}
        >
          <MdDelete />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
