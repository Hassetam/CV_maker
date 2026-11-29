
import { useState } from "react";

import FormPanel from "./components/FormPanel";
import CVPreview from "./components/CVPreview";

import { createInitialCV } from "./data/initialCV";
import exampleCV from "./data/exampleCV";

import "./App.css";

function App() {
  const [cvData, setCvData] = useState(createInitialCV);
      // createInitialCV is passed without parentheses. React uses it as a lazy initislzer,
      //  so it calls the function when intializing the rather tahn before every render.
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Update personal information
  function handlePersonalChange(e) {
    const { name, value } = e.target;

    setCvData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        [name]: value
      }
    }));
  }

  // Create a new education entry
  function createEducationEntry() {
    return {
      id: crypto.randomUUID(),
      school: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: ""
    };
  }

  // Add an education entry
  function handleAddEducation() {
    const newEntry = createEducationEntry();

    setCvData((prev) => ({
      ...prev, // copies existing personal, experiebce,.. like all other cv objects.
      education: [...prev.education, newEntry]
      // ...prev.education copies all other education entries.
    }));
  }

  // Update an education entry
  function handleEducationChange(id, e) {
    const { name, value } = e.target;

    setCvData((prev) => ({
      ...prev,
      education: prev.education.map((entry) =>
        entry.id === id
          ? { ...entry, [name]: value }
          : entry
      )
    }));
  }

  // Remove an education entry
  function handleRemoveEducation(id) {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.filter(
        (entry) => entry.id !== id
      )
    }));
  }

  // Create a new experience entry
  function createExperienceEntry() {
    return {
      id: crypto.randomUUID(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      description: ""
    };
  }

  // Add an experience entry
  function handleAddExperience() {
    const newEntry = createExperienceEntry();

    setCvData((prev) => ({
      ...prev,
      experience: [...prev.experience, newEntry]
    }));
  }

  // Update an experience entry
  function handleExperienceChange(id, e) {
    const { name, value } = e.target;

    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.map((entry) =>
        entry.id === id
          ? { ...entry, [name]: value }
          : entry
      )
    }));
  }

  // Remove an experience entry
  function handleRemoveExperience(id) {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.filter(
        (entry) => entry.id !== id
      )
    }));
  }

  // Add a skill

function handleAddSkill(skill) {
  const newSkill = skill.trim();

  if (!newSkill) return;

  setCvData((prev) => {
    if (prev.skills.includes(newSkill)) return prev;

    return {
      ...prev,
      skills: [...prev.skills, newSkill]
    };
  });
}


  // Remove a skill using its array index
  function handleRemoveSkill(index) {
    setCvData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  }

  // Reset the CV
  function handleClearAll() {
    setCvData(createInitialCV());
    setIsPreviewMode(false);
  }

  // Load sample CV information
  function handleLoadExample() {
    setCvData({
      ...exampleCV,
      personal: { ...exampleCV.personal },
      education: exampleCV.education.map((entry) => ({ ...entry })),
      experience: exampleCV.experience.map((entry) => ({ ...entry })),
      skills: [...exampleCV.skills]
    });

    setIsPreviewMode(false);
  }

  // Switch between editing and previewing
  function handleTogglePreview() {
    setIsPreviewMode((prev) => !prev);
  }

  function handleDownloadPDF() {
    window.print();
    // this is a built-in js browser method that tells the browser to open its print dialog
  }

  return (
    <main className="app">
      <div className="app-actions">
        <button type="button" onClick={handleLoadExample}>
          Load Example
        </button>

        <button type="button" onClick={handleClearAll}>
          Clear All
        </button>

        <button type="button" onClick={handleTogglePreview}>
          {isPreviewMode ? "Edit CV" : "Preview CV"}
        </button>

        <button type="button" onClick={handleDownloadPDF}>
          Download PDF
        </button>
      </div>

      <div
        className={`app-container ${isPreviewMode ? "preview-mode" : ""}`}
      >
        {!isPreviewMode && (
          <FormPanel
            personalData={cvData.personal}
            onPersonalChange={handlePersonalChange}
            educationData={cvData.education}
            onAddEducation={handleAddEducation}
            onEducationChange={handleEducationChange}
            onRemoveEducation={handleRemoveEducation}
            experienceData={cvData.experience}
            onAddExperience={handleAddExperience}
            onExperienceChange={handleExperienceChange}
            onRemoveExperience={handleRemoveExperience}
            skillsData={cvData.skills}
            onAddSkill={handleAddSkill}
            onRemoveSkill={handleRemoveSkill}
          />
        )}

        <CVPreview cvData={cvData} />
      </div>

      
    </main>
  );
}

export default App;
