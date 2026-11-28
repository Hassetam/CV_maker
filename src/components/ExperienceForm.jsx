
import ExperienceEntry from "./ExperienceEntry";
import "../styles/ExperienceForm.css";

function ExperienceForm({
  experienceData,
  onAddExperience,
  onExperienceChange,
  onRemoveExperience
}) {
  return (
    <section className="experience-form">
      <h3>Work Experience</h3>

      {experienceData.map((entry) => (
        <ExperienceEntry
          key={entry.id}
          experience={entry}
          onExperienceChange={onExperienceChange}
          onRemoveExperience={onRemoveExperience}
        />
      ))}

      <button type="button" onClick={onAddExperience}>
        + Add Experience
      </button>
    </section>
  );
}

export default ExperienceForm;
