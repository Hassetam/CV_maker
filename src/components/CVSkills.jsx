
function CVSkills({ skillsData }) {
  if (skillsData.length === 0) return null;

  return (
    <section className="cv-section">
      <h2>Skills</h2>

      <div className="cv-skills-list">
        {skillsData.map((skill, index) => (
          <span className="cv-skill" key={index}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default CVSkills;
