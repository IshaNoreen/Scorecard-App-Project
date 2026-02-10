function ActionsSelect({ onAction }) {
  const handleClick = (action) => {
    console.log("Action selected:", action);
    onAction(action);
  };

  return (
    <div className="dropdown">
    
      <button
        className="btn  btn-light"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        &#8942;
      </button>

     
      <ul className="dropdown-menu dropdown-menu-end">
        <li>
          <button
            className="dropdown-item"
            onClick={() => handleClick("view")}
          >
            View
          </button>
        </li>

        <li>
          <button
            className="dropdown-item"
            onClick={() => handleClick("edit")}
          >
            Edit
          </button>
        </li>

        <li>
          <button
            className="dropdown-item"
            onClick={() => handleClick("clone")}
          >
            Clone
          </button>
        </li>

        <li>
          <button
            className="dropdown-item"
            onClick={() => handleClick("evaluate")}
          >
            Evaluate
          </button>
        </li>
      </ul>
    </div>
  );
}

export default ActionsSelect;
