
function CVExperience({ experienceData }) {
  const visibleExperience = experienceData.filter(
    (entry) =>
      entry.company ||
      entry.role ||
      entry.startDate ||
      entry.endDate ||
      entry.description
  );

  if (visibleExperience.length === 0) return null;

  return (
    <section className="cv-section">
      <h2>Work Experience</h2>

      {visibleExperience.map((entry) => (
        <div className="cv-experience-entry" key={entry.id}>
          {entry.role && <h3>{entry.role}</h3>}

          {entry.company && <p>{entry.company}</p>}

          {(entry.startDate || entry.endDate) && (
            <p className="cv-dates">
              {[entry.startDate, entry.endDate]
                .filter(Boolean)
                .join(" – ")}
            </p>
          )}

          {entry.description && <p>{entry.description}</p>}
        </div>
      ))}
    </section>
  );
}

export default CVExperience;
