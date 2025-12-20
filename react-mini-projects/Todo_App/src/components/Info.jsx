import { useState } from "react";
import { BiMessageAdd } from "react-icons/bi";

function Info({ onNewItem }) {
  let [todoName, setTodoName] = useState("");
  let [todoDate, setTodoDate] = useState("");

  const handleNameChange = (e) => {
    setTodoName(e.target.value);
  };
  const handleDateChange = (e) => {
    setTodoDate(e.target.value);
  };

  const handleAddbuttonClicked = () => {
    onNewItem(todoName, todoDate);
    setTodoName("");
    setTodoDate("");
  };

  return (
    <div className="row justify-content-center align-items-center mt-4 g-2">
      <div className="col-6">
        <input
          type="text"
          className="form-control"
          placeholder="Enter task"
          onChange={handleNameChange}
          value={todoName}
        />
      </div>

      <div className="col-3">
        <input
          type="date"
          className="form-control"
          onChange={handleDateChange}
          value={todoDate}
        />
      </div>

      <div className="col-3">
        <button
          className="btn btn-success w-100"
          onClick={handleAddbuttonClicked}
        >
          <BiMessageAdd />
        </button>
      </div>
    </div>
  );
}

export default Info;
