import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const UnityServe = () => {
    const [activeTab, setActiveTab] = useState('register');
    const [notification, setNotification] = useState(null);

    // Mock Data
    const ngos = [
        { id: 1, name: "Saksham Foundation", focus: "Education", location: "New Delhi", members: 120 },
        { id: 2, name: "Green Earth Alliance", focus: "Environment", location: "Mumbai", members: 85 },
        { id: 3, name: "Animal Care Trust", focus: "Animal Welfare", location: "Bangalore", members: 200 },
        { id: 4, name: "Food for All", focus: "Hunger Relief", location: "Hyderabad", members: 150 },
    ];

    const tasks = [
        { id: 1, title: "Teaching Kids", ngo: "Saksham Foundation", date: "2024-03-15", spots: 5 },
        { id: 2, title: "Tree Plantation Drive", ngo: "Green Earth Alliance", date: "2024-03-20", spots: 20 },
        { id: 3, title: "Stray Dog Vaccination", ngo: "Animal Care Trust", date: "2024-03-18", spots: 8 },
        { id: 4, title: "Food Distribution", ngo: "Food for All", date: "Every Sunday", spots: 15 },
    ];

    const resources = [
        { id: 1, category: "Clothes", desc: "Donate gently used clothes for shelter homes." },
        { id: 2, category: "Books", desc: "Textbooks and storybooks for underprivileged kids." },
        { id: 3, category: "Medical Supplies", desc: "First aid kits and non-prescription meds." },
        { id: 4, category: "Food Grains", desc: "Rice, dal, and flour for community kitchens." },
    ];

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    const handleRegister = (e) => {
        e.preventDefault();
        showNotification("Registration Successful! Welcome to the community. 🎉");
    };

    const handleConnect = (ngoName) => {
        showNotification(`Request sent to join ${ngoName}! 🤝`);
    };

    const handleTaskSignup = (taskTitle) => {
        showNotification(`Signed up for ${taskTitle}! 📅`);
    };

    const handleDonate = (category) => {
        showNotification(`Thank you for interest in donating ${category}! We will contact you. ❤️`);
    };

    return (
        <section className="unity-serve-section">
            <div className="container">
                <div className="unity-header">
                    <h1 className="unity-title">🤝 Unity Serve</h1>
                    <p className="unity-subtitle">Connect, Serve, and Make a Difference</p>
                </div>

                {/* Navigation Tabs */}
                <div className="unity-tabs">
                    <button
                        className={`unity-tab ${activeTab === 'register' ? 'active' : ''}`}
                        onClick={() => setActiveTab('register')}
                    >
                        1. Registration
                    </button>
                    <button
                        className={`unity-tab ${activeTab === 'ngos' ? 'active' : ''}`}
                        onClick={() => setActiveTab('ngos')}
                    >
                        2. NGOs
                    </button>
                    <button
                        className={`unity-tab ${activeTab === 'tasks' ? 'active' : ''}`}
                        onClick={() => setActiveTab('tasks')}
                    >
                        3. Tasks
                    </button>
                    <button
                        className={`unity-tab ${activeTab === 'resources' ? 'active' : ''}`}
                        onClick={() => setActiveTab('resources')}
                    >
                        4. Resources
                    </button>
                    <button
                        className={`unity-tab ${activeTab === 'feedback' ? 'active' : ''}`}
                        onClick={() => setActiveTab('feedback')}
                    >
                        5. Feedback
                    </button>
                </div>

                {/* Content Area */}
                <div className="unity-content">
                    {/* 1. User Registration */}
                    {activeTab === 'register' && (
                        <div className="unity-panel registration-panel">
                            <h2>👤 Join as a Volunteer</h2>
                            <p>Start your journey of social impact today.</p>
                            <form className="unity-form" onSubmit={handleRegister}>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Full Name</label>
                                        <input type="text" placeholder="John Doe" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input type="email" placeholder="john@example.com" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Interests</label>
                                        <select>
                                            <option>Education</option>
                                            <option>Environment</option>
                                            <option>Health</option>
                                            <option>Animal Welfare</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Availability (Hours/Week)</label>
                                        <input type="number" min="1" placeholder="5" />
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary">Create Profile</button>
                            </form>
                        </div>
                    )}

                    {/* 2. NGO Discovery */}
                    {activeTab === 'ngos' && (
                        <div className="unity-panel">
                            <h2>🏢 Discover NGOs</h2>
                            <div className="ngo-grid">
                                {ngos.map(ngo => (
                                    <div key={ngo.id} className="unity-card">
                                        <h3>{ngo.name}</h3>
                                        <span className="badge">{ngo.focus}</span>
                                        <p>📍 {ngo.location}</p>
                                        <p>👥 {ngo.members} volunteers</p>
                                        <button
                                            className="btn btn-outline btn-sm"
                                            onClick={() => handleConnect(ngo.name)}
                                        >
                                            Connect
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* 3. Volunteer Tasks */}
                    {activeTab === 'tasks' && (
                        <div className="unity-panel">
                            <h2>📋 Volunteer Tasks</h2>
                            <div className="tasks-list">
                                {tasks.map(task => (
                                    <div key={task.id} className="task-row">
                                        <div className="task-info">
                                            <h3>{task.title}</h3>
                                            <p className="task-meta">By {task.ngo} • 📅 {task.date}</p>
                                        </div>
                                        <div className="task-action">
                                            <span className="spots-left">{task.spots} spots left</span>
                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => handleTaskSignup(task.title)}
                                            >
                                                Accept Task
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* 4. Community Resources */}
                    {activeTab === 'resources' && (
                        <div className="unity-panel">
                            <h2>🎁 Resource Support</h2>
                            <p>Help NGOs by contributing essential items.</p>
                            <div className="resource-grid">
                                {resources.map(res => (
                                    <div key={res.id} className="unity-card resource-card">
                                        <div className="res-icon">📦</div>
                                        <h3>{res.category}</h3>
                                        <p>{res.desc}</p>
                                        <button
                                            className="btn btn-outline btn-sm"
                                            onClick={() => handleDonate(res.category)}
                                        >
                                            I can Donate
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* 5. Feedback */}
                    {activeTab === 'feedback' && (
                        <div className="unity-panel feedback-panel">
                            <h2>📢 Transparency & Feedback</h2>
                            <div className="feedback-stats">
                                <div className="stat-box">
                                    <h3>4.8/5</h3>
                                    <p>Community Rating</p>
                                </div>
                                <div className="stat-box">
                                    <h3>1,200+</h3>
                                    <p>Issues Resolved</p>
                                </div>
                                <div className="stat-box">
                                    <h3>500+</h3>
                                    <p>Active Volunteers</p>
                                </div>
                            </div>
                            <div className="feedback-form-container">
                                <h3>Share Your Experience</h3>
                                <textarea placeholder="How was your experience with SewaSahayak?" rows="4"></textarea>
                                <button className="btn btn-primary" onClick={() => showNotification("Feedback submitted! Thank you. 🙏")}>
                                    Submit Feedback
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Back Home */}
                <div className="unity-footer">
                    <Link to="/" className="btn btn-outline">Back to Home</Link>
                </div>

                {/* Notification Toast */}
                {notification && (
                    <div className="notification-toast">
                        {notification}
                    </div>
                )}
            </div>
        </section>
    );
};

export default UnityServe;
