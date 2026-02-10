import { useState, useRef, useEffect } from "react";

function FiltersModal({ isOpen, onClose, onApply, allGroups }) {
  const [evaluationType, setEvaluationType] = useState("");
  const [scoringModel, setScoringModel] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState([]); 
  const [selectAll, setSelectAll] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef();
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  const filteredGroups = allGroups.filter((group) =>
    group.name.toLowerCase().includes(search.toLowerCase())
  );

 
  const handleSelect = (group) => {
    setSelected((prev) => {
      const exists = prev.some((g) => g.id === group.id);
      const newSelected = exists
        ? prev.filter((g) => g.id !== group.id)
        : [...prev, group];

      setSelectAll(newSelected.length === filteredGroups.length);
      return newSelected;
    });
  };

 
  const handleSelectAll = () => {
    if (selectAll) {
      setSelected([]);
      setSelectAll(false);
    } else {
      setSelected(filteredGroups);
      setSelectAll(true);
    }
  };

  const handleClear = () => {
    setEvaluationType("");
    setScoringModel("");
    setStatus("");
    setSelected([]);
    setSelectAll(false);
  };

  const handleApply = () => {
    onApply({
      evaluationType,
      scoringModel,
      status,
      groups: selected.map((g) => g.id),
      isAllGroups: selectAll,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" aria-modal="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Filters</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label fw-semibold">Evaluation Type</label>
                <select
                  className="form-select"
                  value={evaluationType}
                  onChange={(e) => setEvaluationType(e.target.value)}
                >
                  <option value="">Select Evaluation Type</option>
                  <option value="manual">Manual</option>
                  <option value="ai">AI</option>
                </select>
              </div>

            
              <div className="mb-3">
                <label className="form-label fw-semibold">Scoring Model</label>
                <select
                  className="form-select"
                  value={scoringModel}
                  onChange={(e) => setScoringModel(e.target.value)}
                >
                  <option value="">Select Scoring Model</option>
                  <option value="weighted">Weighted</option>
                  <option value="equal">Equal</option>
                  <option value="selective">Selective</option>
                  <option value="audit">Audit</option>
                </select>
              </div>

              <div className="mb-3" ref={dropdownRef}>
                <label className="form-label fw-semibold">Groups</label>
                <div
                  className="form-select d-flex flex-wrap align-items-center"
                  style={{ minHeight: "38px", gap: "4px", cursor: "pointer" }}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {selectAll ? (
                    <span
                      className="border rounded fw-semibold px-2 py-1"
                      style={{ fontSize: "0.85rem" }}
                    >
                      All items selected
                    </span>
                  ) : selected.length > 0 ? (
                    selected.map((group) => (
                      <span
                        key={group.id}
                        className="border rounded fw-semibold px-2 py-1 d-flex align-items-center"
                        style={{ fontSize: "0.85rem" }}
                      >
                        {group.name}
                        <span
                          className="ms-1"
                          style={{ cursor: "pointer" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelect(group);
                          }}
                        >
                          &times;
                        </span>
                      </span>
                    ))
                  ) : (
                    <span className="text-muted">Select Groups</span>
                  )}
                </div>

                {dropdownOpen && (
                  <div
                    className="border rounded mt-1 p-2"
                    style={{
                      maxHeight: "200px",
                      overflowY: "auto",
                      background: "white",
                      zIndex: 1000,
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Search groups..."
                      className="form-control mb-2"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />

                    <div className="form-check mb-1">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={selectAll}
                        onChange={handleSelectAll}
                      />
                      <label className="form-check-label">Select All</label>
                    </div>

                    {filteredGroups.map((group) => (
                      <div className="form-check" key={group.id}>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={selected.some((g) => g.id === group.id)}
                          onChange={() => handleSelect(group)}
                        />
                        <label className="form-check-label">{group.name}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Status</label>
                <select
                  className="form-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="">All Status</option>
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                  <option value="notPublished">Not Published</option>
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={handleClear}>
                Clear
              </button>
              <button type="button" className="btn btn-primary" onClick={handleApply}>
               Filter
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  );
}

export default FiltersModal;
