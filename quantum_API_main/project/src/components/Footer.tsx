import React from 'react';
import { Shield, Github, ExternalLink, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/20 border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-8 h-8 text-cyan-400" />
              <div>
                <h3 className="text-xl font-bold text-white">QuantumSecure API</h3>
                <p className="text-gray-400 text-sm">Quantum-Enhanced Security Platform</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Pioneering the future of cybersecurity through quantum computing technologies. 
              Our platform provides enterprise-grade quantum-resistant security solutions 
              for the post-quantum era.
            </p>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                <ExternalLink className="w-5 h-5" />
                <span>Research Papers</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
                <span>Contact</span>
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button className="hover:text-white transition-colors">Dashboard</button></li>
              <li><button className="hover:text-white transition-colors">Security APIs</button></li>
              <li><button className="hover:text-white transition-colors">Quantum Tools</button></li>
              <li><button className="hover:text-white transition-colors">Documentation</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button className="hover:text-white transition-colors">API Status</button></li>
              <li><button className="hover:text-white transition-colors">Support Center</button></li>
              <li><button className="hover:text-white transition-colors">Security Reports</button></li>
              <li><button className="hover:text-white transition-colors">Community</button></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 QuantumSecure API. Built with quantum-enhanced security protocols.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;