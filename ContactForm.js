const ContactForm = () => {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        message: ''
    });
    
    const [errors, setErrors] = React.useState({});
    const [submitted, setSubmitted] = React.useState(false);
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };
    
    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.name.trim()) {
            newErrors.name = 'Le nom est requis';
        }
        
        if (!formData.email.trim()) {
            newErrors.email = 'L\'email est requis';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Format d\'email invalide';
        }
        
        if (!formData.message.trim()) {
            newErrors.message = 'Le message est requis';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Minimum 10 caractères';
        }
        
        return newErrors;
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        
        const newErrors = validateForm();
        
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            
            // jQuery shake effect
            $('.form-group input.error, .form-group textarea.error').effect('shake', { 
                distance: 8, 
                times: 2 
            }, 400);
            
            return;
        }
        
        console.log('Formulaire envoyé:', formData);
        setSubmitted(true);
        
        $('.success-message').slideDown(500);
        
        setTimeout(() => {
            $('.success-message').slideUp(500, () => {
                setSubmitted(false);
                setFormData({ name: '', email: '', message: '' });
            });
        }, 5000);
    };
    
    if (submitted) {
        return (
            <div className="success-message" style={{display: 'block'}}>
                <i className="fas fa-check-circle" style={{fontSize: '3rem', marginBottom: '15px'}}></i>
                <h3>Message envoyé avec succès !</h3>
                <p>Je vous répondrai dans les plus brefs délais.</p>
            </div>
        );
    }
    
    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="name">Nom complet</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? 'error' : ''}
                    placeholder="EL GOURT ACHRAF"
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
            </div>
            
            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                    placeholder="achrafachat34@gmail.com"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
            
            <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={errors.message ? 'error' : ''}
                    rows="5"
                    placeholder="Votre message..."
                ></textarea>
                {errors.message && <span className="error-message">{errors.message}</span>}
            </div>
            
            <button type="submit" className="submit-btn">
                <i className="fas fa-paper-plane"></i> Envoyer le message
            </button>
        </form>
    );
};