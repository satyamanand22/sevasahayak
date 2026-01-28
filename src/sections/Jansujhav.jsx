import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Jansujhav = () => {
    const [showForm, setShowForm] = useState(false);
    const [ideas, setIdeas] = useState([
        {
            id: 1,
            title: 'Smart Bus Stop Alerts',
            city: 'Delhi',
            category: 'Transport',
            upvotes: 124,
            status: 'Under Review',
            statusColor: 'yellow'
        },
        {
            id: 2,
            title: 'Solar Powered Street Lights',
            city: 'Mumbai',
            category: 'Governance',
            upvotes: 89,
            status: 'Submitted',
            statusColor: 'blue'
        },
        {
            id: 3,
            title: 'AI Based Waste Sorting',
            city: 'Bangalore',
            category: 'Environment',
            upvotes: 210,
            status: 'Forwarded',
            statusColor: 'green'
        },
        {
            id: 4,
            title: 'Community Digital Libraries',
            city: 'Pune',
            category: 'Education',
            upvotes: 56,
            status: 'Under Review',
            statusColor: 'yellow'
        }
    ]);

    const [newIdea, setNewIdea] = useState({
        title: '',
        category: 'Governance',
        city: '',
        description: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleUpvote = (id) => {
        setIdeas(ideas.map(idea =>
            idea.id === id ? { ...idea, upvotes: idea.upvotes + 1 } : idea
        ));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // logic for submission
        const ideaToAdd = {
            id: ideas.length + 1,
            ...newIdea,
            upvotes: 0,
            status: 'Submitted',
            statusColor: 'blue'
        };
        setIdeas([ideaToAdd, ...ideas]);
        setIsSubmitted(true);
        setTimeout(() => {
            setShowForm(false);
            setIsSubmitted(false);
            setNewIdea({ title: '', category: 'Governance', city: '', description: '' });
        }, 2000);
    };

    return (
        <section className="jansujhav-section">
            <div className="container">
                <div className="jansujhav-header">
                    <h1 className="jansujhav-title">💡 Jansujhav</h1>
                    <h2 className="jansujhav-tagline">Share Your Idea. Shape Public Policy.</h2>
                    <p className="jansujhav-description">
                        Have an idea to improve public services or your city?
                        Submit it here and we’ll help forward it to the right government authority.
                    </p>

                    <button className="btn btn-primary submit-idea-btn" onClick={() => setShowForm(true)}>
                        ➕ Submit New Idea
                    </button>
                </div>

                <div className="trending-section">
                    <h3 className="section-subtitle">🔥 Trending Ideas</h3>
                    <div className="ideas-grid">
                        {ideas.map(idea => (
                            <div key={idea.id} className="idea-card glass-panel">
                                <div className="idea-header">
                                    <h4 className="idea-title">{idea.title}</h4>
                                    <span className={`status-badge ${idea.statusColor}`}>
                                        {idea.status}
                                    </span>
                                </div>
                                <div className="idea-meta">
                                    <span>📍 {idea.city}</span> | <span>🚦 {idea.category}</span>
                                </div>
                                <div className="idea-footer">
                                    <div className="upvotes">
                                        👍 {idea.upvotes} Upvotes
                                    </div>
                                    <button className="btn-icon" onClick={() => handleUpvote(idea.id)}>
                                        Vote
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {showForm && (
                    <div className="modal-overlay">
                        <div className="modal-content glass-panel fade-in">
                            {!isSubmitted ? (
                                <>
                                    <h3 className="modal-title">Submit Your Innovative Idea</h3>
                                    <form onSubmit={handleSubmit} className="idea-form">
                                        <div className="form-group">
                                            <label>Idea Title</label>
                                            <input
                                                type="text"
                                                required
                                                value={newIdea.title}
                                                onChange={(e) => setNewIdea({ ...newIdea, title: e.target.value })}
                                                placeholder="e.g. Smart Traffic Lights"
                                            />
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Category</label>
                                                <select
                                                    value={newIdea.category}
                                                    onChange={(e) => setNewIdea({ ...newIdea, category: e.target.value })}
                                                >
                                                    <option>Health</option>
                                                    <option>Education</option>
                                                    <option>Environment</option>
                                                    <option>Governance</option>
                                                    <option>Transport</option>
                                                </select>
                                            </div>
                                            <div className="form-group">
                                                <label>City / State</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={newIdea.city}
                                                    onChange={(e) => setNewIdea({ ...newIdea, city: e.target.value })}
                                                    placeholder="e.g. Mumbai"
                                                />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label>Describe Your Idea</label>
                                            <textarea
                                                rows="4"
                                                required
                                                value={newIdea.description}
                                                onChange={(e) => setNewIdea({ ...newIdea, description: e.target.value })}
                                                placeholder="Explain how this will improve the community..."
                                            ></textarea>
                                        </div>
                                        <div className="modal-actions">
                                            <button type="button" className="btn btn-glass" onClick={() => setShowForm(false)}>Cancel</button>
                                            <button type="submit" className="btn btn-primary">Submit Idea</button>
                                        </div>
                                    </form>
                                </>
                            ) : (
                                <div className="submission-success">
                                    <div className="success-icon">✅</div>
                                    <h3>Idea Submitted Successfully!</h3>
                                    <p>Your idea has been sent for initial review. We'll update you soon.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                <div className="jansujhav-footer">
                    <Link to="/" className="btn btn-glass">Back to Home</Link>
                </div>
            </div>
        </section>
    );
};

export default Jansujhav;
