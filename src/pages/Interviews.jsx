
import { useState } from "react";

import {
  CalendarDays,
  CalendarCheck,
  Clock,
  AlertCircle,
  Eye,
  Pencil,
  CheckCircle,
} from "lucide-react";

import StatCard from "../components/StatCard";
import ApplicationDetails from "../components/ApplicationDetails";

// Get today's local date

function getToday() {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
}

// Format date

function formatDate(date) {
  if (!date) return "Not scheduled";

  return new Date(
    `${date}T00:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Interviews({
  applications,
  onEdit,
  onCompleteFollowUp,
}) {
  const [viewApplication, setViewApplication] =
    useState(null);

  const today = getToday();

  // Interview applications

  const interviewApplications = applications.filter(
    (app) => app.status === "Interview"
  );

  // Today's interviews

  const todaysInterviews = interviewApplications.filter(
    (app) => app.interviewDate === today
  );

  // Future interviews

  const upcomingInterviews = interviewApplications.filter(
    (app) =>
      app.interviewDate &&
      app.interviewDate > today
  );

  // All scheduled interviews

  const scheduledInterviews = interviewApplications
    .filter((app) => app.interviewDate)
    .sort((a, b) =>
      a.interviewDate.localeCompare(b.interviewDate)
    );

  // Interviews without a date

  const unscheduledInterviews =
    interviewApplications.filter(
      (app) => !app.interviewDate
    );

  // Follow-ups for active applications

  const followUps = applications
  .filter(
    (app) =>
      app.followUpDate &&
      !app.followUpCompleted &&
      app.status !== "Rejected" &&
      app.status !== "Selected"
  )
  .sort((a, b) =>
    a.followUpDate.localeCompare(b.followUpDate)
  );

  // Pending follow-ups

  const pendingFollowUps = followUps.filter(
    (app) => app.followUpDate >= today
  );

  // Overdue follow-ups

  const overdueFollowUps = followUps.filter(
    (app) => app.followUpDate < today
  );

  // Interview status

  const getInterviewStatus = (date) => {
    if (!date) {
      return {
        label: "Not scheduled",
        color: "neutral",
      };
    }

    if (date === today) {
      return {
        label: "Today",
        color: "today",
      };
    }

    if (date > today) {
      return {
        label: "Upcoming",
        color: "upcoming",
      };
    }

    return {
      label: "Past date",
      color: "neutral",
    };
  };

  // Follow-up status

  const getFollowUpStatus = (date) => {
    if (date < today) {
      return {
        label: "Overdue",
        color: "overdue",
      };
    }

    if (date === today) {
      return {
        label: "Due today",
        color: "today",
      };
    }

    return {
      label: "Pending",
      color: "pending",
    };
  };

  // Complete follow-up

  const handleComplete = (app) => {
    const confirmed = window.confirm(
      `Mark the follow-up for ${app.company} as completed?`
    );

    if (confirmed) {
      onCompleteFollowUp(app.id);
    }
  };

  return (
    <div className="interviews-page">

      {/* Page heading */}

      <div className="page-heading">
        <h1>Interviews & Follow-ups</h1>

        <p>
          Manage your interview schedule and follow-up dates.
        </p>
      </div>

      {/* Statistics */}

      <div className="stats-grid interview-stats">

        <StatCard
          title="Today's Interviews"
          value={todaysInterviews.length}
          icon={CalendarCheck}
          color="blue"
        />

        <StatCard
          title="Upcoming Interviews"
          value={upcomingInterviews.length}
          icon={CalendarDays}
          color="blue"
        />

        <StatCard
          title="Pending Follow-ups"
          value={pendingFollowUps.length}
          icon={Clock}
          color="orange"
        />

        <StatCard
          title="Overdue Follow-ups"
          value={overdueFollowUps.length}
          icon={AlertCircle}
          color="red"
        />

      </div>

      {/* Interview schedule */}

      <section className="dashboard-section">

        <div className="section-heading">
          <h3>Interview Schedule</h3>

          <p>
            View and manage your interview dates.
          </p>
        </div>

        <div className="schedule-list">

          {scheduledInterviews.length === 0 &&
          unscheduledInterviews.length === 0 ? (

            <div className="empty-state">

              <CalendarDays size={40} />

              <h3>No interviews scheduled</h3>

              <p>
                Edit an application and add an interview date
                with the Interview status.
              </p>

            </div>

          ) : (

            [
              ...scheduledInterviews,
              ...unscheduledInterviews,
            ].map((app) => {

              const status = getInterviewStatus(
                app.interviewDate
              );

              return (

                <div
                  className="schedule-item"
                  key={app.id}
                >

                  <div className="schedule-icon">
                    <CalendarDays size={23} />
                  </div>

                  <div className="schedule-info">

                    <h4>{app.company}</h4>

                    <p>{app.role}</p>

                    <span className="schedule-date">
                      {formatDate(app.interviewDate)}
                    </span>

                  </div>

                  <span
                    className={`schedule-badge ${status.color}`}
                  >
                    {status.label}
                  </span>

                  <div className="action-buttons">

                    <button
                      className="action-btn view-btn"
                      title="View application"
                      aria-label={`View ${app.company}`}
                      onClick={() =>
                        setViewApplication(app)
                      }
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      className="action-btn edit-btn"
                      title="Schedule or reschedule interview"
                      aria-label={`Edit interview for ${app.company}`}
                      onClick={() => onEdit(app)}
                    >
                      <Pencil size={17} />
                    </button>

                  </div>

                </div>

              );
            })

          )}

        </div>

      </section>

      {/* Follow-up schedule */}

      <section className="dashboard-section">

        <div className="section-heading">

          <h3>Follow-up Schedule</h3>

          <p>
            Keep track of your follow-up dates.
          </p>

        </div>

        <div className="schedule-list">

          {followUps.length === 0 ? (

            <div className="empty-state">

              <Clock size={40} />

              <h3>No pending follow-ups</h3>

              <p>
                Add a follow-up date to an active application.
              </p>

            </div>

          ) : (

            followUps.map((app) => {

              const status = getFollowUpStatus(
                app.followUpDate
              );

              return (

                <div
                  className="schedule-item"
                  key={app.id}
                >

                  <div
                    className={`schedule-icon ${
                      status.color === "overdue"
                        ? "overdue-icon"
                        : "followup-icon"
                    }`}
                  >
                    <Clock size={23} />
                  </div>

                  <div className="schedule-info">

                    <h4>{app.company}</h4>

                    <p>{app.role}</p>

                    <span className="schedule-date">
                      {formatDate(app.followUpDate)}
                    </span>

                  </div>

                  <span
                    className={`schedule-badge ${status.color}`}
                  >
                    {status.label}
                  </span>

                  <div className="action-buttons">

                    <button
                      className="action-btn view-btn"
                      title="View application"
                      aria-label={`View ${app.company}`}
                      onClick={() =>
                        setViewApplication(app)
                      }
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      className="action-btn edit-btn"
                      title="Reschedule follow-up"
                      aria-label={`Edit follow-up for ${app.company}`}
                      onClick={() => onEdit(app)}
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      className="action-btn complete-btn"
                      title="Mark as completed"
                      aria-label={`Complete follow-up for ${app.company}`}
                      onClick={() =>
                        handleComplete(app)
                      }
                    >
                      <CheckCircle size={18} />
                    </button>

                  </div>

                </div>

              );
            })

          )}

        </div>

      </section>

      {/* Application details popup */}

      {viewApplication && (
        <ApplicationDetails
          application={viewApplication}
          onClose={() => setViewApplication(null)}
        />
      )}

    </div>
  );
}

export default Interviews;
