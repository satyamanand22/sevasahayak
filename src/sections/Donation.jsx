import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Donation = () => {
    const [step, setStep] = useState(1);
    const [donationType, setDonationType] = useState(null);
    const [selectedCause, setSelectedCause] = useState(null);
    const [amount, setAmount] = useState('');

    const causes = [
        { id: 1, title: 'Education for All', icon: '📚' },
        { id: 2, title: 'Disaster Relief', icon: '🆘' },
        { id: 3, title: 'Hunger Free India', icon: '🍲' },
        { id: 4, title: 'Animal Welfare', icon: '🐾' }
    ];

    const handleNext = () => {
        setStep(step + 1);
    };

    const handleConfirm = () => {
        // Simulate payment processing
        setStep(5);
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="donation-step fade-in">
                        <h2 className="step-title">Choose Donation Type</h2>
                        <div className="donation-cards-grid">
                            <div className={`donation-card ${donationType === 'money' ? 'selected' : ''}`}
                                onClick={() => { setDonationType('money'); handleNext(); }}>
                                <div className="card-icon">💰</div>
                                <h3>Donate Money</h3>
                                <p>Support causes financially with secure payments.</p>
                            </div>
                            <div className={`donation-card ${donationType === 'goods' ? 'selected' : ''}`}
                                onClick={() => { setDonationType('goods'); handleNext(); }}>
                                <div className="card-icon">📦</div>
                                <h3>Donate Goods</h3>
                                <p>Donate clothes, books, and essentials.</p>
                            </div>
                            <div className={`donation-card ${donationType === 'time' ? 'selected' : ''}`}
                                onClick={() => { setDonationType('time'); handleNext(); }}>
                                <div className="card-icon">⏳</div>
                                <h3>Donate Time</h3>
                                <p>Volunteer your skills and time for a cause.</p>
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="donation-step fade-in">
                        <h2 className="step-title">Select a Cause</h2>
                        <div className="causes-grid">
                            {causes.map(cause => (
                                <div key={cause.id}
                                    className={`cause-card ${selectedCause === cause.title ? 'selected' : ''}`}
                                    onClick={() => setSelectedCause(cause.title)}>
                                    <div className="cause-icon">{cause.icon}</div>
                                    <h3>{cause.title}</h3>
                                </div>
                            ))}
                        </div>
                        <button className="btn btn-primary next-btn" disabled={!selectedCause} onClick={handleNext}>
                            Next Step
                        </button>
                    </div>
                );
            case 3:
                return (
                    <div className="donation-step fade-in">
                        <h2 className="step-title">Contribution Details</h2>
                        <div className="input-group">
                            <label>Amount (₹)</label>
                            <input
                                type="number"
                                className="amount-input"
                                placeholder="Enter amount"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                        </div>
                        <div className="quick-amounts">
                            {[500, 1000, 2000, 5000].map(amt => (
                                <button key={amt} className="btn btn-outline btn-sm" onClick={() => setAmount(amt)}>
                                    ₹{amt}
                                </button>
                            ))}
                        </div>
                        <button className="btn btn-primary next-btn" disabled={!amount} onClick={handleNext}>
                            Review Contribution
                        </button>
                    </div>
                );
            case 4:
                return (
                    <div className="donation-step fade-in">
                        <h2 className="step-title">Confirm Contribution</h2>
                        <div className="summary-card">
                            <div className="summary-row">
                                <span>Type:</span>
                                <strong>{donationType === 'money' ? 'Financial' : donationType}</strong>
                            </div>
                            <div className="summary-row">
                                <span>Cause:</span>
                                <strong>{selectedCause}</strong>
                            </div>
                            <div className="summary-row total">
                                <span>Total:</span>
                                <strong>₹{amount}</strong>
                            </div>
                        </div>
                        <button className="btn btn-primary next-btn" onClick={handleConfirm}>
                            Confirm & Pay
                        </button>
                    </div>
                );
            case 5:
                return (
                    <div className="donation-step success-step fade-in">
                        <div className="success-icon-large">🎉</div>
                        <h2>Thank You for Your Generosity!</h2>
                        <p>Your contribution of <strong>₹{amount}</strong> to <strong>{selectedCause}</strong> will make a real difference.</p>

                        <div className="impact-card">
                            <h3>🌟 Your Impact</h3>
                            <p>This donation will help provide study materials for <strong>5 children</strong>.</p>
                        </div>

                        <Link to="/" className="btn btn-outline">Return Home</Link>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <section className="donation-section">
            <div className="container">
                <div className="donation-container">
                    {/* Progress Indicator */}
                    {step < 5 && (
                        <div className="steps-indicator">
                            {[1, 2, 3, 4].map(num => (
                                <div key={num} className={`step-dot ${step >= num ? 'active' : ''}`}>
                                    {num}
                                </div>
                            ))}
                        </div>
                    )}

                    {renderStep()}
                </div>
            </div>
        </section>
    );
};

export default Donation;
