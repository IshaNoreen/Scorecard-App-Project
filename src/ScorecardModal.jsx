import { useState, useRef, useEffect } from "react";

function ScorecardModal({ isOpen, onClose, onSave, groupData, initialData = null, showId = false, }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    evaluationType: "",
    scoringModel: "",
    coachingForm: "",
    allGroups: false,
    visibleToManagers: false,
    coachingPurposeOnly: false,
  });

  const [errors, setErrors] = useState({});
  const [selected, setSelected] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

useEffect(() => {
  if (initialData && isOpen) {
    const visibleToManagersValue = initialData.visibleToManagers === "true" || initialData.visibleToManagers === true;
    const coachingPurposeOnlyValue = initialData.coachingPurposeOnly === "true" || initialData.coachingPurposeOnly === true;
    const isAllGroupsValue = initialData.isAllGroups === true || initialData.isAllGroups === "true";
    
    setFormData({
      name: initialData.title || "",
      description: initialData.description || "",
      evaluationType: initialData.evaluationType
        ? initialData.evaluationType.charAt(0).toUpperCase() +
          initialData.evaluationType.slice(1)
        : "",
      scoringModel: initialData.scoringModel
        ? initialData.scoringModel.charAt(0).toUpperCase() +
          initialData.scoringModel.slice(1)
        : "",
      coachingForm: initialData.coachingForm || "",
      allGroups: isAllGroupsValue,
      visibleToManagers: visibleToManagersValue,
      coachingPurposeOnly: coachingPurposeOnlyValue,
    });

    if (!isAllGroupsValue && initialData.groups?.length) {
      const selectedGroups = groupData.filter((g) =>
        initialData.groups.includes(g.id)
      );
      setSelected(selectedGroups);
      setSelectAll(false);
    } else {
      setSelected([]);
      setSelectAll(false);
    }
  }
}, [initialData, isOpen, groupData]);



  const filteredGroups = groupData.filter((group) =>
    group.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSelect = (group) => {
    setSelected((prev) => {
      const exists = prev.some((g) => g.id === group.id);
      const newSelected = exists
        ? prev.filter((g) => g.id !== group.id)
        : [...prev, group];

      setSelectAll(newSelected.length === groupData.length);
      return newSelected;
    });
  };
  
  const validateForm = () => {
    let errors = {};
    if (!formData.name) errors.name = "Name is required";
    if (!formData.description)
      errors.description = "Description is required";
    if (!formData.evaluationType)
      errors.evaluationType = "Please select evaluation type";
    if (!formData.scoringModel)
      errors.scoringModel = "Please select scoring model";
    if (!formData.coachingForm)
      errors.coachingForm = "Please select coaching form";
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    onSave({
      id: initialData?.id || initialData?._id,
      title: formData.name,
      description: formData.description,
      evaluationType: formData.evaluationType.toLowerCase(),
      scoringModel: formData.scoringModel.toLowerCase(),
      coachingForm: formData.coachingForm,
      visibleToManagers: formData.visibleToManagers  ? "true" : "false", 
      coachingPurposeOnly:formData.coachingPurposeOnly ? "true" : "false",
      groups: formData.allGroups
        ? groupData.map((g) => g.id)
        : selected.map((g) => g.id),
       isAllGroups: formData.allGroups,

    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" aria-modal="true">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <span>
                <h4 className="modal-title">Scorecard Settings</h4>
                <p>Manage scorecard settings here</p>
              </span>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onClose}
              ></button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                {showId && initialData && (
                  <div className="mb-3">
                    <label className="form-label fw-semibold">ID</label>
                    <input
                      type="text"
                      className="form-control"
                      value={initialData._id || ""}
                      readOnly
                    />
                  </div>
                )}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter scorecard name here..."
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && (
                    <div className="text-danger small">{errors.name}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    name="description"
                    placeholder="Enter scorecard description here..."
                    className="form-control"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                  />
                  {errors.description && (
                    <div className="text-danger small">{errors.description}</div>
                  )}
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6>All Groups (Apply to All New Groups)</h6>
                  <div className="form-check form-switch mb-2">
                    <input
                    type="checkbox"
                    name="allGroups"
                    className="form-check-input"
                    checked={formData.allGroups}
                    onChange={(e) => {
                      handleChange(e);
                      if (e.target.checked) {
                        setSelected(groupData);
                        setSelectAll(true);
                      } else {
                        setSelected([]);
                        setSelectAll(false);
                      }
                    }}
                  />
                  
                  </div>
                </div>

                  {!formData.allGroups && (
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
                         style={{ maxHeight: "200px", overflowY: "auto", background: "white", zIndex: 1000 }}
                       >
                        
                         <input
                           type="text"
                           placeholder="Type Something"
                           className="form-control mb-2"
                           value={search}
                           onChange={(e) => setSearch(e.target.value)}
                         />
                 
                         <div className="form-check mb-1">
                           <input
                             type="checkbox"
                             className="form-check-input"
                             checked={selectAll}
                             onChange={() => {
                               if (selectAll) {
                                 setSelected([]);
                                 setSelectAll(false);
                               } else {
                                 setSelected(filteredGroups);
                                 setSelectAll(true);
                               }
                             }}
                           />
                           <label className="form-check-label">Select All</label>
                         </div>
                 
                        
                         {filteredGroups.map((group) => (
                           <div className="form-check" key={group.id}>
                             <input
                               type="checkbox"
                               className="form-check-input"
                               checked={!!selected.find((g) => g.id === group.id)}
                               onChange={() => handleSelect(group)}
                             />
                             <label className="form-check-label">{group.name}</label>
                           </div>
                         ))}
                       </div>
                     )}
                   </div>
                   )}                 
                <div className="mb-3 mt-3">
                  <label className="form-label fw-semibold">Evaluation Type</label>
                  <select
                    name="evaluationType"
                    className="form-select"
                    value={formData.evaluationType}
                    onChange={handleChange}
                  >
                    <option value="">Select Evaluation Type</option>
                    <option value="Manual">Manual</option>
                    {/* <option value="AI">AI</option> */}
                  </select>
                  {errors.evaluationType && (
                    <div className="text-danger small">{errors.evaluationType}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Scoring Model</label>
                  <select
                    name="scoringModel"
                    className="form-select"
                    value={formData.scoringModel}
                    onChange={handleChange}
                  >
                    <option value="">Select Scoring Model</option>
                    <option value="Weighted">Weighted</option>
                    <option value="Equal">Equal</option>
                    <option value="Selective">Selective</option>
                    <option value="Audit">Audit</option>
                  </select>
                  {errors.scoringModel && (
                    <div className="text-danger small">{errors.scoringModel}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Coaching Form</label>
                  <select
                    name="coachingForm"
                    className="form-select"
                    value={formData.coachingForm}
                    onChange={handleChange}
                  >
                    <option value="">Select Coaching Form</option>
                    <option value="62c468c908f6fd2a42e044ad">Weekly Performance Review</option>
                    <option value="62c46b9608f6fd2a42e044bb">One on One</option>
                    <option value="63053017bff36191fc43260c">Documentation</option>
                    <option value="63220239b288c12ebbbb14aa">User Feedback</option>
                    <option value="63f52beb9d2946874240c301">CF - Agent Can't View</option>
                    <option value="63f52c169d2946874240c303">CF - Agent Can View</option>
                    <option value="63f62d299d2946874240c38f">QA - Coaching Form</option>
                    <option value="6488f2588bc0bd20973cadc7">Basic Coaching Form</option>
                    <option value="65a0302b1622091d5896a107">Coaching Form - Testing Groups</option>
                    <option value="65a030861622091d5896a109">Coaching Form - Testing Form Fields</option>
                    <option value="6662f6f51319abb22d61fda4">By checking this box, all coaching sessions comple</option>
                    <option value="6662f74c1319abb22d61fda8">By checking this box, all coaching sessions completed using this</option>
                    <option value="6662ff071319abb22d61fdb7">Edit</option>
                    <option value="666656dd1319abb22d61fdef">Commitment Testing 1</option>
                    <option value="6666b4d21319abb22d61fe28">commitments testing 123</option>
                    <option value="66674b131319abb22d61fe50">Generative AI Test</option>
                    <option value="66684bd31319abb22d61fe75">Coaching Form Settings Reminders</option>
                    <option value="66698c101319abb22d61fe8f">Add follow up date</option>
                    <option value="666ac4797eb797c675521229">Coaching Form Settings 1</option>
                    <option value="666ad2673d37860904e388e6">latest testing 1</option>
                    <option value="666af76b3d37860904e388f6">Last Testing 1 Edit From Settings</option>
                    <option value="66901b4b4e34ad5be9e3d380">Commmm</option>
                    <option value="669e659135507fb1778d76aa">Test Coaching Form - No Notification</option>
                    <option value="669e722535507fb1778d76cb">Test Coaching Form - No Notifications Correct</option>
                    <option value="66cf0f878ac6ef45987565a1">Agent Notification</option>
                    <option value="66cf0fdb8ac6ef45987565a8">No Agent Notification</option>
                    <option value="670d3613208051aedc445f8b">Test Form</option>
                    <option value="6712468c208051aedc446006">Form</option>
                    <option value="6717af065cc26b25047c0f78">Five Lumens Form</option>
                    <option value="67181cbb5cc26b25047c0f7a">Includes All Coaching Questions</option>
                    <option value="673b075f092edff0d9210119">Scorecard Form</option>
                    <option value="674b042f702ad7dc93ded1bf">Basic Coaching Form with User Acknowledgement</option>
                    <option value="674b048b702ad7dc93ded1c1">Basic Coaching Form with No User Acknowledgement</option>
                    <option value="674c7c38cdefaa1d1a669afc">All Fields</option>
                    <option value="676189931ceb22a080ebf2bc">Export Test</option>
                    <option value="67628c851ceb22a080ebf554">Commitments 18DEC</option>
                    <option value="6762d884c4030750ca61142d">gsddgsDG</option>
                    <option value="67640b2200115d6e9f7e706b">Coaching Form</option>
                    <option value="67642b5904f7577542cb4f7e">ds</option>
                    <option value="67696391ef8f468f9f61a373">Coaching Form for Admin</option>
                    <option value="67697341ef8f468f9f61a418">23 DEC 2024</option>
                    <option value="6769763fef8f468f9f61a421">Lumens Coaching Form</option>
                    <option value="678561e1afce6559aa0742ac">Jan 13, 2025</option>
                    <option value="67865ac5afce6559aa0744cc">New Form</option>
                    <option value="678a4a644933b8d158812995">Jan 25</option>
                    <option value="678d05a04933b8d1588135ae">Test - Visible to Agent</option>
                    <option value="678d06354933b8d1588135b3">Test - Not Visible to Agent</option>
                    <option value="67925ddb0bfaa19c2babbd23">Jan 23, 2025</option>
                    <option value="6797bfd015626a218c6c2185">All Groups (Apply to All New Groups)</option>
                    <option value="6797cd5e15626a218c6c21df">27 Jan Coaching</option>
                    <option value="6798a16ad115f03aeb6bb681">Clone Coaching form 27 Jan</option>
                    <option value="6798d03ab256a93d5f3d2769">Jan 28</option>
                    <option value="6798f15db256a93d5f3d281c">Clone Coaching Form</option>
                    <option value="6798fc9f28b1544bed51fbc3">24 Cloning</option>
                    <option value="6799028e28b1544bed51fcdd">asdasdasd</option>
                    <option value="6799069b28b1544bed51fd38">Multi Select with more options</option>
                    <option value="67990a4428b1544bed51fdb5">Advance 29</option>
                    <option value="679b475f0fc5328fd21fa9f1">Final Round</option>
                    <option value="679b6b68a2af2496fea680ef">All Required True</option>
                    <option value="679b6e04a2af2496fea68129">xhsbxxhs jx</option>
                    <option value="67adc5e5cd97fd07f8a17c1a">Live Testing Feb 13</option>
                    <option value="67adfd7ecd97fd07f8a17c70">Third Level</option>
                    <option value="67adfef2cd97fd07f8a17c77">Clone</option>
                    <option value="67ae65e7cd97fd07f8a183f0">Simple Coaching Form</option>
                    <option value="67ae79d0cd97fd07f8a1860b">Commitment</option>
                    <option value="67b49bbc1e6509364b9b0803">Test - All Groups - Agent View</option>
                    <option value="67b4a7581e6509364b9b08a5">Visible to Manager Only</option>
                    <option value="67b4aa2f1e6509364b9b08f5">Another Form</option>
                    <option value="67b5a0571e6509364b9b0e21">H - Visible to Manage Only</option>
                    <option value="67b5a08e1e6509364b9b0e25">H - Not Visible to Manger Only</option>
                    <option value="67b5aa9752dc11bb4cf458a8">testing visibilty</option>
                    <option value="67c08cc7341000a487ac2460">Coaching Form Edited</option>
                    <option value="67c0df026b832fac2e4acbf0">Coaching Form - Single & Multi Select - All Groups</option>
                    <option value="67d320d55a08ab6cac659d16">Testing Email with Manager Only</option>
                    <option value="67d321925a08ab6cac659d3f">Testing Email with Agent View</option>
                    <option value="67d323b95a08ab6cac659d96">Testing email with agent view</option>
                    <option value="67d32ec985791b7652415834">Testing Devteam</option>
                    <option value="67d32f3d85791b765241583f">Testing Devteam 2</option>
                    <option value="67d3309f85791b765241584a">Testing Devteam 3</option>
                    <option value="67d44daf0380eb8e695a51fa">New Clone Testing Coaching Form</option>
                    <option value="67d44de20380eb8e695a521a">New Clone Testing Coaching Form 2</option>
                    <option value="67d453400380eb8e695a5259">Notify Agent</option>
                    <option value="67d453b60380eb8e695a526e">Agent View No Email</option>
                    <option value="67d454470380eb8e695a5273">Agent View Notify Agent</option>
                    <option value="67d45a1e0380eb8e695a52d5">Email is needed</option>
                    <option value="67d7ef892d21fcf1506d695c">Primary testing</option>
                    <option value="67d7f0262d21fcf1506d6963">New Structure</option>
                    <option value="67d7f6743a781af21a0dc897">long form</option>
                    <option value="67e5266c60a772356302793d">AI In Action</option>
                    <option value="67e5660060a7723563027ac9">new one</option>
                    <option value="67e573ea60a7723563027c5f">Basic AI Coaching Form</option>
                    <option value="67e80584572ea284396e93f0">Mgr View Only - Email Notification Enabled</option>
                    <option value="67e8066a572ea284396e93fd">Mgr View Only - No Email Notification Enabled</option>
                    <option value="67e806ce572ea284396e9406">Agent View - Email Notification Enabled</option>
                    <option value="67ff6e05ed79eb0c4dfbb1e9">New Form on April-16-25</option>
                    <option value="6802605a28175d63041c2a07">Andrew Test - Basic for Scorecard</option>
                    <option value="6802609128175d63041c2a09">Andrew Test - All Fields</option>
                    <option value="6808d418aba6a03bd0d7b1cf">Test Safeguard added for Single Select</option>
                    <option value="680f94cfa516494e93558b21">New Form April 28</option>
                    <option value="6818cc49a516494e9355b9f5">API Testing Coaching Form</option>
                    <option value="682f55699c14ca785eb35923">May 22nd Live Form</option>
                    <option value="6854408674814a8e66f308f4">Test Coaching Form Visible to Manager Only - Yes</option>
                    <option value="686501f66acc7324b84b7689">Reports Coaching Form</option>
                    <option value="6888cb3bee2343d29fb71076">KPI Testing</option>
                    <option value="6894baea51316aa373df4b3b">fdsgag</option>
                    <option value="6894d7301ebf2da898da5816">With new logic</option>
                    <option value="6894d7c41ebf2da898da5824">With new logic final phase</option>
                    <option value="6894d7f11ebf2da898da5833">With new logic deleted group</option>
                    <option value="6894e3a11ebf2da898da5919">KPI New Form</option>
                    <option value="6895fd8dc7ee03c3db3c1971">CPO TEST</option>
                    <option value="689dd7234a76b76830285bac">V2M coaching Form</option>
                    <option value="68b808009cb018b142817425">P S Auto Evaluated on</option>
                    <option value="68b95c4cdff4f6c20c9e4334">Follow up date</option>
                    <option value="68c19cd06b9bf097d0837bd3">Commitment</option>
                    <option value="68cab0d918572d53ff710985">NEW FUD</option>
                    <option value="68cab56118572d53ff7109b9">Follow Up With Notes</option>
                    <option value="68cab5d718572d53ff7109bb">Follow Up Without Notes</option>
                    <option value="68fb3c0b842dfa9836206ddd">KPI test</option>
                    <option value="68fb3d07842dfa9836206ddf">KPI TEST 2</option>
                 
                   </select>
                     {errors.coachingForm && (
                     <div className="text-danger small">{errors.coachingForm}</div>
                       )}
                   </div>
                 
                <p className="text-muted mt-2">Additional Settings</p>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <label className="form-check-label fw-semibold">
                    Visible to Manager Only
                  </label>
                  <div className="form-check form-switch mb-2">
                    <input
                      type="checkbox"
                      name="visibleToManagers"
                      className="form-check-input"
                      checked={formData.visibleToManagers}
                      onChange={handleChange}
                      
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <label className="form-check-label fw-semibold">
                    Coaching Purposes Only
                  </label>
                  <div className="form-check form-switch mb-2">
                    <input
                      type="checkbox"
                      name="coachingPurposeOnly"
                      className="form-check-input"
                      checked={formData.coachingPurposeOnly}
                      onChange={handleChange}
                      
                    />
                  </div>
                </div>

                <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                onClick={handleSubmit}
              >
                {initialData ? "Update" : "Create"}
              </button>
            </div>
              </form>
            </div>
            
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  );
}

export default ScorecardModal;

