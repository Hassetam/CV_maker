
import PersonalForm from "./PersonalForm";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import SkillsForm from "./SkillsForm";

import "../styles/FormPanel.css";

function FormPanel({
  personalData,
  onPersonalChange,

  educationData,
  onAddEducation,
  onEducationChange,
  onRemoveEducation,

  experienceData,
  onAddExperience,
  onExperienceChange,
  onRemoveExperience,

  skillsData,
  onAddSkill,
  onRemoveSkill
}) {
  return (
    <div className="form-panel">
      <h2>CV Builder</h2>

      <PersonalForm
        personalData={personalData}
        onPersonalChange={onPersonalChange}
      />

      <EducationForm
        educationData={educationData}
        onAddEducation={onAddEducation}
        onEducationChange={onEducationChange}
        onRemoveEducation={onRemoveEducation}
      />

      <ExperienceForm
        experienceData={experienceData}
        onAddExperience={onAddExperience}
        onExperienceChange={onExperienceChange}
        onRemoveExperience={onRemoveExperience}
      />

      <SkillsForm
        skillsData={skillsData}
        onAddSkill={onAddSkill}
        onRemoveSkill={onRemoveSkill}
      />
    </div>
  );
}

export default FormPanel;
