function Info() {
  return (
    <div className="row justify-content-center align-items-center mt-4 g-2">
      <div className="col-6">
        <input type="text" className="form-control" placeholder="Enter task" />
      </div>

      <div className="col-3">
        <input type="date" className="form-control" />
      </div>

      <div className="col-3">
        <button className="btn btn-success w-100">Add</button>
      </div>
    </div>
  );
}

export default Info;
