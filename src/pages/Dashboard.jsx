
import {
  Briefcase,
  Send,
  CalendarDays,
  CheckCircle,
  XCircle,
  Plus,
} from "lucide-react";

import StatCard from "../components/StatCard";

function Dashboard({ applications, setActivePage }) {
  const total = applications.length;

  const applied = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const interviews = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selected = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  const statusData = [
    {
      name: "Applied",
      count: applied,
      color: "applied",
    },
    {
      name: "Interview",
      count: interviews,
      color: "interview",
    },
    {
      name: "Selected",
      count: selected,
      color: "selected",
    },
    {
      name: "Rejected",
      count: rejected,
      color: "rejected",
    },
  ];

  const recentApplications = [...applications]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="dashboard">
      {/* Dashboard heading */}

      <div className="dashboard-header">
        <div className="page-heading">
          <h1>Dashboard</h1>
          <p>
            Track and manage your job application progress.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setActivePage("Add Application")}
        >
          <Plus size={18} />
          Add Application
        </button>
      </div>

      {/* Statistics cards */}

      <div className="stats-grid">
        <StatCard
          title="Total Applications"
          value={total}
          icon={Briefcase}
          color="blue"
        />

        <StatCard
          title="Applied"
          value={applied}
          icon={Send}
          color="gray"
        />

        <StatCard
          title="Interviews"
          value={interviews}
          icon={CalendarDays}
          color="orange"
        />

        <StatCard
          title="Selected"
          value={selected}
          icon={CheckCircle}
          color="green"
        />

        <StatCard
          title="Rejected"
          value={rejected}
          icon={XCircle}
          color="red"
        />
      </div>

      {/* Application status overview */}

      <section className="dashboard-section">
        <div className="section-heading">
          <h3>Application Status Overview</h3>
          <p>Breakdown of your job applications</p>
        </div>

        <div className="status-overview">
          {statusData.map((status) => {
            const percentage =
              total === 0
                ? 0
                : Math.round(
                    (status.count / total) * 100
                  );

            return (
              <div
                className="status-row"
                key={status.name}
              >
                <div className="status-label">
                  <span>{status.name}</span>
                  <span>
                    {status.count} ({percentage}%)
                  </span>
                </div>

                <div className="progress-track">
                  <div
                    className={`progress-fill ${status.color}`}
                    style={{
                      width: `${percentage}%`,
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent applications */}

      <section className="dashboard-section">
        <div className="section-top">
          <div className="section-heading">
            <h3>Recent Applications</h3>
            <p>Your latest job applications</p>
          </div>

          <button
            className="text-btn"
            onClick={() => setActivePage("Applications")}
          >
            View All
          </button>
        </div>

        <div className="table-wrapper">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Job Role</th>
                <th>Location</th>
                <th>Applied Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentApplications.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-message">
                    No applications yet.
                  </td>
                </tr>
              ) : (
                recentApplications.map((app) => (
                  <tr key={app.id}>
                    <td className="company-name">
                      {app.company}
                    </td>
                    <td>{app.role}</td>
                    <td>{app.location}</td>
                    <td>
                      {app.date
                        ? app.date.split("-").reverse().join("/")
                        : "Not specified"}
                    </td>
                    <td>
                      <span
                        className={`status-badge ${app.status.toLowerCase()}`}
                      >
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
