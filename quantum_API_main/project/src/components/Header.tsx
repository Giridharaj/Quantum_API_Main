import React from 'react';
import { Shield, Cpu, Key, Terminal, BookOpen } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, setActiveSection }) => {
  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Cpu },
    { id: 'apis', label: 'Security APIs', icon: Shield },
    { id: 'tools', label: 'Quantum Tools', icon: Key },
    { id: 'docs', label: 'Documentation', icon: BookOpen },
  ];

  return (
    <header className="relative bg-black/20 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Shield className="w-8 h-8 text-cyan-400" />
              <div className="absolute inset-0 animate-pulse bg-cyan-400/20 rounded-full blur-lg"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">QuantumSecure API</h1>
              <p className="text-xs text-gray-400">Quantum-Enhanced Security Platform</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Quantum Network Active</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;