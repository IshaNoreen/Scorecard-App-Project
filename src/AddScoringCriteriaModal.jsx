import { useState, useEffect } from "react";

function AddScoringCriteriaModal({
  isOpen,
  onClose,
  onAdd,
  initialValue = "",
  isAutoFail: initialAutoFail = false,
  initialDependencies = [],
  isEditing = false,
}) {
  const [description, setDescription] = useState("");
  const [isAutoFail, setIsAutoFail] = useState(false);
  const [showError, setShowError] = useState(false);
  const [dependencies, setDependencies] = useState([]);
  const [showDependencyForm, setShowDependencyForm] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDescription(initialValue);
      setShowError(false);
      setIsAutoFail(initialAutoFail);
      setDependencies(initialDependencies || []);
      setShowDependencyForm((initialDependencies || []).length > 0);
    }
  }, [isOpen, initialValue, initialAutoFail, initialDependencies]);

  if (!isOpen) return null;

  const submit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      setShowError(true);
      return;
    }

    onAdd({
      id: isEditing ? undefined : Date.now(),
      description: description.trim(),
      isAutoFail,
      dependencies,
    });

    onClose();
  };

  const addDependency = () => {
    setDependencies([
      ...dependencies,
      { id: Date.now(), question: "", ifValue: "", thenValue: "" },
    ]);
    setShowDependencyForm(true);
  };

  const updateDependency = (id, field, value) => {
    setDependencies((prev) =>
      prev.map((dep) => (dep.id === id ? { ...dep, [field]: value } : dep))
    );
  };

  const deleteDependency = (id) => {
    setDependencies((prev) => prev.filter((dep) => dep.id !== id));
    if (dependencies.length <= 1) setShowDependencyForm(false);
  };

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" aria-modal="true">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">

          
            <div className="modal-header">
              <h5 className="modal-title">
                {isEditing ? "Edit Scoring Criteria" : "Add Scoring Criteria"}
              </h5>
              <button type="button" className="btn-close" onClick={onClose} />
            </div>

            <form onSubmit={submit}>
              <div className="modal-body">

                
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Enter criteria description here..."
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      setShowError(false);
                    }}
                  />
                  {showError && (
                    <small className="text-danger">This field is required.</small>
                  )}
                </div>

            <div className="d-flex justify-content-between align-items-start mb-3">
            <label className="form-label mb-0">Auto Fail</label>
            <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              id="autoFailSwitch"
              checked={isAutoFail}
              onChange={(e) => setIsAutoFail(e.target.checked)}
            />
          </div>
         </div>

                <div className="mb-3">
                  <button
                    type="button"
                    className="btn btn-link p-0"
                    onClick={addDependency}
                    style={{ textDecoration: "none" }}
                  >
                    + Add Dependency
                  </button>
                </div>

                {showDependencyForm &&
                  dependencies.map((dep) => (
                    <div key={dep.id} className="row align-items-center mb-2 g-2">
                      <div className="col-md-7">
                        <select
                          className="form-select"
                          value={dep.question}
                          onChange={(e) =>
                            updateDependency(dep.id, "question", e.target.value)
                          }
                        >
                          <option value="">Select Question</option>
                          
                        </select>
                      </div>
                      <div className="col-md-2">
                        <select
                          className="form-select"
                          value={dep.ifValue}
                          onChange={(e) =>
                            updateDependency(dep.id, "ifValue", e.target.value)
                          }
                        >
                          <option value="">Select If</option>
                          <option value="-1">N/A</option>
                          <option value="0">No</option>
                          <option value="1">Yes</option>
                        </select>
                      </div>
                      <div className="col-md-2">
                        <select
                          className="form-select"
                          value={dep.thenValue}
                          onChange={(e) =>
                            updateDependency(dep.id, "thenValue", e.target.value)
                          }
                        >
                          <option value="">Select Then</option>
                          <option value="-1">N/A</option>
                          <option value="0">No</option>
                          <option value="1">Yes</option>
                        </select>
                      </div>
                      <div className="col-md-1 text-end">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => deleteDependency(dep.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
              </div>

            
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {isEditing ? "Save" : "Add"}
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

export default AddScoringCriteriaModal;