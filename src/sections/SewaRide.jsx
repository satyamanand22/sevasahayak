import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const SewaRide = () => {
    const [mode, setMode] = useState('HOME'); // HOME, OFFER, FIND, STATUS, COMPLETE
    const [rideStatus, setRideStatus] = useState('WAITING'); // WAITING, ACCEPTED, STARTED
    const [selectedRide, setSelectedRide] = useState(null);
    const [rating, setRating] = useState(0);

    // Mock Ride Listings
    const availableRides = [
        { id: 1, driver: 'Aman S.', route: 'Andheri -> BKC', time: '09:00 AM', seats: 2, purpose: 'Office', price: 150 },
        { id: 2, driver: 'Priya R.', route: 'Dadar -> Powai', time: '10:30 AM', seats: 3, purpose: 'Office', price: 200 },
        { id: 3, driver: 'Rahul K.', route: 'Borivali -> Malad', time: '08:45 AM', seats: 1, purpose: 'Emergency Support', price: 0 },
        { id: 4, driver: 'Sneha M.', route: 'Thane -> Vashi', time: '09:15 AM', seats: 2, purpose: 'Office', price: 180 }
    ];

    const benefits = [
        { icon: '🌱', text: 'Environmental sustainability (less pollution)' },
        { icon: '💸', text: 'Cost reduction for citizens' },
        { icon: '🤝', text: 'Community trust & inclusion' },
        { icon: '🏙️', text: 'Urban mobility improvement' }
    ];

    const handleRideRequest = (ride) => {
        setSelectedRide(ride);
        setMode('STATUS');
        setRideStatus('WAITING');

        // Simulate acceptance after 3 seconds
        setTimeout(() => {
            setRideStatus('ACCEPTED');
        }, 3000);
    };

    const startRide = () => {
        setRideStatus('STARTED');
        // Simulate completion after 5 seconds
        setTimeout(() => {
            setMode('COMPLETE');
        }, 5000);
    };

    const renderHeader = () => (
        <div className="sewaride-header">
            <h1 className="sewaride-title">SewaRide – Together We Go</h1>
            <div className="sewaride-subheader">
                <p className="description">SEWARIDE (a carpool) isn’t just transport — it’s:</p>
                <div className="benefits-grid">
                    {benefits.map((b, i) => (
                        <div key={i} className="benefit-item">
                            <span className="benefit-icon">{b.icon}</span>
                            <span className="benefit-text">{b.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderHome = () => (
        <div className="sewaride-home fade-in">
            {renderHeader()}
            <div className="action-cards">
                <div className="action-card offer-card" onClick={() => setMode('OFFER')}>
                    <div className="card-icon">🟦</div>
                    <h3>Offer a Ride</h3>
                    <p>Help others and save costs by sharing your empty seats.</p>
                </div>
                <div className="action-card find-card" onClick={() => setMode('FIND')}>
                    <div className="card-icon">🟩</div>
                    <h3>Find a Ride</h3>
                    <p>Find sustainable and affordable travel options near you.</p>
                </div>
            </div>
        </div>
    );

    const renderOfferForm = () => (
        <div className="sewaride-form-container fade-in">
            <h2 className="form-title">🚗 Offer a Ride</h2>
            <form className="sewaride-form" onSubmit={(e) => { e.preventDefault(); alert('Ride Posted Successfully!'); setMode('HOME'); }}>
                <div className="form-grid">
                    <div className="form-group">
                        <label>Starting Location</label>
                        <input type="text" placeholder="Enter pickup point" required />
                    </div>
                    <div className="form-group">
                        <label>Destination</label>
                        <input type="text" placeholder="Enter destination" required />
                    </div>
                    <div className="form-group">
                        <label>Date & Time</label>
                        <input type="datetime-local" required />
                    </div>
                    <div className="form-group">
                        <label>Available Seats</label>
                        <input type="number" min="1" max="6" defaultValue="1" required />
                    </div>
                    <div className="form-group full-width">
                        <label>Purpose of Ride</label>
                        <select className="form-select" required>
                            <option value="Office">Office</option>
                            <option value="Emergency Support">Emergency Support (Non-critical)</option>
                            <option value="Social">Social</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>
                    <div className="form-group full-width">
                        <label>Price per Seat (₹)</label>
                        <input type="number" min="0" placeholder="e.g. 150 (Set 0 for free support)" required />
                    </div>
                    <div className="form-group full-width">
                        <label>Additional Notes (optional)</label>
                        <textarea placeholder="Any specific requirements..."></textarea>
                    </div>
                </div>
                <div className="form-actions">
                    <button type="button" className="btn btn-glass" onClick={() => setMode('HOME')}>Cancel</button>
                    <button type="submit" className="btn btn-primary">👉 Post Ride</button>
                </div>
            </form>
        </div>
    );

    const renderFindRide = () => (
        <div className="sewaride-find-container fade-in">
            <h2 className="form-title">🔍 Find a Ride</h2>
            <div className="find-filters glass-panel">
                <input type="text" placeholder="Destination" />
                <input type="date" />
                <select className="form-select">
                    <option>All Purposes</option>
                    <option>Office</option>
                    <option>Emergency Support</option>
                </select>
            </div>
            <div className="ride-listings">
                {availableRides.map(ride => (
                    <div key={ride.id} className="ride-card glass-panel">
                        <div className="ride-info">
                            <h4>{ride.driver}</h4>
                            <p className="route">📍 {ride.route}</p>
                            <p className="time">🕒 {ride.time}</p>
                            <div className="ride-badges">
                                <span className="purpose-badge">{ride.purpose}</span>
                                <span className="price-badge">₹{ride.price}</span>
                            </div>
                        </div>
                        <div className="ride-cta">
                            <span className="seats">{ride.seats} seats left</span>
                            <button className="btn btn-primary btn-sm" onClick={() => handleRideRequest(ride)}>Request Ride</button>
                        </div>
                    </div>
                ))}
            </div>
            <button className="btn btn-glass mt-lg" onClick={() => setMode('HOME')}>Back</button>
        </div>
    );

    const renderStatus = () => (
        <div className="sewaride-status-container fade-in">
            <h2 className="status-title">Ride Status</h2>
            <div className="status-card glass-panel">
                {rideStatus === 'WAITING' && (
                    <div className="status-waiting">
                        <div className="loading-spinner"></div>
                        <h3>⏳ Ride request sent...</h3>
                        <p>Waiting for <strong>{selectedRide?.driver}</strong> to confirm.</p>
                        <button className="btn btn-outline mt-lg" onClick={() => setMode('FIND')}>Cancel Request</button>
                    </div>
                )}

                {rideStatus === 'ACCEPTED' && (
                    <div className="status-accepted fade-in">
                        <div className="success-icon">✅</div>
                        <h3>Ride confirmed!</h3>
                        <div className="ride-confirmation-details">
                            <p><strong>Pickup Time:</strong> {selectedRide?.time}</p>
                            <p className="safety-note">🛡️ Safety Note: Always wear your seatbelt and share your live location with family.</p>
                        </div>
                        <button className="btn btn-danger sos-btn-sm pulse-animation">
                            🚨 Emergency SOS
                        </button>
                        <button className="btn btn-primary w-full mt-lg" onClick={startRide}>Start Ride (Demo Mode)</button>
                    </div>
                )}

                {rideStatus === 'STARTED' && (
                    <div className="status-started fade-in">
                        <div className="ride-progress-bar">
                            <div className="progress-fill"></div>
                        </div>
                        <h3>🚕 Ride in progress...</h3>
                        <p>Route: <strong>{selectedRide?.route}</strong></p>

                        <div className="sos-panel glass-panel mt-lg">
                            <button className="btn btn-danger sos-btn-lg pulse-animation">🚨 Emergency SOS</button>
                            <p className="sos-help-text">Use SOS only in case of emergency.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    const renderComplete = () => (
        <div className="sewaride-complete-container fade-in text-center">
            <div className="success-icon-large">🎉</div>
            <h2 className="complete-title">Ride completed successfully!</h2>
            <p className="mt-md">Thank you for choosing a sustainable travel option with SewaRide.</p>

            <div className="rating-section glass-panel mt-xl">
                <h3>Rate your experience</h3>
                <div className="stars">
                    {[1, 2, 3, 4, 5].map(s => (
                        <span key={s}
                            className={`star ${rating >= s ? 'active' : ''}`}
                            onClick={() => setRating(s)}>
                            ⭐
                        </span>
                    ))}
                </div>
                <textarea className="mt-md" placeholder="Leave short feedback (optional)"></textarea>
                <button className="btn btn-primary mt-lg" onClick={() => setMode('HOME')}>Submit & Close</button>
            </div>
        </div>
    );

    return (
        <section className="sewaride-section">
            <div className="container">
                {mode === 'HOME' && renderHome()}
                {mode === 'OFFER' && renderOfferForm()}
                {mode === 'FIND' && renderFindRide()}
                {mode === 'STATUS' && renderStatus()}
                {mode === 'COMPLETE' && renderComplete()}
            </div>
        </section>
    );
};

export default SewaRide;
