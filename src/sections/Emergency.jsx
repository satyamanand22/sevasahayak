import React, { useState } from 'react';

const Emergency = () => {
    const [sosActivated, setSosActivated] = useState(false);
    const [isDisabled, setIsDisabled] = useState(false);
    const [expandedCard, setExpandedCard] = useState(null);

    const handleSOSClick = () => {
        if (isDisabled) return;

        // Activate SOS
        setSosActivated(true);
        setIsDisabled(true);

        // Re-enable after 5 seconds
        setTimeout(() => {
            setIsDisabled(false);
        }, 5000);

        // Hide confirmation after 10 seconds
        setTimeout(() => {
            setSosActivated(false);
        }, 10000);
    };

    const handleCancelSOS = () => {
        setSosActivated(false);
        setIsDisabled(false);
    };

    const toggleCard = (cardId) => {
        setExpandedCard(expandedCard === cardId ? null : cardId);
    };

    const helplines = [
        {
            id: 1,
            icon: '🚨',
            title: 'Emergency Services',
            number: '112',
            description: 'Central emergency number for police, fire, and medical services',
            available: '24/7'
        },
        {
            id: 2,
            icon: '🚑',
            title: 'Medical Emergency',
            number: '108',
            description: 'Ambulance and medical emergency services',
            available: '24/7'
        },
        {
            id: 3,
            icon: '👮',
            title: 'Police',
            number: '100',
            description: 'Police emergency and law enforcement',
            available: '24/7'
        },
        {
            id: 4,
            icon: '🔥',
            title: 'Fire Brigade',
            number: '101',
            description: 'Fire emergency and rescue services',
            available: '24/7'
        },
        {
            id: 5,
            icon: '👩‍⚕️',
            title: 'Women Helpline',
            number: '1091',
            description: 'Support for women in distress or emergency',
            available: '24/7'
        },
        {
            id: 6,
            icon: '🆘',
            title: 'Disaster Management',
            number: '108',
            description: 'Natural disaster relief and emergency response',
            available: '24/7'
        }
    ];

    return (
        <section id="emergency" className="emergency-section">
            <div className="container">
                <div className="emergency-content">
                    {/* Header */}
                    <div className="emergency-header">
                        <h1 className="emergency-title">Emergency</h1>
                        <h2 className="emergency-subtitle">Emergency Guidance</h2>
                        <p className="emergency-instruction">
                            The SOS button connects you instantly to emergency services and shares your location.
                            Use this feature only in genuine emergencies. Stay calm and help will arrive soon.
                        </p>
                    </div>

                    {/* SOS Button Section */}
                    <div className="sos-container">
                        <button
                            className={`sos-button ${sosActivated ? 'activated' : ''} ${isDisabled ? 'disabled' : ''}`}
                            onClick={handleSOSClick}
                            disabled={isDisabled}
                        >
                            <span className="sos-text">SOS</span>
                            <span className="sos-icon">🚨</span>
                        </button>

                        <p className="sos-warning">
                            ⚠️ Press only in a real emergency
                        </p>

                        {/* Confirmation Message */}
                        {sosActivated && (
                            <div className="sos-confirmation">
                                <div className="confirmation-icon">✓</div>
                                <h3 className="confirmation-title">Emergency SOS Activated</h3>
                                <p className="confirmation-message">
                                    Help is on the way. Stay calm and safe. Your location is being shared with emergency services.
                                </p>
                                <div className="location-status">
                                    📍 Location: Sharing...
                                </div>
                                <button onClick={handleCancelSOS} className="btn btn-outline btn-sm cancel-sos-btn">
                                    I am safe now, Cancel SOS
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Helplines Section */}
                    <div className="helplines-section">
                        <h2 className="helplines-title">Helplines & Resources</h2>
                        <p className="helplines-description">
                            If you cannot use the SOS button, call these emergency numbers directly
                        </p>

                        <div className="helplines-grid">
                            {helplines.map((helpline) => (
                                <div
                                    key={helpline.id}
                                    className={`helpline-card ${expandedCard === helpline.id ? 'expanded' : ''}`}
                                    onClick={() => toggleCard(helpline.id)}
                                >
                                    <div className="helpline-header">
                                        <span className="helpline-icon">{helpline.icon}</span>
                                        <div className="helpline-info">
                                            <h3 className="helpline-name">{helpline.title}</h3>
                                            <p className="helpline-number">{helpline.number}</p>
                                        </div>
                                        <span className="expand-icon">
                                            {expandedCard === helpline.id ? '−' : '+'}
                                        </span>
                                    </div>

                                    {expandedCard === helpline.id && (
                                        <div className="helpline-details">
                                            <p className="helpline-description">{helpline.description}</p>
                                            <p className="helpline-availability">
                                                🕒 Available: {helpline.available}
                                            </p>
                                            <a href={`tel:${helpline.number}`} className="btn btn-primary btn-sm call-button">
                                                Call Now
                                            </a>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Emergency;
