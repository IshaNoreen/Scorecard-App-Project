import { useState } from "react";
import AddSectionModal from "./AddSectionModal";

function ScoringSection() {
  const [sections, setSections] = useState([]);
  const [open, setOpen] = useState(false);

  const addSection = (section) => {
    setSections([...sections, section]);
    console.log("Section Added:", section);
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Scoring</h3>

      <button onClick={() => setOpen(true)}>
        Add Section
      </button>

      {sections.map((s) => (
        <div key={s.id}>
          <strong>{s.title}</strong>
        </div>
      ))}

      <div>
        <strong>Total Possible Points:</strong> 0
      </div>

      <AddSectionModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onAdd={addSection}
      />
    </div>
  );
}

export default ScoringSection;
