import { useEffect, useState } from "react";

function Dashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetch(
    "https://notion-autopilot-backend.zopcloud.zop.dev/api/requests"
);

        const result = await response.json();

        if (!result.success) {
          throw new Error(
            result.message || "Failed to fetch requests"
          );
        }

        setRequests(result.data);
      } catch (error) {
        console.error("Dashboard Error:", error);
        setError("Unable to load requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const pendingCount = requests.filter(
    (item) => item.status === "Pending"
  ).length;

  const highPriorityCount = requests.filter(
    (item) => item.priority === "High"
  ).length;

  const filteredRequests = requests.filter((item) => {
    const statusMatches =
      statusFilter === "All" || item.status === statusFilter;

    const priorityMatches =
      priorityFilter === "All" ||
      item.priority === priorityFilter;

    const searchText = searchTerm.toLowerCase().trim();

    const searchMatches =
      searchText === "" ||
      (item.request || "").toLowerCase().includes(searchText) ||
      (item.category || "").toLowerCase().includes(searchText) ||
      (item.assignedTo || "").toLowerCase().includes(searchText) ||
      (item.priority || "").toLowerCase().includes(searchText) ||
      (item.status || "").toLowerCase().includes(searchText);

    return (
      statusMatches &&
      priorityMatches &&
      searchMatches
    );
  });

  const handleReset = () => {
    setStatusFilter("All");
    setPriorityFilter("All");
    setSearchTerm("");
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="empty-state">
          <div className="empty-icon">⏳</div>

          <h3>Loading requests...</h3>

          <p>
            Please wait while we load your Notion requests.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="empty-state">
          <div className="empty-icon">⚠️</div>

          <h3>Unable to load requests</h3>

          <p>{error}</p>

          <button
            className="clear-search-button"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">

      {/* =========================
          HEADER
      ========================= */}

      <div className="dashboard-header">

        <div>
          <div className="badge">
            OPERATIONS
          </div>

          <h1>
            Dashboard
          </h1>

          <p>
            Monitor requests and follow-ups in one place.
          </p>
        </div>

        <button
          className="refresh-button"
          onClick={() => window.location.reload()}
        >
          ↻ Refresh
        </button>

      </div>


      {/* =========================
          STAT CARDS
      ========================= */}

      <div className="stats">

        <div className="stat-card">

          <span>
            📋 Total Requests
          </span>

          <strong>
            {requests.length}
          </strong>

          <small>
            All requests
          </small>

        </div>


        <div className="stat-card">

          <span>
            ⏳ Pending
          </span>

          <strong>
            {pendingCount}
          </strong>

          <small>
            Need attention
          </small>

        </div>


        <div className="stat-card">

          <span>
            🔥 High Priority
          </span>

          <strong>
            {highPriorityCount}
          </strong>

          <small>
            Urgent attention
          </small>

        </div>


        <div className="stat-card">

          <span>
            ⚠️ Overdue
          </span>

          <strong>
            1
          </strong>

          <small>
            Past deadline
          </small>

        </div>

      </div>


      {/* =========================
          AI DAILY DIGEST
      ========================= */}

      <div className="digest-card">

        <div className="digest-icon">
          🤖
        </div>

        <div className="digest-content">

          <h2>
            AI Daily Digest
          </h2>

          <p>
            You have{" "}
            <strong>
              {pendingCount} pending requests
            </strong>{" "}
            today.

            {" "}

            {highPriorityCount}{" "}
            {highPriorityCount === 1
              ? "is"
              : "are"}{" "}
            high priority.

            {" "}

            The highest priority requests should be
            handled first.
          </p>

        </div>

      </div>


      {/* =========================
          REQUESTS CARD
      ========================= */}

      <div className="requests-card">

        <div className="requests-header">

          <div>

            <h2>
              Recent Requests
            </h2>

            <p>
              Click any request to view full details
            </p>

          </div>

          <span className="request-count">
            {filteredRequests.length} shown
          </span>

        </div>


        {/* =========================
            SEARCH + FILTERS
        ========================= */}

        <div className="request-controls">

          <div className="search-box">

            <label>
              Search
            </label>

            <div className="search-input-wrapper">

              <span className="search-icon">
                🔍
              </span>

              <input
                type="text"
                placeholder="Search requests, category, person..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
              />

            </div>

          </div>


          <div className="filter-group">

            <label>
              Status
            </label>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
            >

              <option value="All">
                All Status
              </option>

              <option value="Pending">
                Pending
              </option>

              <option value="In Progress">
                In Progress
              </option>

              <option value="Completed">
                Completed
              </option>

            </select>

          </div>


          <div className="filter-group">

            <label>
              Priority
            </label>

            <select
              value={priorityFilter}
              onChange={(e) =>
                setPriorityFilter(e.target.value)
              }
            >

              <option value="All">
                All Priority
              </option>

              <option value="High">
                High
              </option>

              <option value="Medium">
                Medium
              </option>

              <option value="Low">
                Low
              </option>

            </select>

          </div>

        </div>


        {/* =========================
            TABLE
        ========================= */}

        <div className="table-container">

          {filteredRequests.length > 0 ? (

            <table>

              <thead>

                <tr>

                  <th>
                    REQUEST
                  </th>

                  <th>
                    CATEGORY
                  </th>

                  <th>
                    PRIORITY
                  </th>

                  <th>
                    ASSIGNED TO
                  </th>

                  <th>
                    STATUS
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredRequests.map(
                  (item, index) => (

                    <tr
                      key={item.id || index}
                      onClick={() =>
                        setSelectedRequest(item)
                      }
                      className="clickable-row"
                    >

                      <td className="request-name">
                        {item.request || "Untitled Request"}
                      </td>

                      <td>
                        {item.category || "General"}
                      </td>

                      <td>

                        <span
                          className={`priority ${
                            (item.priority || "Medium").toLowerCase()
                          }`}
                        >
                          {item.priority || "Medium"}
                        </span>

                      </td>

                      <td>
                        {item.assignedTo || "Not Assigned"}
                      </td>

                      <td>

                        <span
                          className={`status ${
                            (item.status || "Pending")
                              .toLowerCase()
                              .replace(" ", "-")
                          }`}
                        >
                          {item.status || "Pending"}
                        </span>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          ) : (

            <div className="empty-state">

              <div className="empty-icon">
                🔍
              </div>

              <h3>
                No requests found
              </h3>

              <p>
                Try changing your search or filters.
              </p>

              <button
                className="clear-search-button"
                onClick={handleReset}
              >
                Clear Search & Filters
              </button>

            </div>

          )}

        </div>

      </div>


      {/* =========================
          REQUEST DETAILS MODAL
      ========================= */}

      {selectedRequest && (

        <div
          className="modal-overlay"
          onClick={() =>
            setSelectedRequest(null)
          }
        >

          <div
            className="request-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* MODAL HEADER */}

            <div className="modal-header">

              <div>

                <div className="badge">
                  REQUEST DETAILS
                </div>

                <h2>
                  {selectedRequest.request ||
                    "Untitled Request"}
                </h2>

              </div>

              <button
                className="modal-close"
                onClick={() =>
                  setSelectedRequest(null)
                }
              >
                ✕
              </button>

            </div>


            {/* DETAILS */}

            <div className="modal-details">

              <div className="modal-detail">

                <span>
                  Category
                </span>

                <strong>
                  {selectedRequest.category ||
                    "General"}
                </strong>

              </div>


              <div className="modal-detail">

                <span>
                  Priority
                </span>

                <strong>

                  <span
                    className={`priority ${
                      (
                        selectedRequest.priority ||
                        "Medium"
                      ).toLowerCase()
                    }`}
                  >
                    {selectedRequest.priority ||
                      "Medium"}
                  </span>

                </strong>

              </div>


              <div className="modal-detail">

                <span>
                  Assigned To
                </span>

                <strong>
                  {selectedRequest.assignedTo ||
                    "Not Assigned"}
                </strong>

              </div>


              <div className="modal-detail">

                <span>
                  Status
                </span>

                <strong>

                  <span
                    className={`status ${
                      (
                        selectedRequest.status ||
                        "Pending"
                      )
                        .toLowerCase()
                        .replace(" ", "-")
                    }`}
                  >
                    {selectedRequest.status ||
                      "Pending"}
                  </span>

                </strong>

              </div>

            </div>


            {/* DESCRIPTION */}

            <div className="modal-section">

              <h3>
                📝 Request Description
              </h3>

              <p>
                {selectedRequest.description ||
                  "No description available."}
              </p>

            </div>


            {/* AI ACTION */}

            <div className="modal-ai">

              <div className="modal-ai-icon">
                🤖
              </div>

              <div>

                <h3>
                  AI Suggested Action
                </h3>

                <p>
                  {selectedRequest.action ||
                    "No AI suggested action available."}
                </p>

              </div>

            </div>


            {/* CLOSE */}

            <button
              className="modal-close-button"
              onClick={() =>
                setSelectedRequest(null)
              }
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Dashboard;