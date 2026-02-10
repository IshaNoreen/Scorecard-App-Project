import { useState, useEffect } from "react";

export function AddMetaDataModal({
  isOpen,
  onClose,
  onAdd,
  initialValue = null,
  isEditing = false
}) {
  const [description, setDescription] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (initialValue) {
      setDescription(initialValue.description || "");
    } else {
      setDescription("");
    }
    setError(false);
  }, [initialValue, isOpen]);

  if (!isOpen) return null;

  const submit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      setError(true);
      return;
    }

    const metaDataObject = {
      id: isEditing ? initialValue.id : Date.now().toString(),
      type: "metaData",
      description,
      response: ""
    };

    onAdd(metaDataObject);
    onClose();

    setDescription("");
    setError(false);
  };

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" aria-modal="true">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header hc0">
              <h3 className="modal-title">
                {isEditing ? "Edit Meta Data" : "Add Meta Data"}
              </h3>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              />
            </div>

            <form onSubmit={submit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label mb-1">
                    Description
                  </label>

                  <textarea
                    rows="3"
                    className="form-control"
                    placeholder="Enter meta data description here..."
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (e.target.value.trim()) setError(false);
                    }}
                  />

                  {error && (
                    <small className="text-danger d-block mt-1">
                      This field is required
                    </small>
                  )}
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-light"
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




export function AddSingleSelectModal({ isOpen, onClose,  onSave,
  editingMeta, }) {
  const [description, setDescription] = useState("");
  const [required, setRequired] = useState(false);

  const [options, setOptions] = useState([]);
  const [level1Input, setLevel1Input] = useState("");
  const [errors, setErrors] = useState({});
  const isEditing = !!editingMeta;


  useEffect(() => {
  if (editingMeta) {
    setDescription(editingMeta.description || "");
    setRequired(editingMeta.required || false);
    setOptions(editingMeta.options || []);
  } else {
    setDescription("");
    setRequired(false);
    setOptions([]);
  }

  setLevel1Input("");
  setErrors({});
}, [editingMeta, isOpen]);


  if (!isOpen) return null;

 
  const addLevel1 = () => {
    if (!level1Input.trim()) return;

    setOptions(prev => [
      ...prev,
      {
        label: level1Input.trim(),
        secondLevelEnabled: false,
        secondLevel: []
      }
    ]);
    setLevel1Input("");
  };

  const removeLevel1 = (i) => {
    setOptions(prev => prev.filter((_, idx) => idx !== i));
  };

  const removeLevel2 = (i, j) => {
  const updated = [...options];
  updated[i].secondLevel.splice(j, 1);
  setOptions(updated);
};

const removeLevel3 = (i, j, k) => {
  const updated = [...options];
  updated[i].secondLevel[j].thirdLevel.splice(k, 1);
  setOptions(updated);
};


 
  const addLevel2 = (i, value) => {
    if (!value.trim()) return;

    const updated = [...options];
    updated[i].secondLevel.push({
      label: value.trim(),
      thirdLevelEnabled: false,
      thirdLevel: []
    });
    setOptions(updated);
  };


  const addLevel3 = (i, j, value) => {
    if (!value.trim()) return;

    const updated = [...options];
    updated[i].secondLevel[j].thirdLevel.push(value.trim());
    setOptions(updated);
  };


  const validate = () => {
    const err = {};
    if (!description.trim()) err.description = "Description is required";
    if (options.length === 0) err.options = "At least one option is required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;


    onSave({
  id: isEditing ? editingMeta.id : Date.now(),
  type: "singleSelect",
  description,
  required,
  options
});


    onClose();
  };

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">

          
            <div className="modal-header">
              <h5 className="modal-title">{isEditing ? "Edit Single Select" : "Add Single Select"}</h5>
              <button className="btn-close" onClick={onClose}></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">

               
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  {errors.description && (
                    <small className="text-danger">{errors.description}</small>
                  )}
                </div>

               
                <label className="form-label">Single Select Options</label>

                <div className="border rounded p-2 d-flex flex-wrap gap-2 mb-2">
                  {options.map((opt, i) => (
                    <span
                      key={i}
                      className="badge bg-secondary-subtle text-dark d-flex align-items-center gap-1"
                    >
                      {opt.label}
                      <button
                        type="button"
                        className="btn btn-sm p-0 text-dark"
                        onClick={() => removeLevel1(i)}
                      >
                        ×
                      </button>
                    </span>
                  ))}

                  <input
                    className="border-0 flex-grow-1"
                    style={{ outline: "none", minWidth: "120px" }}
                    placeholder="Type and press Enter"
                    value={level1Input}
                    onChange={(e) => setLevel1Input(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addLevel1();
                      }
                    }}
                  />
                </div>

                {errors.options && (
                  <small className="text-danger">{errors.options}</small>
                )}

            
                {options.map((opt, i) => (
                  <div key={i} className="mt-3">

                    
                    <div className="d-flex justify-content-between align-items-center">
                      <span>Add Second Level</span>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={opt.secondLevelEnabled}
                          onChange={(e) => {
                            const updated = [...options];
                            updated[i].secondLevelEnabled = e.target.checked;
                            setOptions(updated);
                          }}
                        />
                      </div>
                    </div>

                    {opt.secondLevelEnabled && (
                      <>
                        <label className="form-label mt-2">
                          {opt.label} Second Level
                        </label>

                        <div className="border rounded p-2 d-flex flex-wrap gap-2">
                          {opt.secondLevel.map((sec, j) => (
                            <span
                              key={j}
                             className="badge bg-secondary-subtle text-dark d-flex align-items-center gap-1"
                            >
                              {sec.label}
                              <button
                               type="button"
                               className="btn btn-sm p-0 text-dark"
                               onClick={() => removeLevel2(i, j)}
                               >
                               ×
                             </button>
                            </span>
                          ))}

                          <input
                            className="border-0 flex-grow-1"
                            style={{ outline: "none", minWidth: "120px" }}
                            placeholder="Type and press Enter"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                addLevel2(i, e.target.value);
                                e.target.value = "";
                              }
                            }}
                          />
                        </div>

                     
                        {opt.secondLevel.map((sec, j) => (
                          <div key={j} className="ms-3 mt-3">

                            <div className="d-flex justify-content-between align-items-center">
                              <span>Add Third Level</span>
                              <div className="form-check form-switch">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  checked={sec.thirdLevelEnabled}
                                  onChange={(e) => {
                                    const updated = [...options];
                                    updated[i].secondLevel[j].thirdLevelEnabled =
                                      e.target.checked;
                                    setOptions(updated);
                                  }}
                                />
                              </div>
                            </div>

                            {sec.thirdLevelEnabled && (
                              <>
                                <label className="form-label mt-2">
                                  {sec.label} Third Level
                                </label>

                                <div className="border rounded p-2 d-flex flex-wrap gap-2">
                                  {sec.thirdLevel.map((t, k) => (
                                    <span
                                      key={k}
                                    className="badge bg-secondary-subtle text-dark d-flex align-items-center gap-1"
                                    >
                                      {t}

                                      <button
                                        type="button"
                                        className="btn btn-sm p-0 text-dark"
                                        onClick={() => removeLevel3(i, j, k)}
                                       >
                                        ×
                                      </button>
                                    </span>
                                  ))}

                                  <input
                                    className="border-0 flex-grow-1"
                                    style={{ outline: "none", minWidth: "120px" }}
                                    placeholder="Type and press Enter"
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        e.preventDefault();
                                        addLevel3(i, j, e.target.value);
                                        e.target.value = "";
                                      }
                                    }}
                                  />
                                </div>
                              </>
                            )}
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                ))}

               
                <div className="d-flex  align-items-center mt-4">
                 
                  <div className="form-check ">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={required}
                      onChange={(e) => setRequired(e.target.checked)}
                    />
                  </div>
                   <span>This meta data entry field is required</span>
                </div>

              </div>

            
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={onClose}
                >
                  Cancel
                </button>
               <button
                 type="submit"
                 className="btn btn-primary"
                 disabled={options.length === 0}
               >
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

export function AddMultiSelectModal({
  isOpen,
  onClose,
  onSave,
  editingMeta,
}) {
  const isEditing = !!editingMeta;

  const [description, setDescription] = useState("");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [isRequired, setIsRequired] = useState(false);
  const [error, setError] = useState({});

  useEffect(() => {
    if (editingMeta) {
      setDescription(editingMeta.description || "");
      setTags(editingMeta.options || []);
      setIsRequired(editingMeta.required || false);
    } else {
      setDescription("");
      setTags([]);
      setIsRequired(false);
    }
    setTagInput("");
    setError({});
  }, [editingMeta, isOpen]);

  if (!isOpen) return null;

 
  const addTag = () => {
    if (!tagInput.trim()) return;

    setTags((prev) => [...prev, tagInput.trim()]);
    setTagInput("");
    setError((e) => ({ ...e, options: false }));
  };

 
  const removeTag = (index) => {
    setTags((prev) => prev.filter((_, i) => i !== index));
  };

  
  const submit = (e) => {
    e.preventDefault();

    const err = {};
    if (!description.trim()) err.description = true;
    if (tags.length === 0) err.options = true;

    setError(err);
    if (Object.keys(err).length) return;

    onSave({
      id: isEditing ? editingMeta.id : Date.now(),
      description,
      type: "multiSelect",
      options: tags,
      required: isRequired,
    });

    onClose();
  };

  return (
    <>
 
      <div className="modal-backdrop fade show"></div>

     
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">

           
            <div className="modal-header">
              <h5 className="modal-title">
                {isEditing ? "Edit Multi Select" : "Add Multi Select"}
              </h5>
              <button className="btn-close" onClick={onClose}></button>
            </div>

            <form onSubmit={submit}>
              <div className="modal-body">

              
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Enter multi select entry description here..."
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (e.target.value.trim())
                        setError((er) => ({ ...er, description: false }));
                    }}
                  />
                  {error.description && (
                    <small className="text-danger">
                      Description is required
                    </small>
                  )}
                </div>

               
                <div className="mb-2">
                  <label className="form-label">Multi Select Options</label>

                  <div className="form-control d-flex flex-wrap gap-2">
                    {tags.map((tag, i) => (
                      <span
                        key={i}
                        className="badge bg-secondary d-flex align-items-center"
                      >
                        {tag}
                        <button
                          type="button"
                          className="btn-close btn-close-white ms-2"
                          onClick={() => removeTag(i)}
                        ></button>
                      </span>
                    ))}

                    <input
                      className="border-0 flex-grow-1"
                      style={{ outline: "none" }}
                      placeholder="Type option and press Enter"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addTag();
                        }
                      }}
                    />
                  </div>

                  {error.options && (
                    <small className="text-danger">
                      At least one option is required
                    </small>
                  )}
                </div>

               
                <div className="form-check mt-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={isRequired}
                    onChange={(e) => setIsRequired(e.target.checked)}
                  />
                  <label className="form-check-label">
                    This meta data entry field is required
                  </label>
                </div>

              </div>

          
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={onClose}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={tags.length === 0}
                >
                  {isEditing ? "Save" : "Add"}
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </>
  );
}





export function AddSmallTextModal({
  isOpen,
  onClose,
  onSave,
  editingMeta,
}) {
  const isEditing = !!editingMeta;

  const [description, setDescription] = useState("");
  const [isRequired, setIsRequired] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (editingMeta) {
      setDescription(editingMeta.description || "");
      setIsRequired(editingMeta.required || false);
    } else {
      setDescription("");
      setIsRequired(false);
    }
    setError(false);
  }, [editingMeta, isOpen]);

  if (!isOpen) return null;

  const submitHandler = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      setError(true);
      return;
    }

    onSave({
      id: isEditing ? editingMeta.id : Date.now(),
      description,
      type: "smallText",
      required: isRequired,
    });

    onClose();
  };

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {isEditing ? "Edit Small Text" : "Add Small Text"}
              </h5>
              <button className="btn-close" onClick={onClose}></button>
            </div>

            <form onSubmit={submitHandler}>
              <div className="modal-body">

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Enter small text description here..."
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      setError(false);
                    }}
                  />
                  {error && (
                    <small className="text-danger">
                      This field is required.
                    </small>
                  )}
                </div>

                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={isRequired}
                    onChange={(e) => setIsRequired(e.target.checked)}
                  />
                  <label className="form-check-label">
                    This field is required
                  </label>
                </div>

              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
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


export  function AddLargeTextModal({
  isOpen,
  onClose,
  onAdd,
  initialValue = {},
  isEditing = false
}) {
  const [description, setDescription] = useState("");
  const [required, setRequired] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setDescription(initialValue.description || "");
    setRequired(initialValue.required || false);
    setError(false);
  }, [initialValue, isOpen]);

  if (!isOpen) return null;

  const submit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      setError(true);
      return;
    }

    onAdd({
      id: isEditing ? initialValue.id : Date.now(),
      type: "largeText",
      description,
      required
    });

    onClose();
  };

  return (
    <>
      <div className="modal fade show d-block">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">

            <div className="modal-header">
              <h3>{isEditing ? "Edit Large Text" : "Add Large Text"}</h3>
              <button className="btn-close" onClick={onClose}></button>
            </div>

            <form onSubmit={submit}>
              <div className="modal-body">

                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Enter large text entry description here..."
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setError(false);
                  }}
                />

                {error && (
                  <small className="text-danger">This field is required.</small>
                )}

                <div className="form-check mt-3">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={required}
                    onChange={(e) => setRequired(e.target.checked)}
                  />
                  <label className="form-check-label">
                    This meta data entry field is required
                  </label>
                </div>

              </div>

              <div className="modal-footer">
                <button className="btn btn-light" type="button" onClick={onClose}>
                  Cancel
                </button>
                <button className="btn btn-primary" type="submit">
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



export  function AddDateModal({
  isOpen,
  onClose,
  onAdd,
  initialValue = {},
  isEditing = false
}) {
  const [description, setDescription] = useState("");
  const [required, setRequired] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setDescription(initialValue.description || "");
    setRequired(initialValue.required || false);
    setError(false);
  }, [initialValue, isOpen]);

  if (!isOpen) return null;

  const submit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      setError(true);
      return;
    }

    onAdd({
      id: isEditing ? initialValue.id : Date.now(),
      type: "date",
      description,
      required
    });

    onClose();
  };

  return (
    <>
      <div className="modal fade show d-block">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">

            <div className="modal-header">
              <h3>{isEditing ? "Edit Date" : "Add Date"}</h3>
              <button className="btn-close" onClick={onClose}></button>
            </div>

            <form onSubmit={submit}>
              <div className="modal-body">

                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="2"
                  placeholder="Enter date entry description here..."
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setError(false);
                  }}
                />

                {error && (
                  <small className="text-danger">This field is required.</small>
                )}

                <div className="form-check mt-3">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={required}
                    onChange={(e) => setRequired(e.target.checked)}
                  />
                  <label className="form-check-label">
                    This meta data entry field is required
                  </label>
                </div>

              </div>

              <div className="modal-footer">
                <button className="btn btn-light" type="button" onClick={onClose}>
                  Cancel
                </button>
                <button className="btn btn-primary" type="submit">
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







