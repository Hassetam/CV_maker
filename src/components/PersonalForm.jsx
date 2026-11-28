
import "../styles/PersonalForm.css";

const personalFields = [
  { label: "Full Name", name: "name", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Phone", name: "phone", type: "tel" },
  { label: "Location", name: "location", type: "text" },
  { label: "LinkedIn", name: "linkedin", type: "url" },
  { label: "GitHub", name: "github", type: "url" }
];

function PersonalForm({ personalData, onPersonalChange }) {
  return (
    <section className="personal-form">
      <h3>Personal Information</h3>

      {personalFields.map((field) => (
        <div className="form-group" key={field.name}>
          <label htmlFor={field.name}>
            {field.label}
          </label>

          <input
            id={field.name}
            name={field.name}
            type={field.type}
            value={personalData[field.name]}
            onChange={onPersonalChange}
          />
        </div>
      ))}
    </section>
  );
}

export default PersonalForm;
