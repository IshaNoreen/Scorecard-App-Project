import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import MetadataManager from "./MetadataManager";
import ScoringManager from "./ScoringManager";
import ScorecardModal from "./ScorecardModal";


export default function ScorecardDesign() {
  
  const EDIT_SCORECARD_API = "https://fldemo.fivelumenstest.com/api/auth/scorecards/edit";
  const UPDATE_SETTINGS_API = "https://fldemo.fivelumenstest.com/api/auth/scorecards/update/settings";
  const GROUPS_API = "https://fldemo.fivelumenstest.com/api/auth/groups/all";
  const JWT_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6IjYyYzQ0MTUwMDhmNmZkMmE0MmUwNDNlOSJ9LCJpYXQiOjE3NjgwNDYwNDcsImV4cCI6MTc2OTM0MjA0N30.bwc_ws59ohuWEwtsTPxVLwHeGN8_dUmyfl7HvctCvNo";
  const [searchParams] = useSearchParams();
  const id = searchParams.get("form");
  const isEditMode = searchParams.get("mode") === "edit";
  

  console.log("Scorecard ID from URL:", id);
  const [scorecardName, setScorecardName] = useState("Scorecard Name");
  console.log("Initial scorecardName:", scorecardName);
  const [metaData, setMetaData] = useState([]);
  const [sections, setSections] = useState([]);
  const [file, setFile] = useState(null);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [scorecardData, setScorecardData] = useState(null); 
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(false);


 useEffect(() => {
  fetch(GROUPS_API, {
    headers: { Authorization: `Bearer ${JWT_TOKEN}` },
  })
    .then((res) => res.json())
    .then((result) => {
      const list = Array.isArray(result?.data) ? result.data : [];
      setGroups(
        list.map((g) => ({
          id: g._id,
          name: g.title,
        }))
      );
    })
    .catch((err) => {
      console.error("Groups fetch error:", err);
      setGroups([]);
    });
}, []);

 useEffect(() => {
  const fetchScorecard = async () => {
    setLoading(true);
    try {
      const res = await fetch(EDIT_SCORECARD_API, {
        method: "POST", 
        headers: {
          Authorization: `Bearer ${JWT_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }), 
      });

      const result = await res.json();
        console.log("API result:", result);

      if (result.success && result.data) {
        const data = result.data;
        setScorecardName(data.title || "Scorecard Name");
        setScorecardData(data);
        setMetaData(data.metaData || []);
         console.log("MetaData updated:", metaData);
        setSections(
          (data.sections || []).map((s) => ({
            ...s,
            criteria: s.criteria || [],
          }))
        );
      }
    } catch (err) {
      console.error("Failed to fetch scorecard:", err);
    } finally {
      setLoading(false);
    }
  };

//   if (id) fetchScorecard();
// }, [id]);


  if (id && isEditMode) {
    fetchScorecard();
  }
}, [id, isEditMode]);
 

  const totalPoints = sections.reduce((sum, s) => sum + (s.criteria?.length || 0), 0);

  const handleSaveSettings = async (settingsData) => {
    try {
      const res = await fetch(UPDATE_SETTINGS_API, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${JWT_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(settingsData),
      });
      const result = await res.json();
      if (result.success) {
        setScorecardData(settingsData);
        setScorecardName(settingsData.title);
        alert("Settings updated successfully");
      } else {
        alert("Failed to update settings");
      }
    } catch (err) {
      console.error("Update settings error:", err);
    }
  };

  const handleSaveOnly = () => {
    if (metaData.length === 0) {
      alert("Please add at least one Meta Data field before saving.");
      return;
    }

    const hasCriteria = sections.some((s) => s.criteria && s.criteria.length > 0);
    if (!hasCriteria) {
      alert("Please add at least one Scoring Criteria before saving.");
      return;
    }

    const payload = {
      metaData,
      sections,
    };

    console.log("Saving payload:", payload);
    alert("Successfully Saved!");
  };

if (loading) return <div className="container py-4">Loading Scorecard...</div>;



 return (
  <div className="container py-4">
    <div className="card scorecard-card">
      <div className="p-3 d-flex justify-content-between align-items-start border-bottom">
        <div>
          <h6 className="mb-1">{scorecardName}</h6>
          <p className="text-muted mb-0">
            Design your scorecard by adding or removing different meta data fields or scoring criteria
          </p>
        </div>

        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="btn btn-outline-secondary"
            title="Scorecard Settings"
            onClick={() => setIsSettingsModalOpen(true)}
          >
            <i className="bi bi-gear"></i>
          </button>
          <button className="btn btn-primary" onClick={handleSaveOnly}>
            Save Only
          </button>
        </div>
      </div>

      {/* Metadata Manager Component */}
      <MetadataManager metaData={metaData} onMetaDataChange={setMetaData} />

      {/* Scoring Manager Component */}
      <ScoringManager sections={sections} onSectionsChange={setSections} />

      {/* Test Scorecard Section */}
      <div className="border-top">
        <h5 className="test-header">Test Scorecard</h5>
        <div className="test-body d-flex align-items-center justify-content-between">
          <input
            type="file"
            className="form-control w-50"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <button className="btn btn-primary" disabled={!file}>
            Test Scorecard
          </button>
        </div>
      </div>

      {/* Settings Modal */}
      <ScorecardModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        onSave={handleSaveSettings}
        groupData={groups}
        initialData={scorecardData}
        showId={true}
         isEditMode={isEditMode}
      />
    </div>
  </div>
);
}
