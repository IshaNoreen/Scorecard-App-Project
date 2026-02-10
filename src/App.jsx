import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";

import Navbar from "./Navbar";
import Scorecards from "./Scorecards";
import ScorecardModal from "./ScorecardModal";
import FiltersModal from "./FiltersModal";
import ScorecardDesign from "./ScorecardDesign";

const ADD_SCORECARD_API =
  "https://fldemo.fivelumenstest.com/api/auth/scorecards/add";
const FILTERS_API_URL =
  "https://fldemo.fivelumenstest.com/api/auth/scorecards";
const GROUPS_API =
  "https://fldemo.fivelumenstest.com/api/auth/groups/all";

const JWT_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6IjYyYzQ0MTUwMDhmNmZkMmE0MmUwNDNlOSJ9LCJpYXQiOjE3NjgwNDYwNDcsImV4cCI6MTc2OTM0MjA0N30.bwc_ws59ohuWEwtsTPxVLwHeGN8_dUmyfl7HvctCvNo";

function App() {
  const navigate = useNavigate();

  const [scorecards, setScorecards] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showScorecardModal, setShowScorecardModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState({});

  const [pagination, setPagination] = useState({
    page: 1,
    perPage: 25,
    total: 0,
    pages: 1,
  });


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

 
  const fetchScorecards = async (filters = {}, page = 1) => {
    setLoading(true);
    try {
      const body = { page, ...filters };

      const res = await fetch(FILTERS_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${JWT_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const result = await res.json();
      const items = Array.isArray(result?.data?.collection)
        ? result.data.collection
        : [];

      setScorecards(
        items.map((item) => ({
          id: item._id,
          name: item.title ?? "-",
          description: item.description ?? "-",
          evaluationType: item.evaluationType ?? "-",
          scoringModel: item.scoringModel ?? "-",
          updated: item.updatedAt
            ? new Date(item.updatedAt).toLocaleDateString()
            : "-",
          active: Boolean(item.isActive),
        }))
      );

      setPagination(result?.data?.pagination ?? pagination);
    } catch (err) {
      console.error("Fetch scorecards error:", err);
      setScorecards([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScorecards();
  }, []);

  
  const addScorecard = async (formData) => {
    setLoading(true);
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        evaluationType: formData.evaluationType,
        scoringModel: formData.scoringModel,
        coachingForm: formData.coachingForm,
        visibleToManagers: formData.visibleToManagers ? "true" : "false",
        coachingPurposeOnly: formData.coachingPurposeOnly ? "true" : "false",
        isAllGroups: Boolean(formData.isAllGroups),
        groups: formData.groups,
      };

      const res = await fetch(ADD_SCORECARD_API, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${JWT_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.success) {
        setShowScorecardModal(false);

        
        navigate(`/scorecards/edit?form=${result.data._id}`);
      } else {
        console.error("Validation failed:", result.errors);
      }
    } catch (err) {
      console.error("Add scorecard error:", err);
    } finally {
      setLoading(false);
    }
  };


  const handleFilterAPI = (filters) => {
    const payload = {
      page: 1,
      isActive:
        filters.status === "true"
          ? true
          : filters.status === "false"
          ? false
          : undefined,
      scoringModelFilter: filters.scoringModel || undefined,
      evaluationTypeFilter: filters.evaluationType || undefined,
      groupIds: filters.isAllGroups ? [] : filters.groups || [],
    };

    setAppliedFilters(payload);
    fetchScorecards(payload, 1);
    setShowFilters(false);
  };

  const handlePageChange = (page) => {
    fetchScorecards(appliedFilters, page);
  };

 
  return (
    <>
      <Navbar />

      <Routes>
       
        <Route path="/" element={<Navigate to="/scorecards" replace />} />

      
        <Route
          path="/scorecards"
          element={
            <>
              <Scorecards
                data={scorecards}
                loading={loading}
                pagination={pagination}
                onAdd={() => setShowScorecardModal(true)}
                onPageChange={handlePageChange}
                onFilterClick={() => setShowFilters(true)}
              />

              {showScorecardModal && (
                <ScorecardModal
                  isOpen={showScorecardModal}
                  onClose={() => setShowScorecardModal(false)}
                  onSave={addScorecard}
                  groupData={groups}
                />
              )}

              {showFilters && (
                <FiltersModal
                  isOpen={showFilters}
                  onClose={() => setShowFilters(false)}
                  onApply={handleFilterAPI}
                  allGroups={groups}
                />
              )}
            </>
          }
        />

    
        <Route path="/scorecard-design" element={<ScorecardDesign />} />

      </Routes>
    </>
  );
}

export default App;
