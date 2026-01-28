import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container">
                <div className="hero-content">
                    {/* Welcome Section */}
                    <div className="welcome-section">
                        <h1 className="hero-title">
                            Welcome to SewaSahayak
                        </h1>
                        <p className="hero-description">
                            SewaSahayak is a unified digital platform designed to connect citizens, NGOs, and public services to solve real-world community problems quickly and transparently.
                        </p>
                        <p className="hero-description">
                            Whether you need help, want to report an issue, or support others—everything is available in one place.
                        </p>
                    </div>

                    {/* Our Goal Section */}
                    <div className="goal-section">
                        <h2 className="goal-title">Our Goal</h2>
                        <p className="goal-text">
                            To make public services more accessible, transparent, and people-driven through technology
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="features-grid">
                        <Link to="/donation" className="feature-card feature-card-clickable">
                            <div className="feature-icon">💖</div>
                            <h3 className="feature-title">Donate</h3>
                            <p className="feature-description">
                                Contribute money, goods, or time to support meaningful causes and create impact.
                            </p>
                        </Link>

                        <Link to="/events" className="feature-card feature-card-clickable">
                            <div className="feature-icon">📅</div>
                            <h3 className="feature-title">Events</h3>
                            <p className="feature-description">
                                Browse and join upcoming community events, camps, and workshops near you.
                            </p>
                        </Link>

                        <Link to="/jansujhav" className="feature-card feature-card-clickable">
                            <div className="feature-icon">💡</div>
                            <h3 className="feature-title">Jansujhav</h3>
                            <p className="feature-description">
                                Share your innovative ideas to improve public services and shape your city's future.
                            </p>
                        </Link>

                        <Link to="/sewaride" className="feature-card feature-card-clickable">
                            <div className="feature-icon">🚗</div>
                            <h3 className="feature-title">SewaRide</h3>
                            <p className="feature-description">
                                A sustainable carpooling community to reduce costs, pollution, and urban traffic.
                            </p>
                        </Link>

                        <Link to="/report-issue" className="feature-card feature-card-clickable">
                            <div className="feature-icon">📢</div>
                            <h3 className="feature-title">Report an Issue</h3>
                            <p className="feature-description">
                                Easily report civic or community issues and track their resolution in real time.
                            </p>
                        </Link>

                        <Link to="/govt-schemes" className="feature-card feature-card-clickable">
                            <div className="feature-icon">🏛️</div>
                            <h3 className="feature-title">Govt. Schemes</h3>
                            <p className="feature-description">
                                Discover government schemes you are eligible for based on your profile.
                            </p>
                        </Link>

                        <Link to="/emergency" className="feature-card feature-card-clickable">
                            <div className="feature-icon">🚨</div>
                            <h3 className="feature-title">Emergency</h3>
                            <p className="feature-description">
                                Access one-tap emergency support and critical helpline assistance when it matters most.
                            </p>
                        </Link>

                        <Link to="/unity-serve" className="feature-card feature-card-clickable">
                            <div className="feature-icon">🤝</div>
                            <h3 className="feature-title">Unity Serve</h3>
                            <p className="feature-description">
                                Connect with NGOs, volunteers, and community services to give or receive support.
                            </p>
                        </Link>

                        <Link to="/fixnow" className="feature-card feature-card-clickable">
                            <div className="feature-icon">🛠️</div>
                            <h3 className="feature-title">FixNow</h3>
                            <p className="feature-description">
                                On-demand essential services for home, road, and health with transparent pricing.
                            </p>
                        </Link>
                    </div>


                </div>
            </div>
        </section>
    );
};

export default Hero;
