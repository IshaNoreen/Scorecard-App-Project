
import { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import DropdownActions from "./DropdownActions";
import StatusToggle from "./StatusToggle";

function Scorecards({
  data = [],
  loading = false,
  pagination = {},
  onAdd,
  onUpdateStatus,
  onPageChange,
  onFilterClick,
}) {
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState(pagination.perPage || 25);
  const navigate = useNavigate(); 

  
  const filteredData = data.filter(
    (item) =>
      (item?.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (item?.description || "").toLowerCase().includes(search.toLowerCase())
  );

  const { page = 1, pages = 1, total = 0 } = pagination;

  const handlePerPageChange = (e) => {
    const value = parseInt(e.target.value);
    setPerPage(value);
    onPageChange && onPageChange(1, value);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pages) return;
    onPageChange && onPageChange(newPage, perPage);
  };

  return (
    <div className="container mt-4">
      <section className="card p-4 mt-5">
        <div className="row align-items-center mb-3">
          <div className="col-md-7">
            <h3>Scorecards</h3>
            <p className="text-muted mb-0">Manage your scorecards and its details here</p>
          </div>

          <div className="col-md-5 d-flex justify-content-end gap-2">
            <div className="position-relative" style={{ width: "200px" }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-search position-absolute text-muted"
                style={{ top: "50%", left: "10px", transform: "translateY(-50%)" }}
                viewBox="0 0 16 16"
              >
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
              </svg>
              <input
                type="text"
                className="form-control"
                placeholder="Search"
                style={{ paddingLeft: "35px" }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button className="btn btn-outline-secondary" title="Filters" onClick={onFilterClick}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-funnel"
                viewBox="0 0 16 16"
              >
                <path d="M1.5 1.5h13l-5 6.5V14l-3-1V8L1.5 1.5z" />
              </svg>
            </button>

            <button className="btn btn-primary" onClick={onAdd}>
              + Add Scorecard
            </button>
          </div>
        </div>

        <div className="row border-bottom py-2">
          <span className="col-7">Name & Description</span>
          <span className="col">Evaluations</span>
          <span className="col">Scoring</span>
          <span className="col">Updated</span>
          <span className="col">Status</span>
          <span className="col">Actions</span>
        </div>

    
        {loading ? (
          <div className="text-center py-3 text-muted">Loading...</div>
        ) : filteredData.length === 0 ? (
          <div className="text-center py-3 text-muted">No scorecards found</div>
        ) : (
          filteredData.map((item, index) => (
            <div key={item.id || index} className="row align-items-center border-bottom py-3">
              <div className="col-7">
                <span>{item.name}</span>
                <br />
                <span className="text-muted">{item.description}</span>
              </div>

              <div className="col text-capitalize">{item.evaluationType}</div>
              <div className="col text-capitalize">{item.scoringModel}</div>
              <div className="col">{item.updated}</div>

              <div className="col">
                <StatusToggle
                  active={item.active ?? false}
                  onChange={(value) => onUpdateStatus(item.id, value)}
                />
              </div>

              <div className="col">
                <DropdownActions
                  onAction={(action) => {
                    if (action === "edit") {
                      navigate(`/scorecard-design?form=${item.id}&mode=edit`);
                    }
                  }}
                />
              </div>
            </div>
          ))
        )}

        
        <div className="d-flex justify-content-between align-items-center mt-3">
          <div className="entries-display">
            <span>Show </span>
            <select
              className="form-select form-select-sm d-inline-block w-auto mx-2"
              value={perPage}
              onChange={handlePerPageChange}
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
            <span> entries of {total}</span>
          </div>

          <div className="pagination-wrapper">
            <button
              type="button"
              className="btn btn-outline-secondary me-2"
              onClick={() => handlePageChange(page - 1)}
              disabled={page <= 1}
            >
              Previous
            </button>
            <span>
              Page <strong>{page}</strong> of <strong>{pages}</strong>
            </span>
            <button
              type="button"
              className="btn btn-outline-secondary ms-2"
              onClick={() => handlePageChange(page + 1)}
              disabled={page >= pages}
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Scorecards;
