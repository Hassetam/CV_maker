
import EducationEntry from "./EducationEntry";
import "../styles/EducationForm.css";

function EducationForm({
  educationData,
  onAddEducation,
  onEducationChange,
  onRemoveEducation
}) {
  return (
    <section className="education-form">
      <h3>Education</h3>

      {educationData.map((entry) => (
        <EducationEntry
          key={entry.id}
          education={entry}
          onEducationChange={onEducationChange}
          onRemoveEducation={onRemoveEducation}
        />
      ))}

      <button type="button" onClick={onAddEducation}>
        + Add Education
      </button>
    </section>
  );
}

export default EducationForm;
