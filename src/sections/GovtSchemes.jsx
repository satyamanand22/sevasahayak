import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const GovtSchemes = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        age: '',
        gender: '',
        income: '',
        occupation: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate form
        if (!formData.age || !formData.gender || !formData.income || !formData.occupation) {
            alert('Please fill all fields');
            return;
        }

        // Navigate to results page with form data
        navigate('/scheme-results', { state: formData });
    };

    return (
        <section id="govt-schemes" className="govt-schemes-section">
            <div className="container">
                <div className="schemes-content">
                    {/* Header */}
                    <div className="schemes-header">
                        <h1 className="schemes-title">🏛️ Government Schemes</h1>
                        <p className="schemes-description">
                            Find government schemes you're eligible for based on your profile.
                            Fill in your details below to discover benefits and opportunities.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="schemes-form">
                        <div className="form-grid">
                            {/* Age Input */}
                            <div className="form-group">
                                <label htmlFor="age" className="form-label">
                                    <span className="label-icon">🎂</span>
                                    Your Age
                                </label>
                                <input
                                    type="number"
                                    id="age"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleChange}
                                    placeholder="Enter your age"
                                    min="0"
                                    max="120"
                                    className="form-input"
                                />
                            </div>

                            {/* Gender Select */}
                            <div className="form-group">
                                <label htmlFor="gender" className="form-label">
                                    <span className="label-icon">👤</span>
                                    Gender
                                </label>
                                <select
                                    id="gender"
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    className="form-select"
                                >
                                    <option value="">Select gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            {/* Annual Income Input */}
                            <div className="form-group">
                                <label htmlFor="income" className="form-label">
                                    <span className="label-icon">💰</span>
                                    Annual Income (₹)
                                </label>
                                <input
                                    type="number"
                                    id="income"
                                    name="income"
                                    value={formData.income}
                                    onChange={handleChange}
                                    placeholder="Enter annual income"
                                    min="0"
                                    className="form-input"
                                />
                            </div>

                            {/* Occupation Select */}
                            <div className="form-group">
                                <label htmlFor="occupation" className="form-label">
                                    <span className="label-icon">💼</span>
                                    Occupation
                                </label>
                                <select
                                    id="occupation"
                                    name="occupation"
                                    value={formData.occupation}
                                    onChange={handleChange}
                                    className="form-select"
                                >
                                    <option value="">Select occupation</option>
                                    <option value="student">Student</option>
                                    <option value="farmer">Farmer</option>
                                    <option value="business">Business Owner</option>
                                    <option value="employee">Salaried Employee</option>
                                    <option value="self-employed">Self Employed</option>
                                    <option value="unemployed">Unemployed</option>
                                    <option value="retired">Retired</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary btn-lg find-schemes-btn">
                                Find Schemes
                            </button>
                        </div>
                    </form>

                    {/* Info Box */}
                    <div className="info-box">
                        <p className="info-text">
                            <strong>🔒 Your Privacy Matters:</strong> Your information is only used to match you with relevant schemes and is not stored or shared.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GovtSchemes;
