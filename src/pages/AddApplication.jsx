
import { useState } from "react";
import {
  Save,
  RotateCcw,
  ArrowLeft,
} from "lucide-react";

function getInitialForm(application) {
  const today = new Date();

  const localDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return {
    company: "",
    role: "",
    location: "",
    jobType: "Internship",
    date: localDate,
    status: "Applied",
    interviewDate: "",
    followUpDate: "",
    followUpCompleted: false,
    jobLink: "",
    notes: "",
    ...application,
  };
}

function AddApplication({
  onAddApplication,
  onUpdateApplication,
  editingApplication,
  onCancel,
}) {
  const isEditing = Boolean(editingApplication);

  const [formData, setFormData] = useState(
    () => getInitialForm(editingApplication)
  );

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,

      ...(name === "followUpDate"
        ? { followUpCompleted: false }
        : {}),

      ...(name === "interviewDate" && value
      ? { status: "Interview" }
      : {}),
    }));

      setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.company.trim() ||
      !formData.role.trim() ||
      !formData.location.trim() ||
      !formData.date
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (
      formData.interviewDate &&
      formData.interviewDate < formData.date
    ) {
      setError(
        "Interview date cannot be before the applied date."
      );
      return;
    }

    if (
      formData.followUpDate &&
      formData.followUpDate < formData.date
    ) {
      setError(
        "Follow-up date cannot be before the applied date."
      );
      return;
    }

    if (
      formData.jobLink.trim() &&
      !/^https?:\/\//i.test(formData.jobLink.trim())
    ) {
      setError(
        "Job link must start with http:// or https://."
      );
      return;
    }

    const applicationData = {
      ...formData,
      id: isEditing
        ? editingApplication.id
        : crypto.randomUUID(),
      company: formData.company.trim(),
      role: formData.role.trim(),
      location: formData.location.trim(),
      jobLink: formData.jobLink.trim(),
    };

    if (isEditing) {
      onUpdateApplication(applicationData);
    } else {
      onAddApplication(applicationData);
    }
  };

  const handleReset = () => {
    setFormData(
      getInitialForm(editingApplication)
    );
    setError("");
  };

  return (
    <div className="add-application">

      {isEditing && (
        <button
          className="back-btn"
          onClick={onCancel}
        >
          <ArrowLeft size={17} />
          Back to Applications
        </button>
      )}

      <div className="page-heading">

        <h1>
          {isEditing
            ? "Edit Application"
            : "Add Application"}
        </h1>

        <p>
          {isEditing
            ? "Update your existing application information."
            : "Add a new job or internship application."}
        </p>

      </div>

      <div className="application-form-card">

        <div className="form-heading">

          <h3>Application Details</h3>

          <p className="required-note">
            Fields marked with <span>*</span> are required.
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}

          <div className="form-grid">

            <div className="form-group">
              <label htmlFor="company">
                Company Name <span>*</span>
              </label>

              <input
                type="text"
                id="company"
                name="company"
                placeholder="Enter company name"
                value={formData.company}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">
                Job Role <span>*</span>
              </label>

              <input
                type="text"
                id="role"
                name="role"
                placeholder="e.g. MERN Stack Intern"
                value={formData.role}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">
                Location <span>*</span>
              </label>

              <input
                type="text"
                id="location"
                name="location"
                placeholder="e.g. Surat"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="jobType">
                Job Type
              </label>

              <select
                id="jobType"
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
              >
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

            <div className="form-group">
              <label htmlFor="date">
                Applied Date <span>*</span>
              </label>

              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="status">
                Application Status
              </label>

              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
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

            <div className="form-group">
              <label htmlFor="interviewDate">
                Interview Date
              </label>

              <input
                type="date"
                id="interviewDate"
                name="interviewDate"
                value={formData.interviewDate}
                min={formData.date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="followUpDate">
                Follow-up Date
              </label>

              <input
                type="date"
                id="followUpDate"
                name="followUpDate"
                value={formData.followUpDate}
                min={formData.date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="jobLink">
                Job Posting Link
              </label>

              <input
                type="url"
                id="jobLink"
                name="jobLink"
                placeholder="https://example.com/jobs"
                value={formData.jobLink}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="notes">
                Notes
              </label>

              <textarea
                id="notes"
                name="notes"
                rows="3"
                placeholder="Write additional information..."
                value={formData.notes}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-actions">

            {isEditing && (
              <button
                type="button"
                className="secondary-btn"
                onClick={onCancel}
              >
                Cancel
              </button>
            )}

            <button
              type="button"
              className="secondary-btn"
              onClick={handleReset}
            >
              <RotateCcw size={16} />
              Reset
            </button>

            <button
              type="submit"
              className="primary-btn"
            >
              <Save size={17} />

              {isEditing
                ? "Update Application"
                : "Save Application"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddApplication;
