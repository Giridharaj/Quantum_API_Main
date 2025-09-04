import React, { useState } from 'react';
import { Shield, Cpu, Key, Zap, BookOpen, Terminal, Lock, Unlock } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import QuantumDashboard from './components/QuantumDashboard';
import SecurityAPIs from './components/SecurityAPIs';
import QuantumTools from './components/QuantumTools';
import Documentation from './components/Documentation';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <QuantumDashboard />;
      case 'apis':
        return <SecurityAPIs />;
      case 'tools':
        return <QuantumTools />;
      case 'docs':
        return <Documentation />;
      default:
        return <QuantumDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      {activeSection === 'dashboard' && <Hero />}
      <main className="relative">
        {renderSection()}
      </main>
      <Footer />
    </div>
  );
}

export default App;