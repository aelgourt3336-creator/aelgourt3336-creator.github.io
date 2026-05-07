const ExperienceCard = ({ title, period, description, technologies }) => {
    return (
        <div className="project-card">
            <h3>{title}</h3>
            <p className="timeline-date" style={{color: '#3b82f6', fontWeight: '600', marginBottom: '10px'}}>
                <i className="far fa-calendar-alt"></i> {period}
            </p>
            <p>{description}</p>
            <div className="technologies-list">
                {technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                ))}
            </div>
        </div>
    );
};

const ExperiencesList = ({ experiences }) => {
    return (
        <div className="projects-grid">
            {experiences.map(exp => (
                <ExperienceCard key={exp.id} {...exp} />
            ))}
        </div>
    );
};