import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Events = () => {
    const [selectedCity, setSelectedCity] = useState('All');
    const [joinedEvents, setJoinedEvents] = useState([]);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const cities = ['All', 'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad'];

    const events = [
        {
            id: 1,
            name: 'Blood Donation Camp',
            city: 'Mumbai',
            venue: 'Community Center, Andheri West',
            date: '2024-03-25',
            time: '10:00 AM - 4:00 PM',
            organizer: 'Red Cross NGO',
            type: 'Healthcare',
            description: 'Join us for a life-saving blood donation drive. Your contribution can save up to three lives.'
        },
        {
            id: 2,
            name: 'Eco-Clean Drive',
            city: 'Bangalore',
            venue: 'Cubbon Park Main Entrance',
            date: '2024-03-28',
            time: '7:00 AM - 11:00 AM',
            organizer: 'Green Earth Foundation',
            type: 'Environment',
            description: 'Help us clean up the city park. Materials will be provided. Let\'s make our city green and clean.'
        },
        {
            id: 3,
            name: 'Digital Literacy Workshop',
            city: 'Delhi',
            venue: 'Government School, Rohini',
            date: '2024-04-02',
            time: '2:00 PM - 5:00 PM',
            organizer: 'Ministry of Education',
            type: 'Education',
            description: 'Assisting senior citizens in learning basic smartphone skills and online safety.'
        },
        {
            id: 4,
            name: 'Food Distribution Event',
            city: 'Pune',
            venue: 'Viman Nagar Slum Area',
            date: '2024-03-30',
            time: '12:00 PM - 3:00 PM',
            organizer: 'Hope NGO',
            type: 'Social Support',
            description: 'Distributing cooked meals and dry ration kits to underprivileged families.'
        },
        {
            id: 5,
            name: 'Career Counseling Seminar',
            city: 'Mumbai',
            venue: 'Don Bosco High School',
            date: '2024-04-05',
            time: '11:00 AM - 2:00 PM',
            organizer: 'Skill India Mission',
            type: 'Education',
            description: 'A seminar for 10th and 12th grade students to explore various career paths in technology and crafts.'
        }
    ];

    const filteredEvents = selectedCity === 'All'
        ? events
        : events.filter(e => e.city === selectedCity);

    const handleJoin = (eventId) => {
        if (!joinedEvents.includes(eventId)) {
            setJoinedEvents([...joinedEvents, eventId]);
            setShowConfirmation(true);
            setTimeout(() => setShowConfirmation(false), 3000);
        }
    };

    return (
        <section className="events-section">
            <div className="container">
                <div className="events-header">
                    <h1 className="events-title">📅 Community Events</h1>
                    <p className="events-subtitle">Discover and join meaningful events happening in your city.</p>

                    <div className="city-selector-container">
                        <label htmlFor="city-select">Select City:</label>
                        <select
                            id="city-select"
                            className="city-select"
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                        >
                            {cities.map(city => <option key={city} value={city}>{city}</option>)}
                        </select>
                    </div>
                </div>

                <div className="events-grid">
                    {filteredEvents.map(event => (
                        <div key={event.id} className="event-card glass-panel">
                            <div className="event-type-badge">{event.type}</div>
                            <h3 className="event-name">{event.name}</h3>
                            <div className="event-details">
                                <p className="event-location">📍 <strong>{event.city}</strong>: {event.venue}</p>
                                <p className="event-datetime">🕒 {event.date} | {event.time}</p>
                                <p className="event-organizer">🏢 Organized by: <strong>{event.organizer}</strong></p>
                            </div>
                            <p className="event-description">{event.description}</p>

                            <button
                                className={`btn ${joinedEvents.includes(event.id) ? 'btn-glass' : 'btn-primary'} join-btn`}
                                onClick={() => handleJoin(event.id)}
                                disabled={joinedEvents.includes(event.id)}
                            >
                                {joinedEvents.includes(event.id) ? '✓ Registered' : 'Join / Register'}
                            </button>
                        </div>
                    ))}
                </div>

                {filteredEvents.length === 0 && (
                    <div className="no-events">
                        <p>No events found for {selectedCity}. Stay tuned for updates!</p>
                    </div>
                )}

                <div className="events-footer">
                    <Link to="/" className="btn btn-glass">Back to Home</Link>
                </div>
            </div>

            {showConfirmation && (
                <div className="notification-toast success">
                    Registration confirmed! Reminders will be sent via email. 🔔
                </div>
            )}
        </section>
    );
};

export default Events;
