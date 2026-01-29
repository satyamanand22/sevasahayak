import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const FixNow = () => {
    const [step, setStep] = useState('LANDING'); // LANDING, FORM, MATCHING, CONFIRMATION, COMPLETION
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [formData, setFormData] = useState({
        problemType: '',
        location: '',
        preferredTime: 'Now',
        urgency: 'Medium',
        photo: null
    });
    const [photoPreview, setPhotoPreview] = useState(null);
    const [technician, setTechnician] = useState(null);
    const [rating, setRating] = useState(0);

    const categories = [
        { id: 'electrician', name: 'Electrician', icon: '⚡', problems: ['Power cut', 'Short circuit', 'Wiring'] },
        { id: 'plumber', name: 'Plumber', icon: '🚰', problems: ['Leakage', 'Tap Repair', 'Drainage'] },
        { id: 'roadside', name: 'Roadside Assistance', icon: '🚗', problems: ['Flat Tire', 'Battery Jumpstart', 'Towing'] },
        { id: 'physician', name: 'Physician', icon: '🩺', problems: ['General Checkup', 'First Aid', 'Prescription'] }
    ];

    const technicians = {
        electrician: { name: 'Rajesh Kumar', rating: 4.8, price: '₹300 - ₹800', eta: '22 mins' },
        plumber: { name: 'Suresh Patil', rating: 4.6, price: '₹200 - ₹600', eta: '15 mins' },
        roadside: { name: 'Amit Singh', rating: 4.9, price: '₹500 - ₹1500', eta: '18 mins' },
        physician: { name: 'Dr. Neha Sharma', rating: 4.9, price: '₹400 - ₹1000', eta: '10 mins' }
    };

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
        setStep('FORM');
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({
                ...formData,
                photo: file
            });
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        setTechnician(technicians[selectedCategory.id]);
        setStep('MATCHING');
    };

    const handleConfirmBooking = () => {
        setStep('CONFIRMATION');
    };

    const handleCompleteService = () => {
        setStep('COMPLETION');
    };

    const renderLanding = () => (
        <div className="fixnow-landing fade-in">
            <div className="section-header text-center">
                <h1 className="fixnow-main-title">FixNow (startup module)</h1>
                <h2 className="fixnow-subheader">On-Demand Essential Services Platform</h2>
            </div>

            <div className="feature-entry glass-panel mt-xl">
                <h3>🛠️ Essential Services Near You</h3>
                <p>Book trusted professionals for home, road, and health services with transparent pricing.</p>
            </div>

            <div className="services-grid mt-xl">
                {categories.map((cat) => (
                    <div key={cat.id} className="service-category-card glass-panel" onClick={() => handleCategorySelect(cat)}>
                        <div className="category-icon">{cat.icon}</div>
                        <h4>{cat.name}</h4>
                        <p className="tap-text">Tap to book</p>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderForm = () => (
        <div className="fixnow-form-container fade-in">
            <button className="btn btn-glass mb-lg" onClick={() => setStep('LANDING')}>← Back</button>
            <h2 className="form-title">{selectedCategory.icon} Book {selectedCategory.name}</h2>
            <form className="fixnow-form glass-panel" onSubmit={handleFormSubmit}>
                <div className="form-group">
                    <label>Problem Type</label>
                    <select
                        className="form-select"
                        value={formData.problemType}
                        onChange={(e) => setFormData({ ...formData, problemType: e.target.value })}
                        required
                    >
                        <option value="">Select problem type</option>
                        {selectedCategory.problems.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </div>
                <div className="form-group">
                    <label>Location</label>
                    <input
                        type="text"
                        placeholder="Enter your address"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Preferred Time</label>
                    <select
                        className="form-select"
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    >
                        <option value="Now">Now</option>
                        <option value="Schedule">Schedule for later</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Urgency Level</label>
                    <div className="urgency-selector">
                        {['Low', 'Medium', 'High'].map(level => (
                            <button
                                key={level}
                                type="button"
                                className={`urgency-btn ${formData.urgency === level ? 'active' : ''}`}
                                onClick={() => setFormData({ ...formData, urgency: level })}
                            >
                                {level}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="form-group">
                    <label>Upload Photo (Optional)</label>
                    <div className="photo-upload-container">
                        <input
                            type="file"
                            id="fixnow-photo"
                            onChange={handlePhotoUpload}
                            accept="image/*"
                            className="photo-input"
                            style={{ display: 'none' }}
                        />
                        <label htmlFor="fixnow-photo" className="photo-upload-label" style={{ cursor: 'pointer' }}>
                            {photoPreview ? (
                                <div className="photo-preview">
                                    <img src={photoPreview} alt="Preview" style={{ maxWidth: '100%', borderRadius: '8px' }} />
                                    <span className="change-photo-text" style={{ display: 'block', marginTop: '5px', fontSize: '0.8rem', opacity: 0.8 }}>Click to change</span>
                                </div>
                            ) : (
                                <div className="upload-placeholder" style={{ border: '2px dashed var(--glass-border)', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
                                    <span style={{ fontSize: '1.5rem', display: 'block' }}>📸</span>
                                    <span>Click to upload photo</span>
                                </div>
                            )}
                        </label>
                    </div>
                </div>
                <button type="submit" className="btn btn-primary w-full mt-lg">Find {selectedCategory.name}</button>
            </form>
        </div>
    );

    const renderMatching = () => (
        <div className="fixnow-matching-container fade-in">
            <h2 className="text-center mb-xl">Finding the best {selectedCategory.name} for you...</h2>
            <div className="matching-card glass-panel">
                <div className="ai-suggestion-badge">AI Optimized</div>
                <div className="technician-info">
                    <div className="tech-avatar">{technician.name.charAt(0)}</div>
                    <div className="tech-details">
                        <h3>{technician.name}</h3>
                        <p className="rating">⭐ {technician.rating} (Demo Rating)</p>
                    </div>
                </div>
                <div className="matching-stats mt-lg">
                    <div className="stat-item">
                        <span className="stat-label">Estimated Price:</span>
                        <span className="stat-value">{technician.price}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Expected Arrival:</span>
                        <span className="stat-value text-accent">{technician.eta}</span>
                    </div>
                </div>
                <div className="ai-note mt-md">
                    <p className="ai-text">
                        ✨ <em>“Based on your location, the fastest {selectedCategory.name.toLowerCase()} can reach you in {technician.eta}.”</em>
                    </p>
                </div>
                <div className="matching-actions mt-xl">
                    <button className="btn btn-glass" onClick={() => setStep('FORM')}>Cancel</button>
                    <button className="btn btn-primary" onClick={handleConfirmBooking}>Confirm Booking</button>
                </div>
            </div>
        </div>
    );

    const renderConfirmation = () => (
        <div className="fixnow-confirmation-container fade-in text-center">
            <div className="success-icon-large">✅</div>
            <h2 className="mt-md">Your service request has been confirmed!</h2>

            <div className="confirmation-card glass-panel mt-xl">
                <div className="confirmation-details">
                    <p><strong>Provider:</strong> {technician.name}</p>
                    <p><strong>Contact:</strong> +91 ******{Math.floor(Math.random() * 8999 + 1000)} (Masked for privacy)</p>
                    <p className="eta-highlight"><strong>Arrival ETA:</strong> {technician.eta}</p>
                </div>

                <div className="emergency-zone mt-lg">
                    <button className="btn btn-danger sos-btn-sm pulse-animation">🚨 Emergency Help</button>
                    <p className="small-text mt-sm">Use this if you feel unsafe or there's a problem.</p>
                </div>
            </div>

            <button className="btn btn-primary mt-xl" onClick={handleCompleteService}>Mark Service as Completed (Demo)</button>
        </div>
    );

    const renderCompletion = () => (
        <div className="fixnow-complete-container fade-in text-center">
            <div className="success-icon-large">🎊</div>
            <h2>Service Completed!</h2>
            <p className="mt-md">How was your experience with {technician.name}?</p>

            <div className="feedback-section glass-panel mt-xl">
                <h3>Rate Provider</h3>
                <div className="stars-input">
                    {[1, 2, 3, 4, 5].map(s => (
                        <span key={s}
                            className={`star ${rating >= s ? 'active' : ''}`}
                            onClick={() => setRating(s)}>
                            ⭐
                        </span>
                    ))}
                </div>
                <textarea className="feedback-textarea mt-lg" placeholder="Leave your feedback here..."></textarea>
                <button className="btn btn-primary mt-lg w-full" onClick={() => setStep('LANDING')}>Submit & Finish</button>
            </div>
        </div>
    );

    return (
        <section className="fixnow-section">
            <div className="container">
                {step === 'LANDING' && renderLanding()}
                {step === 'FORM' && renderForm()}
                {step === 'MATCHING' && renderMatching()}
                {step === 'CONFIRMATION' && renderConfirmation()}
                {step === 'COMPLETION' && renderCompletion()}
            </div>
        </section>
    );
};

export default FixNow;
