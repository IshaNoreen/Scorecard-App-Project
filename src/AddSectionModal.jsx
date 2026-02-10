import { useState, useEffect } from "react";

function AddSectionModal({ isOpen, onClose, onAdd, initialValue = "" }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setName(initialValue);
      setError("");
    }
  }, [isOpen, initialValue]);

  if (!isOpen) return null;

  const submit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Section name is required");
      return;
    }

    onAdd({
      id: Date.now(),
      title: name.trim(),
      criteria: [],
    });

    setName("");
    onClose();
  };

  return (
    <>
    <div className="modal fade show d-block" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">
              {initialValue ? "Edit Section" : "Add Section"}
            </h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>

          <form onSubmit={submit}>
            <div className="modal-body">
              <label className="form-label">Section Name</label>
              <input
                type="text"
                className={`form-control ${error ? "is-invalid" : ""}`}
                placeholder="Enter section name here..."
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
              />
              {error && (
                  <small style={{ color: "red", display: "block", marginTop: "4px" }}>
                    This field is required
                  </small>
                )}
            </div>
            
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-light"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
              >
                {initialValue ? "Save" : "Add"}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
    <div className="modal-backdrop fade show"></div>
   </>   
  );
}

export default AddSectionModal;
