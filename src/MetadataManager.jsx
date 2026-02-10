import { useState } from "react";
import {
  AddMetaDataModal,
  AddSingleSelectModal,
  AddMultiSelectModal,
  AddSmallTextModal,
  AddLargeTextModal,
  AddDateModal
} from "./MetaDataModals";
import DeleteMetaDataModal from "./DeleteMetaDataModal";

export default function MetadataManager({ metaData, onMetaDataChange }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMeta, setEditingMeta] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [metaToDelete, setMetaToDelete] = useState(null);

  const [isSingleSelectModalOpen, setIsSingleSelectModalOpen] = useState(false);
  const [editingSingleSelect, setEditingSingleSelect] = useState(null);
  const [isMultiSelectModalOpen, setIsMultiSelectModalOpen] = useState(false);
  const [editingMultiSelect, setEditingMultiSelect] = useState(null);

  const [isSmallTextModalOpen, setIsSmallTextModalOpen] = useState(false);
  const [editingSmallText, setEditingSmallText] = useState(null);

  const [isLargeTextModalOpen, setIsLargeTextModalOpen] = useState(false);
  const [editingLargeText, setEditingLargeText] = useState(null);

  const [isDateModalOpen, setIsDateModalOpen] = useState(false);
  const [editingDate, setEditingDate] = useState(null);

  const handleAddMetaData = (newMeta) => {
  if (editingMeta) {
    const updated = metaData.map((m) =>
      m.id === editingMeta.id
        ? { ...m, ...newMeta, id: editingMeta.id }
        : m
    );

    onMetaDataChange(updated);
    setEditingMeta(null);
  } else {
    onMetaDataChange([...metaData, newMeta]);
  }
};


 const handleEditMeta = (meta) => {
  setEditingMeta(meta);

  if (meta.type === "metaData") {
    setIsModalOpen(true); 
  }
  else if (meta.type === "smallText") {
    setEditingSmallText(meta);
    setIsSmallTextModalOpen(true);
  } 
  else if (meta.type === "largeText") {
    setEditingLargeText(meta);
    setIsLargeTextModalOpen(true);
  } 
  else if (meta.type === "date") {
    setEditingDate(meta);
    setIsDateModalOpen(true);
  } 
  else if (meta.type === "singleSelect") {
    setEditingSingleSelect(meta);
    setIsSingleSelectModalOpen(true);
  } 
  else if (meta.type === "multiSelect") {
    setEditingMultiSelect(meta);
    setIsMultiSelectModalOpen(true);
  }
};



  const handleDeleteMeta = (meta) => {
    setMetaToDelete(meta);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteMeta = () => {
    onMetaDataChange(metaData.filter((m) => m.id !== metaToDelete.id));
    setMetaToDelete(null);
    setIsDeleteModalOpen(false);
  };

  return (
    <>
      <div className="scorecard-row mb-2 d-flex align-items-center justify-content-between">

        <h5>Meta Data</h5>
        <div className="dropdown" >
          
          <button className="btn btn-sm btn-light" type="button" data-bs-toggle="dropdown">
            ⋮
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
            <li>
              <button className="dropdown-item" onClick={() => setIsModalOpen(true)}>
                Add Meta Data
              </button>
            </li>
            <li>
              <button className="dropdown-item" onClick={() => setIsSingleSelectModalOpen(true)}>
                Add Single Select
              </button>
            </li>
            <li>
              <button
                className="dropdown-item"
                onClick={() => {
                  setEditingMultiSelect(null);
                  setIsMultiSelectModalOpen(true);
                }}
              >
                Add Multi Select
              </button>
            </li>
            <li>
              <button
                className="dropdown-item"
                onClick={() => {
                  setEditingSmallText(null);
                  setIsSmallTextModalOpen(true);
                }}
              >
                Add Small Text
              </button>
            </li>
            <li>
              <button
                className="dropdown-item"
                onClick={() => {
                  setEditingLargeText(null);
                  setIsLargeTextModalOpen(true);
                }}
              >
                Add Large Text
              </button>
            </li>
            <li>
              <button
                className="dropdown-item"
                onClick={() => {
                  setEditingDate(null);
                  setIsDateModalOpen(true);
                }}
              >
                Add Date
              </button>
            </li>
          </ul>
        </div>
      </div>

     <div className="mb-3">
 
  {metaData.map((m) => (
  <div key={m.id} className="mb-3 p-3  border rounded"  style={{ marginLeft: "15px", marginRight: "15px" }}>

    <div className="d-flex justify-content-between align-items-start">
      <div>
        <span style={{ marginRight: "10px" }}>•</span>
        <span>{m.description}</span>
      </div>

      <div className="dropdown">
        <button className="btn btn-sm btn-light" data-bs-toggle="dropdown">
          ⋮
        </button>
        <ul className="dropdown-menu dropdown-menu-end">
          <li>
            <button className="dropdown-item" onClick={() => handleEditMeta(m)}>
              Edit MetaData
            </button>
          </li>
          <li>
            <button className="dropdown-item" onClick={() => handleDeleteMeta(m)}>
              Delete MetaData
            </button>
          </li>
        </ul>
      </div>
    </div>

   
{m.type === "metaData" && (
  <input
    type="text"
    className="form-control mt-2"
    style={{ width: "60%" }}
    placeholder="Enter response here..."
    readOnly
  />
)}


{m.type === "smallText" && (
  <input
    type="text"
    className="form-control mt-2"
    style={{ width: "60%" }}
    placeholder="Enter response here..."
    readOnly
  />
)}


{m.type === "largeText" && (
  <textarea
    className="form-control mt-2"
    style={{ width: "60%" }}
    rows={4}
    placeholder="Enter response here..."
    readOnly
  />
)}


{m.type === "date" && (
  <input
    type="date"
    className="form-control mt-2"
    style={{ width: "60%" }}
    readOnly
  />
)}


{m.type === "singleSelect" && (
  <select className="form-select mt-2 form-builder-select" disabled>
    <option>Select from the list of options</option>
    {m.options?.map((opt, idx) => (
      <option key={idx}>{opt.label}</option>
    ))}
  </select>
)}


{m.type === "multiSelect" && (

  <select className="form-select mt-2 form-builder-select" disabled>
    <option>Select from the list of options</option>
    {m.options?.map((opt, idx) => (
      <option key={idx}>{opt.label}</option>
    ))}
  </select>
  
)}
  </div>
))}

</div>

      <AddMetaDataModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
       onAdd={handleAddMetaData}
       initialValue={editingMeta}
       isEditing={!!editingMeta}
      />


      <AddSingleSelectModal
        isOpen={isSingleSelectModalOpen}
        onClose={() => {
        setIsSingleSelectModalOpen(false);
        setEditingSingleSelect(null);
       }}
       onSave={handleAddMetaData}
       editingMeta={editingSingleSelect}
      />

     <AddMultiSelectModal
       isOpen={isMultiSelectModalOpen}
       onClose={() => {
       setIsMultiSelectModalOpen(false);
       setEditingMultiSelect(null);
      }}
      onSave={handleAddMetaData}
     editingMeta={editingMultiSelect}
    />


      <AddSmallTextModal
        isOpen={isSmallTextModalOpen}
        onClose={() => setIsSmallTextModalOpen(false)}
        onSave={handleAddMetaData}
        editingMeta={editingSmallText}
      />

      <AddLargeTextModal
        isOpen={isLargeTextModalOpen}
        onClose={() => setIsLargeTextModalOpen(false)}
        onAdd={handleAddMetaData}
        initialValue={editingLargeText || {}}
        isEditing={!!editingLargeText}
      />

      <AddDateModal
        isOpen={isDateModalOpen}
        onClose={() => setIsDateModalOpen(false)}
        onAdd={handleAddMetaData}
        initialValue={editingDate || {}}
        isEditing={!!editingDate}
      />

      <DeleteMetaDataModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDeleteMeta}
      />
    </>
  );
}
