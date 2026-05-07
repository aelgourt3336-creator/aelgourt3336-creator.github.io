const HeaderComponent = ({ name, title, email, linkedin, github }) => {
    return (
        <div className="header-container">
            <div className="profile-section">
                <div className="profile-img-container">
                    <img src="images/profile.jpg" alt="Profile" className="profile-img" />
                </div>
                <div className="profile-info">
                    <h1 className="profile-name">{name}</h1>
                    <h2 className="profile-title">{title}</h2>
                    <div className="contact-info">
                        <a href={`mailto:${email}`} className="contact-link">
                            <i className="fas fa-envelope"></i> {email}
                        </a>
                        <a href={linkedin} target="_blank" className="contact-link">
                            <i className="fab fa-linkedin"></i> LinkedIn
                        </a>
                        <a href={github} target="_blank" className="contact-link">
                            <i className="fab fa-github"></i> GitHub
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};