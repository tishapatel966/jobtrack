
import { useState } from "react";

import {
  Plus,
  Eye,
  Pencil,
  Trash2,
  Briefcase,
  Search,
  RotateCcw,
  SearchX,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  MapPin,
  CalendarDays,
} from "lucide-react";

import ApplicationDetails from "../components/ApplicationDetails";

function Applications({
  applications,
  onEdit,
  onDelete,
  onUpdateStatus,
  onAdd,
}) {

  const [viewApplication, setViewApplication] =
    useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All");

  const [jobTypeFilter, setJobTypeFilter] =
    useState("All");

  const [sortBy, setSortBy] = useState("newest");

  // Mobile filter visibility

  const [showFilters, setShowFilters] =
    useState(false);

  // Search and filter applications

  const filteredApplications = applications.filter(
    (app) => {

      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        app.company.toLowerCase().includes(search) ||
        app.role.toLowerCase().includes(search) ||
        app.location.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        app.status === statusFilter;

      const matchesJobType =
        jobTypeFilter === "All" ||
        app.jobType === jobTypeFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesJobType
      );
    }
  );

  // Sorting

  const sortedApplications = [
    ...filteredApplications,
  ].sort((a, b) => {

    if (sortBy === "newest") {
      return b.date.localeCompare(a.date);
    }

    if (sortBy === "oldest") {
      return a.date.localeCompare(b.date);
    }

    if (sortBy === "az") {
      return a.company.localeCompare(b.company);
    }

    if (sortBy === "za") {
      return b.company.localeCompare(a.company);
    }

    return 0;
  });

  // Count active filters

  const activeFilterCount =
    Number(statusFilter !== "All") +
    Number(jobTypeFilter !== "All") +
    Number(sortBy !== "newest");

  // Clear filters

  const handleClearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setJobTypeFilter("All");
    setSortBy("newest");
  };

  // Delete application

  const handleDelete = (app) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the application for ${app.company}?`
    );

    if (confirmed) {
      onDelete(app.id);
    }
  };

  // Format application date

  const formatDate = (date) => {
    return date
      ? date.split("-").reverse().join("/")
      : "Not specified";
  };

  // Reusable status dropdown

  const renderStatus = (app) => (
    <select
      className={`status-select ${app.status.toLowerCase()}`}
      value={app.status}
      aria-label={`Status for ${app.company}`}
      onChange={(e) =>
        onUpdateStatus(app.id, e.target.value)
      }
    >
      <option value="Applied">Applied</option>
      <option value="Interview">Interview</option>
      <option value="Selected">Selected</option>
      <option value="Rejected">Rejected</option>
    </select>
  );

  // Reusable action buttons

  const renderActions = (app) => (
    <div className="action-buttons">

      <button
        className="action-btn view-btn"
        title="View application"
        aria-label={`View ${app.company}`}
        onClick={() => setViewApplication(app)}
      >
        <Eye size={17} />
      </button>

      <button
        className="action-btn edit-btn"
        title="Edit application"
        aria-label={`Edit ${app.company}`}
        onClick={() => onEdit(app)}
      >
        <Pencil size={17} />
      </button>

      <button
        className="action-btn delete-btn"
        title="Delete application"
        aria-label={`Delete ${app.company}`}
        onClick={() => handleDelete(app)}
      >
        <Trash2 size={17} />
      </button>

    </div>
  );

  return (
    <div className="applications-page">

      {/* Page heading */}

      <div className="dashboard-header">

        <div className="page-heading">
          <h1>All Applications</h1>
          <p>
            Manage your job and internship applications.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={onAdd}
        >
          <Plus size={18} />
          Add Application
        </button>

      </div>

      <section className="dashboard-section">

        <div className="section-top">

          <div className="section-heading">
            <h3>Application List</h3>
            <p>
              View and manage your application records.
            </p>
          </div>

          <span className="application-count">
            Showing {sortedApplications.length} of{" "}
            {applications.length} applications
          </span>

        </div>

        {/* Search and filters */}

        <div className="filter-container">

          {/* Search is always visible */}

          <div className="filter-group search-group">

            <label htmlFor="application-search">
              Search Applications
            </label>

            <div className="search-input-wrapper">

              <Search size={18} />

              <input
                id="application-search"
                type="text"
                placeholder="Company, role or location..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
              />

            </div>

          </div>

          {/* Mobile filter toggle */}

          <button
            type="button"
            className="secondary-btn filter-toggle"
            aria-expanded={showFilters}
            aria-controls="application-filters"
            onClick={() =>
              setShowFilters((prev) => !prev)
            }
          >

            <SlidersHorizontal size={17} />

            <span>
              Filters
              {activeFilterCount > 0
                ? ` (${activeFilterCount})`
                : ""}
            </span>

            {showFilters
              ? <ChevronUp size={17} />
              : <ChevronDown size={17} />}

          </button>

          <div
            id="application-filters"
            className={`filter-extra ${
              showFilters ? "filters-open" : ""
            }`}
          >

            {/* Status filter */}

            <div className="filter-group">

              <label htmlFor="status-filter">
                Status
              </label>

              <select
                id="status-filter"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
              >
                <option value="All">
                  All Statuses
                </option>

                <option value="Applied">
                  Applied
                </option>

                <option value="Interview">
                  Interview
                </option>

                <option value="Selected">
                  Selected
                </option>

                <option value="Rejected">
                  Rejected
                </option>
              </select>

            </div>

            {/* Job type filter */}

            <div className="filter-group">

              <label htmlFor="job-type-filter">
                Job Type
              </label>

              <select
                id="job-type-filter"
                value={jobTypeFilter}
                onChange={(e) =>
                  setJobTypeFilter(e.target.value)
                }
              >
                <option value="All">All Types</option>
                <option value="Internship">
                  Internship
                </option>
                <option value="Full-time">
                  Full-time
                </option>
                <option value="Part-time">
                  Part-time
                </option>
                <option value="Contract">
                  Contract
                </option>
                <option value="Freelance">
                  Freelance
                </option>
              </select>

            </div>

            {/* Sorting */}

            <div className="filter-group">

              <label htmlFor="sort-filter">
                Sort By
              </label>

              <select
                id="sort-filter"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
              >
                <option value="newest">
                  Newest First
                </option>

                <option value="oldest">
                  Oldest First
                </option>

                <option value="az">
                  Company A-Z
                </option>

                <option value="za">
                  Company Z-A
                </option>
              </select>

            </div>

            <button
              className="secondary-btn clear-filter-btn"
              onClick={handleClearFilters}
            >
              <RotateCcw size={16} />
              Clear Filters
            </button>

          </div>

        </div>

        {/* Empty state */}

        {applications.length === 0 ? (

          <div className="empty-state">

            <Briefcase size={40} />

            <h3>No applications found</h3>

            <p>Add your first job application.</p>

            <button
              className="primary-btn"
              onClick={onAdd}
            >
              <Plus size={17} />
              Add Application
            </button>

          </div>

        ) : sortedApplications.length === 0 ? (

          <div className="empty-state">

            <SearchX size={40} />

            <h3>No matching applications</h3>

            <p>
              Try a different search or change your filters.
            </p>

            <button
              className="secondary-btn"
              onClick={handleClearFilters}
            >
              <RotateCcw size={16} />
              Clear Filters
            </button>

          </div>

        ) : (

          <>

            {/* Desktop applications table */}

            <div className="table-wrapper desktop-app-table">

              <table className="applications-table management-table">

                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Role</th>
                    <th>Location</th>
                    <th>Job Type</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {sortedApplications.map((app) => (

                    <tr key={app.id}>

                      <td className="company-name">
                        {app.company}
                      </td>

                      <td>{app.role}</td>

                      <td>{app.location}</td>

                      <td>
                        {app.jobType || "Not specified"}
                      </td>

                      <td>{formatDate(app.date)}</td>

                      <td>{renderStatus(app)}</td>

                      <td>{renderActions(app)}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            {/* Mobile application cards */}

            <div className="mobile-app-list">

              {sortedApplications.map((app) => (

                <article
                  className="mobile-app-card"
                  key={app.id}
                >

                  <div className="mobile-card-heading">

                    <div>
                      <h3>{app.company}</h3>
                      <p>{app.role}</p>
                    </div>

                    <div className="mobile-company-icon">
                      <Briefcase size={20} />
                    </div>

                  </div>

                  <div className="mobile-card-details">

                    <div>
                      <MapPin size={15} />
                      <span>{app.location}</span>
                    </div>

                    <div>
                      <Briefcase size={15} />
                      <span>
                        {app.jobType || "Not specified"}
                      </span>
                    </div>

                    <div>
                      <CalendarDays size={15} />
                      <span>
                        Applied: {formatDate(app.date)}
                      </span>
                    </div>

                  </div>

                  <div className="mobile-card-status">

                    <span>Status</span>

                    {renderStatus(app)}

                  </div>

                  <div className="mobile-card-actions">

                    {renderActions(app)}

                  </div>

                </article>

              ))}

            </div>

          </>

        )}

      </section>

      {viewApplication && (
        <ApplicationDetails
          application={viewApplication}
          onClose={() => setViewApplication(null)}
        />
      )}

    </div>
  );
}

export default Applications;
