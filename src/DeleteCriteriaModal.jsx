function DeleteCriteriaModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="custom-modal-backdrop">
      <div className="custom-modal-box">

        <div className="custom-modal-title">
          Delete Criteria
        </div>

        <div className="custom-modal-body">
          Deleting this criteria will permanently remove it from the scorecard.
          <br />
          Are you sure you want to delete this criteria?
        </div>

        <div className="custom-modal-footer">
          <button
            className="custom-btn cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="custom-btn delete-btn"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  );
}

export default DeleteCriteriaModal;
