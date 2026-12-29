
import { useEffect, useRef } from "react";
import { X, ExternalLink } from "lucide-react";

function ApplicationDetails({
  application,
  onClose,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  const formatDate = (date) => {
    if (!date) {
      return "Not specified";
    }

    return date
      .split("-")
      .reverse()
      .join("/");
  };

  const details = [
    {
      label: "Company Name",
      value: application.company,
    },
    {
      label: "Job Role",
      value: application.role,
    },
    {
      label: "Location",
      value: application.location,
    },
    {
      label: "Job Type",
      value: application.jobType || "Not specified",
    },
    {
      label: "Applied Date",
      value: formatDate(application.date),
    },
    {
      label: "Interview Date",
      value: formatDate(application.interviewDate),
    },
    {
      label: "Follow-up Date",
      value: formatDate(application.followUpDate),
    },
  ];

  const jobLink = application.jobLink || "";

  const isValidLink =
    /^https?:\/\//i.test(jobLink);

  return (
    <dialog
      ref={dialogRef}
      className="details-dialog"
      aria-labelledby="details-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >

      <div className="modal-header">

        <div>
          <h2 id="details-title">
            Application Details
          </h2>
          <p>{application.company}</p>
        </div>

        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close application details"
        >
          <X size={22} />
        </button>

      </div>

      <div className="modal-body">

        <div className="details-grid">

          {details.map((item) => (

            <div
              className="detail-item"
              key={item.label}
            >
              <span>{item.label}</span>
              <p>{item.value}</p>
            </div>

          ))}

          <div className="detail-item">
            <span>Application Status</span>

            <div>
              <span
                className={`status-badge ${application.status.toLowerCase()}`}
              >
                {application.status}
              </span>
            </div>
          </div>

          <div className="detail-item full-width">

            <span>Job Posting Link</span>

            {isValidLink ? (

              <a
                href={jobLink}
                target="_blank"
                rel="noopener noreferrer"
                className="job-link"
              >
                View Job Posting
                <ExternalLink size={14} />
              </a>

            ) : (

              <p>{jobLink || "Not provided"}</p>

            )}

          </div>

          <div className="detail-item full-width">

            <span>Notes</span>

            <p className="detail-notes">
              {application.notes || "No notes added."}
            </p>

          </div>

        </div>

      </div>

      <div className="modal-footer">

        <button
          className="secondary-btn"
          onClick={onClose}
        >
          Close
        </button>

      </div>

    </dialog>
  );
}

export default ApplicationDetails;
