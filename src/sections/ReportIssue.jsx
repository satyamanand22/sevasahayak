import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ReportIssue = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        issueType: '',
        location: '',
        description: '',
        photo: null
    });
    const [photoPreview, setPhotoPreview] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({
                ...formData,
                photo: file
            });
            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate form
        if (!formData.issueType || !formData.location || !formData.description) {
            alert('Please fill all required fields');
            return;
        }

        // Generate tracking number
        const trackingNumber = 'ISS' + Date.now().toString().slice(-8);

        // Navigate to success page with data
        navigate('/issue-submitted', {
            state: {
                trackingNumber,
                issueType: formData.issueType,
                location: formData.location
            }
        });
    };

    const issueTypes = [
        'Road Damage',
        'Streetlight Not Working',
        'Garbage Collection',
        'Water Supply Issue',
        'Drainage Problem',
        'Public Property Damage',
        'Illegal Construction',
        'Noise Pollution',
        'Other'
    ];

    return (
        <section id="report-issue" className="report-issue-section">
            <div className="container">
                <div className="report-content">
                    {/* Header */}
                    <div className="report-header">
                        <h1 className="report-title">📢 Report an Issue</h1>
                        <p className="report-description">
                            Help us improve your community by reporting civic issues.
                            Your report will be reviewed and forwarded to the relevant authorities.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="report-form">
                        <div className="form-sections">
                            {/* Issue Type */}
                            <div className="form-group">
                                <label htmlFor="issueType" className="form-label">
                                    <span className="label-icon">🏷️</span>
                                    Issue Type *
                                </label>
                                <select
                                    id="issueType"
                                    name="issueType"
                                    value={formData.issueType}
                                    onChange={handleChange}
                                    className="form-select"
                                    required
                                >
                                    <option value="">Select issue type</option>
                                    {issueTypes.map((type, index) => (
                                        <option key={index} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Location */}
                            <div className="form-group">
                                <label htmlFor="location" className="form-label">
                                    <span className="label-icon">📍</span>
                                    Location *
                                </label>
                                <input
                                    type="text"
                                    id="location"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="Enter address or landmark"
                                    className="form-input"
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div className="form-group">
                                <label htmlFor="description" className="form-label">
                                    <span className="label-icon">📝</span>
                                    Issue Description *
                                </label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe the issue in detail..."
                                    className="form-textarea"
                                    rows="5"
                                    required
                                />
                            </div>

                            {/* Photo Upload */}
                            <div className="form-group">
                                <label htmlFor="photo" className="form-label">
                                    <span className="label-icon">📷</span>
                                    Upload Photo (Optional)
                                </label>
                                <div className="photo-upload-container">
                                    <input
                                        type="file"
                                        id="photo"
                                        name="photo"
                                        onChange={handlePhotoUpload}
                                        accept="image/*"
                                        className="photo-input"
                                    />
                                    <label htmlFor="photo" className="photo-upload-label">
                                        {photoPreview ? (
                                            <div className="photo-preview">
                                                <img src={photoPreview} alt="Preview" />
                                                <span className="change-photo">Click to change</span>
                                            </div>
                                        ) : (
                                            <div className="upload-placeholder">
                                                <span className="upload-icon">📸</span>
                                                <span className="upload-text">Click to upload photo</span>
                                                <span className="upload-hint">JPG, PNG up to 10MB</span>
                                            </div>
                                        )}
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary btn-lg submit-issue-btn">
                                Submit Report
                            </button>
                        </div>
                    </form>

                    {/* Info Box */}
                    <div className="info-box">
                        <p className="info-text">
                            <strong>📋 Note:</strong> All reports are verified before forwarding to authorities.
                            You will receive updates on your registered contact information.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ReportIssue;
