
import CVHeader from "./CVHeader";
import CVEducation from "./CVEducation";
import CVExperience from "./CVExperience";
import CVSkills from "./CVSkills";

import "../styles/CVPreview.css";

function CVPreview({ cvData }) {
  return (
    <section className="cv-preview">
      <h2 className="preview-title">CV Preview</h2>

      <CVHeader personalData={cvData.personal} />

      <CVEducation educationData={cvData.education} />

      <CVExperience experienceData={cvData.experience} />

      <CVSkills skillsData={cvData.skills} />
    </section>
  );
}

export default CVPreview;
