import { useState } from "react";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [page, setPage] = useState("request");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [requestType, setRequestType] = useState("");
  const [request, setRequest] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

 const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setResult(null);

  try {
    const response = await fetch("https://notion-autopilot-backend.zopcloud.zop.dev/api/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: requestType,
        description: `${request}\n\nSubmitted by: ${name}\nEmail: ${email}`,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || data.message || "Request failed");
    }

    setResult({
      category: data.data.category,
      priority: data.data.priority,
      assignedTo: data.data.owner,
      status: "Pending",
      reply: data.data.reply,
    });
  } catch (error) {
    console.error("Frontend Error:", error);

    alert(error.message);
  } finally {
    setLoading(false);
  }
};

  const handleNewRequest = () => {
    setName("");
    setEmail("");
    setRequestType("");
    setRequest("");
    setResult(null);
  };

  return (
    <div className="app">

      {/* =========================
          NAVBAR
      ========================= */}

      <nav className="navbar">

        <div className="logo">
          ⚡ Notion AutoPilot
        </div>

        <div className="nav-links">

          <button
            className={page === "request" ? "nav-active" : ""}
            onClick={() => setPage("request")}
          >
            Submit Request
          </button>

          <button
            className={page === "dashboard" ? "nav-active" : ""}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>

        </div>

      </nav>


      {/* =========================
          REQUEST PAGE
      ========================= */}

      {page === "request" && (

        <main className="container">

          {/* HERO */}

          <section className="hero">

            <div className="badge">
              AI-POWERED OPERATIONS
            </div>

            <h1>
              Turn Requests Into Actions
            </h1>

            <p>
              AI understands requests, assigns priority,
              and helps your organization take action.
            </p>

          </section>


          {/* FORM CARD */}

          <section className="card">

            <h2>
              Submit a Request
            </h2>

            <p className="description">
              Tell us what you need help with.
              AI will analyze your request automatically.
            </p>


            <form onSubmit={handleSubmit}>

              {/* NAME */}

              <div className="input-group">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

              </div>


              {/* EMAIL */}

              <div className="input-group">

                <label>
                  Email
                </label>

                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

              </div>


              {/* REQUEST TYPE */}

              <div className="input-group">

                <label>
                  Request Type
                </label>

                <select
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  required
                >

                  <option value="">
                    Select request type
                  </option>

                  <option value="Attendance">
                    Attendance
                  </option>

                  <option value="Leave">
                    Leave
                  </option>

                  <option value="Fees">
                    Fees
                  </option>

                  <option value="Complaint">
                    Complaint
                  </option>

                  <option value="Technical Issue">
                    Technical Issue
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>


              {/* REQUEST */}

              <div className="input-group">

                <label>
                  Your Request
                </label>

                <textarea
                  rows="6"
                  placeholder="Example: My attendance is showing incorrectly..."
                  value={request}
                  onChange={(e) => setRequest(e.target.value)}
                  required
                />

              </div>


              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
              >

                {loading
                  ? "🤖 AI is analyzing..."
                  : "✨ Analyze & Submit"}

              </button>

            </form>

          </section>


          {/* =========================
              RESULT CARD
          ========================= */}

          {result && (

            <section className="result-card">

              <div className="result-heading">

                <div className="success-icon">
                  ✓
                </div>

                <div>

                  <h2>
                    Request Processed
                  </h2>

                  <p>
                    AI has analyzed your request.
                  </p>

                </div>

              </div>


              <div className="result-grid">

                <div className="result-item">

                  <span>
                    Category
                  </span>

                  <strong>
                    {result.category}
                  </strong>

                </div>


                <div className="result-item">

                  <span>
                    Priority
                  </span>

                  <strong>
                    {result.priority}
                  </strong>

                </div>


                <div className="result-item">

                  <span>
                    Assigned To
                  </span>

                  <strong>
                    {result.assignedTo}
                  </strong>

                </div>


                <div className="result-item">

                  <span>
                    Status
                  </span>

                  <strong>
                    {result.status}
                  </strong>

                </div>

              </div>


              <div className="ai-reply">

                <strong>
                  🤖 AI Suggested Reply
                </strong>

                <p>
                  {result.reply}
                </p>

              </div>


              {/* NEW REQUEST BUTTON */}

              <button
                className="new-request-button"
                onClick={handleNewRequest}
              >
                ➕ Submit Another Request
              </button>

            </section>

          )}


          {/* =========================
              HOW IT WORKS
          ========================= */}

          <section className="how-section">

            <div className="how-heading">

              <div className="badge">
                SIMPLE AUTOMATION
              </div>

              <h2>
                How Notion AutoPilot Works
              </h2>

              <p>
                From a simple request to an actionable task
                in just a few steps.
              </p>

            </div>


            <div className="steps">

              <div className="step-card">

                <div className="step-number">
                  1
                </div>

                <div className="step-icon">
                  📝
                </div>

                <h3>
                  Submit
                </h3>

                <p>
                  A student, employee or member
                  submits a request.
                </p>

              </div>


              <div className="step-card">

                <div className="step-number">
                  2
                </div>

                <div className="step-icon">
                  🤖
                </div>

                <h3>
                  AI Understands
                </h3>

                <p>
                  AI classifies the request,
                  identifies priority and understands
                  what action is needed.
                </p>

              </div>


              <div className="step-card">

                <div className="step-number">
                  3
                </div>

                <div className="step-icon">
                  🎯
                </div>

                <h3>
                  Auto Route
                </h3>

                <p>
                  The request is assigned to
                  the right person or team.
                </p>

              </div>


              <div className="step-card">

                <div className="step-number">
                  4
                </div>

                <div className="step-icon">
                  🔔
                </div>

                <h3>
                  Follow Up
                </h3>

                <p>
                  AI tracks pending work and
                  helps prevent missed follow-ups.
                </p>

              </div>

            </div>

          </section>

        </main>

      )}


      {/* =========================
          DASHBOARD PAGE
      ========================= */}

      {page === "dashboard" && (

        <main className="container">

          <Dashboard />

        </main>

      )}

    </div>
  );
}

export default App;