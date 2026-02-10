import { useState } from "react";
import AddSectionModal from "./AddSectionModal";
import DeleteSectionModal from "./DeleteSectionModal";
import AddScoringCriteriaModal from "./AddScoringCriteriaModal";
import DeleteCriteriaModal from "./DeleteCriteriaModal";

export default function ScoringManager({ sections, onSectionsChange }) {
  const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState(null);
  const [sectionToDelete, setSectionToDelete] = useState(null);
  const [isDeleteSectionOpen, setIsDeleteSectionOpen] = useState(false);
  const [isCriteriaModalOpen, setIsCriteriaModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [editingCriteria, setEditingCriteria] = useState(null);
  const [criteriaToDelete, setCriteriaToDelete] = useState(null);
  const [isDeleteCriteriaOpen, setIsDeleteCriteriaOpen] = useState(false);

  const handleAddSection = (section) => {
    if (editingSection) {
      const updated = sections.map((s) =>
        s.id === editingSection.id ? { ...s, title: section.title } : s
      );
      onSectionsChange(updated);
      setEditingSection(null);
    } else {
      onSectionsChange([...sections, { ...section, criteria: [] }]);
    }
    setIsSectionModalOpen(false);
  };

  const handleEditSection = (section) => {
    setEditingSection(section);
    setIsSectionModalOpen(true);
  };

  const handleDeleteSection = (section) => {
    setSectionToDelete(section);
    setIsDeleteSectionOpen(true);
  };

  const confirmDeleteSection = () => {
    onSectionsChange(sections.filter((s) => s.id !== sectionToDelete.id));
    setSectionToDelete(null);
    setIsDeleteSectionOpen(false);
  };

  const handleAddCriteriaClick = (section) => {
    setActiveSection(section);
    setEditingCriteria(null);
    setIsCriteriaModalOpen(true);
  };

  const handleAddCriteria = (newCriteria) => {
    if (editingCriteria) {
      const updated = sections.map((sec) =>
        sec.id === activeSection.id
          ? {
              ...sec,
              criteria: sec.criteria.map((c) =>
                c.id === editingCriteria.id ? { ...c, ...newCriteria, id: c.id } : c
              ),
            }
          : sec
      );
      onSectionsChange(updated);
      setEditingCriteria(null);
    } else {
      const updated = sections.map((sec) =>
        sec.id === activeSection.id
          ? { ...sec, criteria: [...sec.criteria, newCriteria] }
          : sec
      );
      onSectionsChange(updated);
    }
    setIsCriteriaModalOpen(false);
    setActiveSection(null);
  };

  const handleEditCriteria = (section, criteria) => {
    setActiveSection(section);
    setEditingCriteria(criteria);
    setIsCriteriaModalOpen(true);
  };

  const handleDeleteCriteria = (section, criteria) => {
    setActiveSection(section);
    setCriteriaToDelete(criteria);
    setIsDeleteCriteriaOpen(true);
  };

  const confirmDeleteCriteria = () => {
    const updated = sections.map((sec) =>
      sec.id === activeSection.id
        ? { ...sec, criteria: sec.criteria.filter((c) => c.id !== criteriaToDelete.id) }
        : sec
    );
    onSectionsChange(updated);
    setCriteriaToDelete(null);
    setActiveSection(null);
    setIsDeleteCriteriaOpen(false);
  };

  const handleOpenAddSectionModal = () => {
    setEditingSection(null);
    setIsSectionModalOpen(true);
  };

  const totalPoints = sections.reduce((sum, s) => sum + (s.criteria?.length || 0), 0);

  return (
    <>
      <div className="scorecard-row mb-2 d-flex align-items-center justify-content-between">
        <h5>Scoring</h5>
        <div className="dropdown">
          <button className="btn btn-sm btn-light" data-bs-toggle="dropdown">
            ⋮
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
            <li>
              <button className="dropdown-item" onClick={handleOpenAddSectionModal}>
                Add Section
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="mb-3">
        {sections.map((s) => (
          <div key={s.id}>
            <div
              className="d-flex align-items-center justify-content-between mb-2 p-2 border rounded bg-light"
              style={{ marginLeft: "15px", marginRight: "15px" }}
            >
              <span>• {s.title}</span>
              <div className="dropdown">
                <button className="btn btn-sm btn-light" data-bs-toggle="dropdown">
                  ⋮
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <button className="dropdown-item" onClick={() => handleEditSection(s)}>
                      Edit Section
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => handleDeleteSection(s)}>
                      Delete Section
                    </button>
                  </li>
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={() => handleAddCriteriaClick(s)}
                    >
                      Add Scoring Criteria
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {(s.criteria || []).map((c, index, arr) => {
              const percent = Math.floor(100 / arr.length);
              return (
                <div key={c.id} className="criteria-card border rounded mb-3 p-3" style={{ margin: "15px" }}>
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <div>
                      <strong>{c.description}</strong>
                      {c.isAutoFail && (
                        <span className="ms-2 badge bg-danger" style={{ fontSize: "0.75rem" }}>
                          Auto Fail
                        </span>
                      )}
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <input
                        type="text"
                        value={1}
                        readOnly
                        className="form-control"
                        style={{ width: "40px", textAlign: "center" }}
                      />
                      <span>{percent}%</span>
                      <div className="dropdown">
                        <button
                          className="btn btn-sm btn-light"
                          type="button"
                          data-bs-toggle="dropdown"
                        >
                          ⋮
                        </button>
                        <ul className="dropdown-menu">
                          <li>
                            <button
                              className="dropdown-item"
                              onClick={() => handleEditCriteria(s, c)}
                            >
                              Edit Criteria
                            </button>
                          </li>
                          <li>
                            <button
                              className="dropdown-item"
                              onClick={() => handleDeleteCriteria(s, c)}
                            >
                              Delete Criteria
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <textarea
                    className="form-control"
                    placeholder="Enter your response here..."
                    rows={3}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="scorecard-row">
        <h5>Total Possible Points</h5>
        <span>{totalPoints}</span>
      </div>

      <AddSectionModal
        isOpen={isSectionModalOpen}
        onClose={() => {
          setIsSectionModalOpen(false);
          setEditingSection(null);
        }}
        onAdd={handleAddSection}
        initialValue={editingSection ? editingSection.title : ""}
      />
      <DeleteSectionModal
        isOpen={isDeleteSectionOpen}
        onClose={() => {
          setIsDeleteSectionOpen(false);
          setSectionToDelete(null);
        }}
        onConfirm={confirmDeleteSection}
      />
      <AddScoringCriteriaModal
        isOpen={isCriteriaModalOpen}
        onClose={() => {
          setIsCriteriaModalOpen(false);
          setActiveSection(null);
          setEditingCriteria(null);
        }}
        onAdd={handleAddCriteria}
        initialValue={editingCriteria ? editingCriteria.description : ""}
        isAutoFail={editingCriteria?.isAutoFail || false}
        initialDependencies={editingCriteria?.dependencies || []}
        isEditing={!!editingCriteria}
      />
      <DeleteCriteriaModal
        isOpen={isDeleteCriteriaOpen}
        onClose={() => setIsDeleteCriteriaOpen(false)}
        onConfirm={confirmDeleteCriteria}
      />
    </>
  );
}

