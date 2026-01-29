import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Donation = () => {
    const { t } = useLanguage();
    const [step, setStep] = useState(1);
    const [donationType, setDonationType] = useState(null);
    const [selectedCause, setSelectedCause] = useState(null);

    // Money State
    const [amount, setAmount] = useState('');

    // Goods State
    const [goodsCategory, setGoodsCategory] = useState('');
    const [goodsQuantity, setGoodsQuantity] = useState('');
    const [goodsDescription, setGoodsDescription] = useState('');
    const [pickupOption, setPickupOption] = useState('drop-off');

    // Time State
    const [selectedSkills, setSelectedSkills] = useState([]);
    const [availability, setAvailability] = useState('');
    const [volunteerMessage, setVolunteerMessage] = useState('');

    const causes = [
        { id: 1, title: t('Education for All', 'सभी के लिए शिक्षा'), icon: '📚' },
        { id: 2, title: t('Disaster Relief', 'आपदा राहत'), icon: '🆘' },
        { id: 3, title: t('Hunger Free India', 'भुखमरी मुक्त भारत'), icon: '🍲' },
        { id: 4, title: t('Animal Welfare', 'पशु कल्याण'), icon: '🐾' }
    ];

    const goodsCategories = [
        { id: 'clothes', title: t('Clothes', 'कपड़े'), icon: '👕' },
        { id: 'food', title: t('Non-perishable Food', 'गैर-नाशवान भोजन'), icon: '🥫' },
        { id: 'books', title: t('Books & Stationery', 'किताबें और स्टेशनरी'), icon: '📖' },
        { id: 'toys', title: t('Toys', 'खिलौने'), icon: '🧸' },
        { id: 'medical', title: t('Medical Supplies', 'चिकित्सा आपूर्ति'), icon: '💊' },
        { id: 'other', title: t('Other Essentials', 'अन्य आवश्यक वस्तुएं'), icon: '📦' }
    ];

    const skills = [
        { id: 'teaching', title: t('Teaching', 'शिक्षण'), icon: '👨‍🏫' },
        { id: 'medical', title: t('Medical Help', 'चिकित्सा सहायता'), icon: '🏥' },
        { id: 'tech', title: t('Tech Support', 'तकनीकी सहायता'), icon: '💻' },
        { id: 'event', title: t('Event Management', 'कार्यक्रम प्रबंधन'), icon: '📋' },
        { id: 'logistics', title: t('Logistics', 'रसद'), icon: '🚚' },
        { id: 'counseling', title: t('Counseling', 'परामर्श'), icon: '🤝' }
    ];

    const handleNext = () => {
        setStep(step + 1);
    };

    const handleConfirm = () => {
        setStep(5);
    };

    const toggleSkill = (skill) => {
        if (selectedSkills.includes(skill)) {
            setSelectedSkills(selectedSkills.filter(s => s !== skill));
        } else {
            setSelectedSkills([...selectedSkills, skill]);
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="donation-step fade-in">
                        <h2 className="step-title">{t("Choose How You'd Like to Help", "चुनें कि आप कैसे मदद करना चाहेंगे")}</h2>
                        <div className="donation-cards-grid">
                            <div className={`donation-card ${donationType === 'money' ? 'selected' : ''}`}
                                onClick={() => { setDonationType('money'); handleNext(); }}>
                                <div className="card-icon">💰</div>
                                <h3>{t('Donate Money', 'पैसे दान करें')}</h3>
                                <p>{t('Support causes financially with secure payments.', 'सुरक्षित भुगतान के साथ आर्थिक रूप से मदद करें।')}</p>
                            </div>
                            <div className={`donation-card ${donationType === 'goods' ? 'selected' : ''}`}
                                onClick={() => { setDonationType('goods'); handleNext(); }}>
                                <div className="card-icon">📦</div>
                                <h3>{t('Donate Goods', 'सामान दान करें')}</h3>
                                <p>{t('Donate clothes, books, and essentials.', 'कपड़े, किताबें और आवश्यक वस्तुएं दान करें।')}</p>
                            </div>
                            <div className={`donation-card ${donationType === 'time' ? 'selected' : ''}`}
                                onClick={() => { setDonationType('time'); handleNext(); }}>
                                <div className="card-icon">⏳</div>
                                <h3>{t('Donate Time', 'समय दान करें')}</h3>
                                <p>{t('Volunteer your skills and time for a cause.', 'किसी उद्देश्य के लिए अपने कौशल और समय का योगदान दें।')}</p>
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="donation-step fade-in">
                        <h2 className="step-title">{t('Select a Cause', 'एक उद्देश्य चुनें')}</h2>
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
                            {t('Next Step', 'अगला कदम')}
                        </button>
                    </div>
                );
            case 3:
                if (donationType === 'money') {
                    return (
                        <div className="donation-step fade-in">
                            <h2 className="step-title">{t('Contribution Details', 'योगदान का विवरण')}</h2>
                            <div className="input-group">
                                <label>{t('Amount (₹)', 'राशि (₹)')}</label>
                                <input
                                    type="number"
                                    className="amount-input"
                                    placeholder={t("Enter amount", "राशि दर्ज करें")}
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
                                {t('Review Contribution', 'योगदान की समीक्षा करें')}
                            </button>
                        </div>
                    );
                } else if (donationType === 'goods') {
                    return (
                        <div className="donation-step fade-in">
                            <h2 className="step-title">{t('What are you donating?', 'आप क्या दान कर रहे हैं?')}</h2>
                            <div className="goods-categories-grid">
                                {goodsCategories.map(cat => (
                                    <div key={cat.id}
                                        className={`mini-card ${goodsCategory === cat.title ? 'selected' : ''}`}
                                        onClick={() => setGoodsCategory(cat.title)}>
                                        <div className="mini-card-icon">{cat.icon}</div>
                                        <span>{cat.title}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="input-group">
                                <label>{t('Quantity / Details', 'मात्रा / विवरण')}</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder={t("e.g., 5 pairs of shoes, 10 story books", "जैसे, 5 जोड़ी जूते, 10 कहानी की किताबें")}
                                    value={goodsQuantity}
                                    onChange={(e) => setGoodsQuantity(e.target.value)}
                                />
                            </div>
                            <button className="btn btn-primary next-btn" disabled={!goodsCategory || !goodsQuantity} onClick={handleNext}>
                                {t('Next: Pickup Details', 'अगला: पिकअप विवरण')}
                            </button>
                        </div>
                    );
                } else { // time
                    return (
                        <div className="donation-step fade-in">
                            <h2 className="step-title">{t('How can you help?', 'आप कैसे मदद कर सकते हैं?')}</h2>
                            <p className="step-subtitle">{t('Select your skills (can select multiple)', 'अपने कौशल चुनें (एक से अधिक चुन सकते हैं)')}</p>
                            <div className="skills-grid">
                                {skills.map(skill => (
                                    <div key={skill.id}
                                        className={`mini-card ${selectedSkills.includes(skill.title) ? 'selected' : ''}`}
                                        onClick={() => toggleSkill(skill.title)}>
                                        <div className="mini-card-icon">{skill.icon}</div>
                                        <span>{skill.title}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="input-group">
                                <label>{t('Availability', 'उपलब्धता')}</label>
                                <select
                                    className="form-select"
                                    value={availability}
                                    onChange={(e) => setAvailability(e.target.value)}
                                >
                                    <option value="">{t('Select availability', 'उपलब्धता चुनें')}</option>
                                    <option value="weekends">{t('Weekends Only', 'केवल सप्ताहांत')}</option>
                                    <option value="weekdays">{t('Weekdays Only', 'केवल कार्यदिवस')}</option>
                                    <option value="evenings">{t('Evenings', 'शाम')}</option>
                                    <option value="flexible">{t('Flexible', 'लचीला')}</option>
                                </select>
                            </div>
                            <button className="btn btn-primary next-btn" disabled={selectedSkills.length === 0 || !availability} onClick={handleNext}>
                                {t('Next: Volunteer Details', 'अगला: स्वयंसेवक विवरण')}
                            </button>
                        </div>
                    );
                }
            case 4:
                if (donationType === 'money') {
                    return (
                        <div className="donation-step fade-in">
                            <h2 className="step-title">{t('Confirm Contribution', 'योगदान की पुष्टि करें')}</h2>
                            <div className="summary-card">
                                <div className="summary-row">
                                    <span>{t('Type:', 'प्रकार:')}</span>
                                    <strong>{t('Financial', 'वित्तीय')}</strong>
                                </div>
                                <div className="summary-row">
                                    <span>{t('Cause:', 'उद्देश्य:')}</span>
                                    <strong>{selectedCause}</strong>
                                </div>
                                <div className="summary-row total">
                                    <span>{t('Total:', 'कुल:')}</span>
                                    <strong>₹{amount}</strong>
                                </div>
                            </div>
                            <button className="btn btn-primary next-btn" onClick={handleConfirm}>
                                {t('Confirm & Pay', 'पुष्टि करें और भुगतान करें')}
                            </button>
                        </div>
                    );
                } else if (donationType === 'goods') {
                    return (
                        <div className="donation-step fade-in">
                            <h2 className="step-title">{t('Pickup/Drop-off', 'पिकअप/ड्रॉप-ऑफ')}</h2>
                            <div className="options-toggle">
                                <button
                                    className={`toggle-btn ${pickupOption === 'drop-off' ? 'active' : ''}`}
                                    onClick={() => setPickupOption('drop-off')}
                                >
                                    {t('I will Drop-off', 'मैं छोड़ दूँगा')}
                                </button>
                                <button
                                    className={`toggle-btn ${pickupOption === 'pickup' ? 'active' : ''}`}
                                    onClick={() => setPickupOption('pickup')}
                                >
                                    {t('Request Pickup', 'पिकअप का अनुरोध करें')}
                                </button>
                            </div>
                            <div className="input-group">
                                <label>{t('Description / Additional Notes', 'विवरण / अतिरिक्त नोट')}</label>
                                <textarea
                                    className="form-textarea"
                                    placeholder={t("Tell us more about the items...", "हमें वस्तुओं के बारे में और बताएं...")}
                                    value={goodsDescription}
                                    onChange={(e) => setGoodsDescription(e.target.value)}
                                ></textarea>
                            </div>
                            <div className="summary-card">
                                <div className="summary-row">
                                    <span>{t('Items:', 'वस्तुएं:')}</span>
                                    <strong>{goodsCategory} ({goodsQuantity})</strong>
                                </div>
                                <div className="summary-row">
                                    <span>{t('Mode:', 'मोड:')}</span>
                                    <strong>{pickupOption === 'drop-off' ? t('Self Drop-off', 'स्वयं ड्रॉप-ऑफ') : t('Requesting Pickup', 'पिकअप का अनुरोध')}</strong>
                                </div>
                            </div>
                            <button className="btn btn-primary next-btn" onClick={handleConfirm}>
                                {t('Confirm Donation', 'दान की पुष्टि करें')}
                            </button>
                        </div>
                    );
                } else { // time
                    return (
                        <div className="donation-step fade-in">
                            <h2 className="step-title">{t('Volunteer Registration', 'स्वयंसेवक पंजीकरण')}</h2>
                            <div className="input-group">
                                <label>{t('Personal Message / Experience', 'व्यक्तिगत संदेश / अनुभव')}</label>
                                <textarea
                                    className="form-textarea"
                                    placeholder={t("Tell us a bit about yourself or why you want to help...", "हमें अपने बारे में थोड़ा बताएं या आप क्यों मदद करना चाहते हैं...")}
                                    value={volunteerMessage}
                                    onChange={(e) => setVolunteerMessage(e.target.value)}
                                ></textarea>
                            </div>
                            <div className="summary-card">
                                <div className="summary-row">
                                    <span>{t('Skills:', 'कौशल:')}</span>
                                    <strong>{selectedSkills.join(', ')}</strong>
                                </div>
                                <div className="summary-row">
                                    <span>{t('Availability:', 'उपलब्धता:')}</span>
                                    <strong>{availability}</strong>
                                </div>
                            </div>
                            <button className="btn btn-primary next-btn" onClick={handleConfirm}>
                                {t('Submit Application', 'आवेदन जमा करें')}
                            </button>
                        </div>
                    );
                }
            case 5:
                return (
                    <div className="donation-step success-step fade-in">
                        <div className="success-icon-large">🎉</div>
                        <h2>{t('Thank You for Your Generosity!', 'आपकी उदारता के लिए धन्यवाद!')}</h2>

                        {donationType === 'money' && (
                            <p>{t('Your contribution of', 'आपका')} <strong>₹{amount}</strong> {t('to', 'का योगदान')} <strong>{selectedCause}</strong> {t('will make a real difference.', 'वास्तव में बदलाव लाएगा।')}</p>
                        )}
                        {donationType === 'goods' && (
                            <p>{t('Your donation of', 'आपका')} <strong>{goodsCategory}</strong> {t('will be significantly helpful for', 'का दान')} <strong>{selectedCause}</strong> {t('के लिए काफी मददगार होगा।', '')}</p>
                        )}
                        {donationType === 'time' && (
                            <p>{t('Your volunteering offer with skills in', 'कौशल के साथ आपकी स्वयंसेवा का प्रस्ताव')} <strong>{selectedSkills.join(', ')}</strong> {t('has been received for', 'प्राप्त हुआ है')} <strong>{selectedCause}</strong>。</p>
                        )}

                        <div className="impact-card">
                            <h3>🌟 {t('Next Steps', 'अगले कदम')}</h3>
                            {donationType === 'money' && <p>{t('A receipt has been sent to your email. You can track the impact in your profile.', 'आपके ईमेल पर एक रसीद भेजी गई है। आप अपनी प्रोफ़ाइल में प्रभाव को ट्रैक कर सकते हैं।')}</p>}
                            {donationType === 'goods' && <p>{t('Our team will contact you within 24 hours to coordinate the', 'हमारी टीम आपसे 24 घंटे के भीतर संपर्क करेगी')} {pickupOption === 'pickup' ? t('pickup', 'पिकअप') : t('drop-off', 'ड्रॉप-ऑफ')} {t('करने के लिए।', '')}</p>}
                            {donationType === 'time' && <p>{t('The project coordinator will reach out to schedule an orientation session.', 'परियोजना समन्वयक ओरिएंटेशन सत्र निर्धारित करने के लिए आपसे संपर्क करेगा।')}</p>}
                        </div>

                        <Link to="/" className="btn btn-outline">{t('Return Home', 'घर वापस जाएं')}</Link>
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
