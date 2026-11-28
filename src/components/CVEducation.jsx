
function CVEducation({ educationData }) {
  const visibleEducation = educationData.filter(
    (entry) =>
      entry.school ||
      entry.degree ||
      entry.field ||
      entry.startDate ||
      entry.endDate
  );

  if (visibleEducation.length === 0) return null;

  return (
    <section className="cv-section">
      <h2>Education</h2>

      {visibleEducation.map((entry) => (
        <div className="cv-education-entry" key={entry.id}>
          {entry.school && <h3>{entry.school}</h3>}

          {(entry.degree || entry.field) && (
            <p>
              {[entry.degree, entry.field].filter(Boolean).join(" · ")}
            </p>
          )}

          {(entry.startDate || entry.endDate) && (
            <p className="cv-dates">
              {[entry.startDate, entry.endDate]
                .filter(Boolean)
                .join(" – ")}
            </p>
          )}
        </div>
      ))}
    </section>
  );
}

export default CVEducation;
