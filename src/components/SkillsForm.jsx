
import { useState } from "react";
import "../styles/SkillsForm.css";

function SkillsForm({ skillsData, onAddSkill, onRemoveSkill }) {
  const [newSkill, setNewSkill] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (newSkill.trim() === "") return;

    onAddSkill(newSkill);
    setNewSkill("");
  }

  return (
    <section className="skills-form">
      <h3>Skills</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="new-skill">Add a Skill</label>
          <input
            id="new-skill"
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder="Enter a skill"
          />
        </div>

        <button type="submit">+ Add Skill</button>
      </form>

      <div className="skills-list">
        {skillsData.map((skill) => (
          <div className="skill-item" key={skill}>
            <span>{skill}</span>

            <button
              type="button"
              onClick={() => onRemoveSkill(skillsData.indexOf(skill))}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsForm;
