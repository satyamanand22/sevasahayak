import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

const IssueSubmitted = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const issueData = location.state;

    // If no data, redirect back to form
    if (!issueData) {
        navigate('/report-issue');
        return null;
    }

    const { trackingNumber, issueType, location: issueLocation } = issueData;

    // Generate expected resolution time (3-7 days from now)
    const currentDate = new Date();
    const minDays = 3;
    const maxDays = 7;
    const expectedDate = new Date(currentDate.getTime() + (minDays * 24 * 60 * 60 * 1000));
    const maxDate = new Date(currentDate.getTime() + (maxDays * 24 * 60 * 60 * 1000));

    const formatDate = (date) => {
        return date.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    // Timeline stages
    const timeline = [
        { status: 'Submitted', description: 'Your report has been received', completed: true },
        { status: 'Under Review', description: 'Being verified by our team', completed: false },
        { status: 'Forwarded', description: 'Sent to relevant authority', completed: false },
        { status: 'In Progress', description: 'Work has started', completed: false },
        { status: 'Resolved', description: 'Issue has been resolved', completed: false }
    ];

    return (
        <section id="issue-submitted" className="issue-submitted-section">
            <div className="container">
                <div className="submitted-content">
                    {/* Success Header */}
                    <div className="success-header">
                        <div className="success-icon">✓</div>
                        <h1 className="success-title">Report Submitted Successfully!</h1>
                        <p className="success-message">
                            Thank you for reporting this issue. Your contribution helps make our community better!
                        </p>
                    </div>

                    {/* Tracking Info */}
                    <div className="tracking-card">
                        <div className="tracking-header">
                            <h2 className="tracking-title">Your Report Details</h2>
                        </div>

                        <div className="tracking-info">
                            <div className="info-row">
                                <span className="info-label">📌 Tracking Number:</span>
                                <span className="info-value tracking-number">{trackingNumber}</span>
                            </div>
                            <div className="info-row">
                                <span className="info-label">🏷️ Issue Type:</span>
                                <span className="info-value">{issueType}</span>
                            </div>
                            <div className="info-row">
                                <span className="info-label">📍 Location:</span>
                                <span className="info-value">{issueLocation}</span>
                            </div>
                            <div className="info-row">
                                <span className="info-label">⏱️ Expected Resolution:</span>
                                <span className="info-value">{formatDate(expectedDate)} - {formatDate(maxDate)}</span>
                            </div>
                        </div>

                        <div className="tracking-note">
                            <p>
                                💡 <strong>Pro Tip:</strong> Save your tracking number <code>{trackingNumber}</code> to check status updates later!
                            </p>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="timeline-card">
                        <h2 className="timeline-title">Resolution Timeline</h2>
                        <p className="timeline-description">
                            Track the progress of your report through these stages
                        </p>

                        <div className="timeline">
                            {timeline.map((stage, index) => (
                                <div key={index} className={`timeline-item ${stage.completed ? 'completed' : ''}`}>
                                    <div className="timeline-marker">
                                        {stage.completed ? '✓' : index + 1}
                                    </div>
                                    <div className="timeline-content">
                                        <h3 className="timeline-status">{stage.status}</h3>
                                        <p className="timeline-desc">{stage.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Interesting Features */}
                    <div className="features-section">
                        <h2 className="features-title">What Happens Next?</h2>
                        <div className="feature-cards">
                            <div className="feature-info-card">
                                <div className="feature-info-icon">🔔</div>
                                <h3>Real-time Notifications</h3>
                                <p>Get SMS/Email updates when your issue status changes</p>
                            </div>
                            <div className="feature-info-card">
                                <div className="feature-info-icon">📊</div>
                                <h3>Public Dashboard</h3>
                                <p>See community issues and resolution statistics</p>
                            </div>
                            <div className="feature-info-card">
                                <div className="feature-info-icon">⭐</div>
                                <h3>Impact Score</h3>
                                <p>Earn points for reporting and tracking community improvements</p>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="submitted-actions">
                        <Link to="/report-issue" className="btn btn-outline btn-lg">
                            Report Another Issue
                        </Link>
                        <Link to="/" className="btn btn-primary btn-lg">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IssueSubmitted;
