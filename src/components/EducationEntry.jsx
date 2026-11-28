
function EducationEntry({
  education,
  onEducationChange,
  onRemoveEducation
}) {
  return (
    <div className="education-entry">
      <h4>Education Entry</h4>

      <div className="form-group">
        <label htmlFor={`school-${education.id}`}>School</label>
        <input
          id={`school-${education.id}`}
          type="text"
          name="school"
          value={education.school}
          onChange={(e) => onEducationChange(education.id, e)}
          placeholder="School or University"
        />
      </div>

      <div className="form-group">
        <label htmlFor={`degree-${education.id}`}>Degree</label>
        <input
          id={`degree-${education.id}`}
          type="text"
          name="degree"
          value={education.degree}
          onChange={(e) => onEducationChange(education.id, e)}
          placeholder="Degree"
        />
      </div>

      <div className="form-group">
        <label htmlFor={`field-${education.id}`}>Field of Study</label>
        <input
          id={`field-${education.id}`}
          type="text"
          name="field"
          value={education.field}
          onChange={(e) => onEducationChange(education.id, e)}
          placeholder="Field of Study"
        />
      </div>

      <div className="form-group">
        <label htmlFor={`startDate-${education.id}`}>Start Date</label>
        <input
          id={`startDate-${education.id}`}
          type="date"
          name="startDate"
          value={education.startDate}
          onChange={(e) => onEducationChange(education.id, e)}
        />
      </div>

      <div className="form-group">
        <label htmlFor={`endDate-${education.id}`}>End Date</label>
        <input
          id={`endDate-${education.id}`}
          type="date"
          name="endDate"
          value={education.endDate}
          onChange={(e) => onEducationChange(education.id, e)}
        />
      </div>

      <button
        type="button"
        onClick={() => onRemoveEducation(education.id)}
      >
        Remove Education
      </button>
    </div>
  );
}

export default EducationEntry;
