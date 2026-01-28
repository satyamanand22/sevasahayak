import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

const SchemeResults = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const formData = location.state;

    // If no form data, redirect back to form
    if (!formData) {
        navigate('/govt-schemes');
        return null;
    }

    // Sample scheme database with eligibility criteria
    const allSchemes = [
        {
            id: 1,
            name: 'Pradhan Mantri Jan Dhan Yojana',
            category: 'Financial Inclusion',
            description: 'Zero balance bank account with insurance benefits and RuPay debit card.',
            benefits: ['Zero balance account', '₹10,000 overdraft facility', '₹2 lakh insurance cover'],
            eligibility: { minAge: 10, maxAge: 120, incomeMax: null, occupations: ['all'] },
            authority: 'Ministry of Finance',
            applyLink: '#'
        },
        {
            id: 2,
            name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
            category: 'Agriculture',
            description: 'Income support to all farmer families with ₹6,000 per year.',
            benefits: ['₹6,000 per year in 3 installments', 'Direct benefit transfer', 'Land ownership verification'],
            eligibility: { minAge: 18, maxAge: 120, incomeMax: null, occupations: ['farmer'] },
            authority: 'Ministry of Agriculture',
            applyLink: '#'
        },
        {
            id: 3,
            name: 'National Scholarship Portal',
            category: 'Education',
            description: 'Scholarships for students from economically weaker sections.',
            benefits: ['Merit-based scholarships', 'Pre and post-matric support', 'Financial assistance'],
            eligibility: { minAge: 10, maxAge: 35, incomeMax: 800000, occupations: ['student'] },
            authority: 'Ministry of Education',
            applyLink: '#'
        },
        {
            id: 4,
            name: 'Pradhan Mantri Mudra Yojana',
            category: 'Business & Employment',
            description: 'Loans up to ₹10 lakh for small businesses and entrepreneurs.',
            benefits: ['Collateral-free loans', 'Business development support', 'Low interest rates'],
            eligibility: { minAge: 18, maxAge: 120, incomeMax: null, occupations: ['business', 'self-employed'] },
            authority: 'Ministry of MSME',
            applyLink: '#'
        },
        {
            id: 5,
            name: 'Ayushman Bharat - PM Jan Arogya Yojana',
            category: 'Healthcare',
            description: 'Free health insurance cover of ₹5 lakh per family per year.',
            benefits: ['₹5 lakh health cover', 'Cashless treatment', 'Pan-India coverage'],
            eligibility: { minAge: 0, maxAge: 120, incomeMax: 500000, occupations: ['all'] },
            authority: 'Ministry of Health',
            applyLink: '#'
        },
        {
            id: 6,
            name: 'Atal Pension Yojana',
            category: 'Pension & Social Security',
            description: 'Guaranteed pension scheme for unorganized sector workers.',
            benefits: ['Monthly pension from ₹1,000 to ₹5,000', 'Government co-contribution', 'Pension for spouse'],
            eligibility: { minAge: 18, maxAge: 40, incomeMax: null, occupations: ['employee', 'self-employed', 'unemployed'] },
            authority: 'Ministry of Finance',
            applyLink: '#'
        },
        {
            id: 7,
            name: 'Beti Bachao Beti Padhao',
            category: 'Women & Child Development',
            description: 'Scheme for girl child welfare and education.',
            benefits: ['Educational support', 'Awareness campaigns', 'Gender equality promotion'],
            eligibility: { minAge: 0, maxAge: 21, incomeMax: null, occupations: ['all'] },
            authority: 'Ministry of Women & Child Development',
            applyLink: '#'
        },
        {
            id: 8,
            name: 'Skill India Mission',
            category: 'Skill Development',
            description: 'Free skill development training and certification programs.',
            benefits: ['Free training', 'Industry-recognized certificates', 'Job placement assistance'],
            eligibility: { minAge: 15, maxAge: 45, incomeMax: null, occupations: ['student', 'unemployed', 'employee'] },
            authority: 'Ministry of Skill Development',
            applyLink: '#'
        }
    ];

    // Filter schemes based on user data
    const eligibleSchemes = allSchemes.filter(scheme => {
        const age = parseInt(formData.age);
        const income = parseInt(formData.income);

        // Check age
        if (age < scheme.eligibility.minAge || age > scheme.eligibility.maxAge) {
            return false;
        }

        // Check income
        if (scheme.eligibility.incomeMax && income > scheme.eligibility.incomeMax) {
            return false;
        }

        // Check occupation
        if (!scheme.eligibility.occupations.includes('all') &&
            !scheme.eligibility.occupations.includes(formData.occupation)) {
            return false;
        }

        return true;
    });

    return (
        <section id="scheme-results" className="scheme-results-section">
            <div className="container">
                <div className="results-content">
                    {/* Header */}
                    <div className="results-header">
                        <h1 className="results-title">Your Eligible Schemes</h1>
                        <p className="results-description">
                            Based on your profile, you are eligible for {eligibleSchemes.length} government scheme{eligibleSchemes.length !== 1 ? 's' : ''}.
                        </p>
                        <div className="user-profile-summary">
                            <span className="profile-tag">Age: {formData.age}</span>
                            <span className="profile-tag">Gender: {formData.gender}</span>
                            <span className="profile-tag">Income: ₹{parseInt(formData.income).toLocaleString()}</span>
                            <span className="profile-tag">Occupation: {formData.occupation}</span>
                        </div>
                    </div>

                    {/* Results */}
                    {eligibleSchemes.length > 0 ? (
                        <div className="schemes-grid">
                            {eligibleSchemes.map(scheme => (
                                <div key={scheme.id} className="scheme-card">
                                    <div className="scheme-header">
                                        <h3 className="scheme-name">{scheme.name}</h3>
                                        <span className="scheme-category">{scheme.category}</span>
                                    </div>

                                    <p className="scheme-description">{scheme.description}</p>

                                    <div className="scheme-benefits">
                                        <h4 className="benefits-title">Key Benefits:</h4>
                                        <ul className="benefits-list">
                                            {scheme.benefits.map((benefit, index) => (
                                                <li key={index}>✓ {benefit}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="scheme-footer">
                                        <span className="scheme-authority">📋 {scheme.authority}</span>
                                        <a href={scheme.applyLink} className="btn btn-primary btn-sm apply-btn">
                                            Apply Now
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-schemes">
                            <div className="no-schemes-icon">🔍</div>
                            <h3 className="no-schemes-title">No Schemes Found</h3>
                            <p className="no-schemes-message">
                                We couldn't find any schemes matching your current profile.
                                Try updating your information or check back later for new schemes.
                            </p>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="results-actions">
                        <Link to="/govt-schemes" className="btn btn-outline btn-lg">
                            ← Search Again
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SchemeResults;
