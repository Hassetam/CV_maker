
function ExperienceEntry({
  experience,
  onExperienceChange,
  onRemoveExperience
}) {
  return (
    <div className="experience-entry">
      <h4>Experience Entry</h4>

      <div className="form-group">
        <label htmlFor={`company-${experience.id}`}>
          Company
        </label>
        <input
          id={`company-${experience.id}`}
          type="text"
          name="company"
          value={experience.company}
          onChange={(e) => onExperienceChange(experience.id, e)}
          placeholder="Company name"
        />
      </div>

      <div className="form-group">
        <label htmlFor={`role-${experience.id}`}>
          Job Title
        </label>
        <input
          id={`role-${experience.id}`}
          type="text"
          name="role"
          value={experience.role}
          onChange={(e) => onExperienceChange(experience.id, e)}
          placeholder="Job title or position"
        />
      </div>

      <div className="form-group">
        <label htmlFor={`startDate-${experience.id}`}>
          Start Date
        </label>
        <input
          id={`startDate-${experience.id}`}
          type="date"
          name="startDate"
          value={experience.startDate}
          onChange={(e) => onExperienceChange(experience.id, e)}
        />
      </div>

      <div className="form-group">
        <label htmlFor={`endDate-${experience.id}`}>
          End Date
        </label>
        <input
          id={`endDate-${experience.id}`}
          type="date"
          name="endDate"
          value={experience.endDate}
          onChange={(e) => onExperienceChange(experience.id, e)}
        />
      </div>

      <div className="form-group">
        <label htmlFor={`description-${experience.id}`}>
          Description
        </label>
        <textarea
          id={`description-${experience.id}`}
          name="description"
          value={experience.description}
          onChange={(e) => onExperienceChange(experience.id, e)}
          placeholder="Describe your responsibilities and achievements"
          rows="4"
        />
      </div>

      <button
        type="button"
        onClick={() => onRemoveExperience(experience.id)}
      >
        Remove Experience
      </button>
    </div>
  );
}

export default ExperienceEntry;
