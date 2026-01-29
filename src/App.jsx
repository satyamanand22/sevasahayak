import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Emergency from './sections/Emergency';
import GovtSchemes from './sections/GovtSchemes';
import SchemeResults from './sections/SchemeResults';
import ReportIssue from './sections/ReportIssue';
import IssueSubmitted from './sections/IssueSubmitted';
import UnityServe from './sections/UnityServe';
import Donation from './sections/Donation';
import Events from './sections/Events';
import Jansujhav from './sections/Jansujhav';
import SewaRide from './sections/SewaRide';
import FixNow from './sections/FixNow';

import Footer from './components/Footer';
import VoiceAssistant from './components/VoiceAssistant';
import './styles/global.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/govt-schemes" element={<GovtSchemes />} />
        <Route path="/scheme-results" element={<SchemeResults />} />
        <Route path="/report-issue" element={<ReportIssue />} />
        <Route path="/issue-submitted" element={<IssueSubmitted />} />
        <Route path="/unity-serve" element={<UnityServe />} />
        <Route path="/donation" element={<Donation />} />
        <Route path="/events" element={<Events />} />
        <Route path="/jansujhav" element={<Jansujhav />} />
        <Route path="/sewaride" element={<SewaRide />} />
        <Route path="/fixnow" element={<FixNow />} />

      </Routes>
      <Footer />
      <VoiceAssistant />
    </Router>
  );
}

export default App;
