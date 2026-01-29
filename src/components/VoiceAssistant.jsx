import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const VoiceAssistant = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const navigate = useNavigate();
    const { language, t } = useLanguage();

    const commands = {
        home: ['home', 'back to home', 'main page', 'घर जाए', 'मुख्य पृष्ठ', 'होम'],
        emergency: ['emergency', 'help', 'sos', 'आपातकालीन', 'मदद', 'एसओएस'],
        schemes: ['schemes', 'government schemes', 'govt schemes', 'योजनाएं', 'सरकारी योजनाएं'],
        report: ['report', 'report an issue', 'शिकायत', 'रिपोर्ट'],
        donate: ['donate', 'donation', 'दान करें', 'डोनेट'],
        sewaride: ['ride', 'sewaride', 'carpool', 'सेवा राइड', 'राइड'],
        fixnow: ['fix', 'fixnow', 'service', 'फिक्स नाउ', 'रिपेयर'],
        unity: ['unity', 'ngo', 'unity serve', 'यूनिटी सर्व', 'एनजीओ'],
        events: ['events', 'camps', 'कार्यक्रम', 'इवेंट्स'],
        jansujhav: ['suggestions', 'jansujhav', 'ideas', 'सुझाव', 'जनसुझाव']
    };

    const speak = (text) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
        window.speechSynthesis.speak(utterance);
    };

    const handleCommand = useCallback((text) => {
        const lowerText = text.toLowerCase();

        if (commands.home.some(cmd => lowerText.includes(cmd))) {
            speak(t('Navigating to Home', 'होम पेज पर जा रहे हैं'));
            navigate('/');
        } else if (commands.emergency.some(cmd => lowerText.includes(cmd))) {
            speak(t('Navigating to Emergency', 'आपातकालीन सेवा पर जा रहे हैं'));
            navigate('/emergency');
        } else if (commands.schemes.some(cmd => lowerText.includes(cmd))) {
            speak(t('Navigating to Schemes', 'सरकारी योजनाओं पर जा रहे हैं'));
            navigate('/govt-schemes');
        } else if (commands.report.some(cmd => lowerText.includes(cmd))) {
            speak(t('Navigating to Report Issue', 'समस्या रिपोर्ट करने जा रहे हैं'));
            navigate('/report-issue');
        } else if (commands.donate.some(cmd => lowerText.includes(cmd))) {
            speak(t('Navigating to Donation', 'दान अनुभाग पर जा रहे हैं'));
            navigate('/donation');
        } else if (commands.sewaride.some(cmd => lowerText.includes(cmd))) {
            speak(t('Navigating to Sewa Ride', 'सेवा राइड पर जा रहे हैं'));
            navigate('/sewaride');
        } else if (commands.fixnow.some(cmd => lowerText.includes(cmd))) {
            speak(t('Navigating to Fix Now', 'फिक्स नाउ पर जा रहे हैं'));
            navigate('/fixnow');
        } else if (commands.unity.some(cmd => lowerText.includes(cmd))) {
            speak(t('Navigating to Unity Serve', 'यूनिटी सर्व पर जा रहे हैं'));
            navigate('/unity-serve');
        } else if (commands.events.some(cmd => lowerText.includes(cmd))) {
            speak(t('Navigating to Events', 'कार्यक्रमों पर जा रहे हैं'));
            navigate('/events');
        } else if (commands.jansujhav.some(cmd => lowerText.includes(cmd))) {
            speak(t('Navigating to Jan Sujhav', 'जन सुझाव पर जा रहे हैं'));
            navigate('/jansujhav');
        } else {
            speak(t("Sorry, I didn't recognize that command.", 'क्षमा करें, मुझे वह समझ नहीं आया'));
        }
    }, [navigate, t, language]);

    const toggleListening = () => {
        if (isListening) {
            setIsListening(false);
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert(t('Your browser does not support speech recognition.', 'आपका ब्राउज़र स्पीच रिकग्निशन का समर्थन नहीं करता है।'));
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event) => {
            const last = event.results.length - 1;
            const text = event.results[last][0].transcript;
            setTranscript(text);
            handleCommand(text);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            setIsListening(false);
        };

        recognition.start();
    };

    return (
        <div className={`voice-assistant ${isListening ? 'listening' : ''}`}>
            {isListening && (
                <div className="transcript-overlay">
                    <p>{transcript || t('Listening...', 'सुन रहे हैं...')}</p>
                </div>
            )}
            <button
                className={`voice-btn ${isListening ? 'active pulse-animation' : ''}`}
                onClick={toggleListening}
                title={t('Voice Assistant', 'वॉइस असिस्टेंट')}
            >
                <span className="icon">🎤</span>
            </button>
        </div>
    );
};

export default VoiceAssistant;
