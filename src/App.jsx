
import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import AddApplication from "./pages/AddApplication";
import Applications from "./pages/Applications";
import Interviews from "./pages/Interviews";

import sampleApplications from "./data/applications";

import "./App.css";

// LocalStorage key

const STORAGE_KEY = "jobtrack_applications";

// Load saved applications

function loadApplications() {
  try {
    const savedApplications =
      localStorage.getItem(STORAGE_KEY);

    if (savedApplications !== null) {
      const parsedData = JSON.parse(savedApplications);

      if (Array.isArray(parsedData)) {
        return parsedData;
      }
    }
  } catch (error) {
    console.error(
      "Error loading applications:",
      error
    );
  }

  return sampleApplications;
}

function App() {

  const [activePage, setActivePage] =
    useState("Dashboard");

  const [applications, setApplications] =
    useState(loadApplications);

  const [editingApplication, setEditingApplication] =
    useState(null);

  // Save applications to LocalStorage

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(applications)
      );
    } catch (error) {
      console.error(
        "Error saving applications:",
        error
      );
    }
  }, [applications]);

  // Scroll to top when changing pages

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  // Navigation

  const handleNavigation = (page) => {
    setEditingApplication(null);
    setActivePage(page);
  };

  // CREATE - Add new application

  const handleAddApplication = (newApplication) => {
    setApplications((prevApplications) => [
      newApplication,
      ...prevApplications,
    ]);

    setActivePage("Dashboard");
  };

  // Open edit application form

  const handleEditApplication = (application) => {
    setEditingApplication(application);
    setActivePage("Edit Application");
  };

  // UPDATE - Update existing application

  const handleUpdateApplication = (
    updatedApplication
  ) => {
    setApplications((prevApplications) =>
      prevApplications.map((app) =>
        app.id === updatedApplication.id
          ? updatedApplication
          : app
      )
    );

    setEditingApplication(null);
    setActivePage("Applications");
  };

  // DELETE - Delete application

  const handleDeleteApplication = (id) => {
    setApplications((prevApplications) =>
      prevApplications.filter(
        (app) => app.id !== id
      )
    );
  };

  // Direct status update

  const handleUpdateStatus = (id, status) => {
    setApplications((prevApplications) =>
      prevApplications.map((app) =>
        app.id === id
          ? { ...app, status }
          : app
      )
    );
  };

  // Phase 8 - Complete follow-up

  const handleCompleteFollowUp = (id) => {
  setApplications((prevApplications) =>
    prevApplications.map((app) =>
      app.id === id
        ? { ...app, followUpCompleted: true }
        : app
    )
  );
};
  return (
    <div className="app-layout">

      {/* Sidebar */}

      <Sidebar
        activePage={
          activePage === "Edit Application"
            ? "Applications"
            : activePage
        }
        setActivePage={handleNavigation}
      />

      <div className="main-content">

        {/* Navbar */}

        <Navbar activePage={activePage} />

        <main className="page-content">

          {/* Dashboard Page */}

          {activePage === "Dashboard" && (
            <Dashboard
              applications={applications}
              setActivePage={handleNavigation}
            />
          )}

          {/* Applications Page */}

          {activePage === "Applications" && (
            <Applications
              applications={applications}
              onEdit={handleEditApplication}
              onDelete={handleDeleteApplication}
              onUpdateStatus={handleUpdateStatus}
              onAdd={() =>
                handleNavigation("Add Application")
              }
            />
          )}

          {/* Add Application Page */}

          {activePage === "Add Application" && (
            <AddApplication
              key="add"
              onAddApplication={handleAddApplication}
            />
          )}

          {/* Edit Application Page */}

          {activePage === "Edit Application" &&
            editingApplication && (
              <AddApplication
                key={`edit-${editingApplication.id}`}
                editingApplication={editingApplication}
                onUpdateApplication={
                  handleUpdateApplication
                }
                onCancel={() =>
                  handleNavigation("Applications")
                }
              />
            )}

          {/* Interviews Page */}

          {activePage === "Interviews" && (
            <Interviews
              applications={applications}
              onEdit={handleEditApplication}
              onCompleteFollowUp={handleCompleteFollowUp}
            />
          )}

        </main>

      </div>

    </div>
  );
}

export default App;
