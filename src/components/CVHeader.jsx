
function CVHeader({ personalData }) {
  return (
    <header className="cv-header">
      {personalData.name && <h1>{personalData.name}</h1>}

      <div className="cv-contact">
        {personalData.email && (
          <a href={`mailto:${personalData.email}`}>
            {personalData.email}
          </a>
        )}

        {personalData.phone && (
          <a href={`tel:${personalData.phone}`}>
            {personalData.phone}
          </a>
        )}

        {personalData.location && (
          <span>{personalData.location}</span>
        )}

        {personalData.linkedin && (
          <a
            href={personalData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        )}

        {personalData.github && (
          <a
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        )}
      </div>
    </header>
  );
}

export default CVHeader;
