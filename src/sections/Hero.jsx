import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <section id="home" className="hero">
            <div className="container">
                <div className="hero-content">
                    {/* Welcome Section */}
                    <div className="welcome-section">
                        <h1 className="hero-title">
                            {t('Welcome to', 'स्वागत है')} <span>SewaSahayak</span>
                        </h1>
                        <p className="hero-description">
                            {t('SewaSahayak is a unified digital platform designed to connect citizens, NGOs, and public services to solve real-world community problems quickly and transparently.', 'सेवा सहायक एक एकीकृत डिजिटल प्लेटफॉर्म है जिसे नागरिकों, गैर सरकारी संगठनों और सार्वजनिक सेवाओं को वास्तविक दुनिया की सामुदायिक समस्याओं को जल्दी और पारदर्शी रूप से हल करने के लिए जोड़ने के लिए डिज़ाइन किया गया है।')}
                        </p>
                        <p className="hero-description">
                            {t('Whether you need help, want to report an issue, or support others—everything is available in one place.', 'चाहे आपको मदद की ज़रूरत हो, किसी समस्या की रिपोर्ट करनी हो, या दूसरों का समर्थन करना हो—सब कुछ एक ही स्थान पर उपलब्ध है।')}
                        </p>
                    </div>

                    {/* Our Goal Section */}
                    <div className="goal-section">
                        <h2 className="goal-title">{t('Our Goal', 'हमारा लक्ष्य')}</h2>
                        <p className="goal-text">
                            {t('To make public services more accessible, transparent, and people-driven through technology', 'तकनीक के माध्यम से सार्वजनिक सेवाओं को अधिक सुलभ, पारदर्शी और जन-संचालित बनाना')}
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="features-grid">
                        <Link to="/donation" className="feature-card feature-card-clickable">
                            <div className="feature-icon">💖</div>
                            <h3 className="feature-title">{t('Donate', 'दान करें')}</h3>
                            <p className="feature-description">
                                {t('Contribute money, goods, or time to support meaningful causes and create impact.', 'सार्थक उद्देश्यों का समर्थन करने और प्रभाव डालने के लिए धन, सामान या समय का योगदान दें।')}
                            </p>
                        </Link>

                        <Link to="/events" className="feature-card feature-card-clickable">
                            <div className="feature-icon">📅</div>
                            <h3 className="feature-title">{t('Events', 'कार्यक्रम')}</h3>
                            <p className="feature-description">
                                {t('Browse and join upcoming community events, camps, and workshops near you.', 'अपने आस-पास के सामुदायिक कार्यक्रमों, शिविरों और कार्यशालाओं को देखें और उनमें शामिल हों।')}
                            </p>
                        </Link>

                        <Link to="/jansujhav" className="feature-card feature-card-clickable">
                            <div className="feature-icon">💡</div>
                            <h3 className="feature-title">{t('Jansujhav', 'जनसुझाव')}</h3>
                            <p className="feature-description">
                                {t('Share your innovative ideas to improve public services and shape your city\'s future.', 'सार्वजनिक सेवाओं में सुधार के लिए अपने अभिनव विचार साझा करें और अपने शहर के भविष्य को आकार दें।')}
                            </p>
                        </Link>

                        <Link to="/sewaride" className="feature-card feature-card-clickable">
                            <div className="feature-icon">🚗</div>
                            <h3 className="feature-title">{t('SewaRide', 'सेवा राइड')}</h3>
                            <p className="feature-description">
                                {t('A sustainable carpooling community to reduce costs, pollution, and urban traffic.', 'लागत, प्रदूषण और शहरी यातायात को कम करने के लिए एक स्थायी कारपूलिंग समुदाय।')}
                            </p>
                        </Link>

                        <Link to="/report-issue" className="feature-card feature-card-clickable">
                            <div className="feature-icon">📢</div>
                            <h3 className="feature-title">{t('Report an Issue', 'समस्या की रिपोर्ट करें')}</h3>
                            <p className="feature-description">
                                {t('Easily report civic or community issues and track their resolution in real time.', 'नागरिक या सामुदायिक समस्याओं की आसानी से रिपोर्ट करें और उनके समाधान को रीयल टाइम में ट्रैक करें।')}
                            </p>
                        </Link>

                        <Link to="/govt-schemes" className="feature-card feature-card-clickable">
                            <div className="feature-icon">🏛️</div>
                            <h3 className="feature-title">{t('Govt. Schemes', 'सरकारी योजनाएं')}</h3>
                            <p className="feature-description">
                                {t('Discover government schemes you are eligible for based on your profile.', 'अपनी प्रोफ़ाइल के आधार पर उन सरकारी योजनाओं की खोज करें जिनके लिए आप पात्र हैं।')}
                            </p>
                        </Link>

                        <Link to="/emergency" className="feature-card feature-card-clickable">
                            <div className="feature-icon">🚨</div>
                            <h3 className="feature-title">{t('Emergency', 'आपातकालीन')}</h3>
                            <p className="feature-description">
                                {t('Access one-tap emergency support and critical helpline assistance when it matters most.', 'सबसे महत्वपूर्ण समय पर वन-टैप आपातकालीन सहायता और महत्वपूर्ण हेल्पलाइन सहायता प्राप्त करें।')}
                            </p>
                        </Link>

                        <Link to="/unity-serve" className="feature-card feature-card-clickable">
                            <div className="feature-icon">🤝</div>
                            <h3 className="feature-title">{t('Unity Serve', 'यूनिटी सर्व')}</h3>
                            <p className="feature-description">
                                {t('Connect with NGOs, volunteers, and community services to give or receive support.', 'सहायता देने या प्राप्त करने के लिए गैर सरकारी संगठनों, स्वयंसेवकों और सामुदायिक सेवाओं से जुड़ें।')}
                            </p>
                        </Link>

                        <Link to="/fixnow" className="feature-card feature-card-clickable">
                            <div className="feature-icon">🛠️</div>
                            <h3 className="feature-title">{t('FixNow', 'फिक्स नाउ')}</h3>
                            <p className="feature-description">
                                {t('On-demand essential services for home, road, and health with transparent pricing.', 'पारदर्शी मूल्य निर्धारण के साथ घर, सड़क और स्वास्थ्य के लिए ऑन-डिमांड आवश्यक सेवाएं।')}
                            </p>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
