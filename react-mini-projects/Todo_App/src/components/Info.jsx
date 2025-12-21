import { useRef } from "react";
import { BiMessageAdd } from "react-icons/bi";

function Info({ onNewItem }) {
  const todoNameElement = useRef();
  const todoDateElement = useRef();

  const handleAddbuttonClicked = (e) => {
    e.preventDefault();
    const todoName = todoNameElement.current.value;
    const todoDate = todoDateElement.current.value;
    todoNameElement.current.value = "";
    todoDateElement.current.value= "";
    onNewItem(todoName, todoDate);
  };

  return (
    <form className="row justify-content-center align-items-center mt-4 g-2" action="" onSubmit={handleAddbuttonClicked}>
        <div className="col-6">
          <input
            type="text"
            className="form-control"
            placeholder="Enter task"
            ref={todoNameElement}
          />
        </div>

        <div className="col-3">
          <input type="date" className="form-control" ref={todoDateElement} />
        </div>

        <div className="col-3">
          <button type="submit" className="btn btn-success w-100">
            <BiMessageAdd />
          </button>
        </div>
    </form>
  );
}

export default Info;
