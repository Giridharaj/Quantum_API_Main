import React, { useState } from 'react';
import { BookOpen, Code, Shield, Key, Cpu, ExternalLink } from 'lucide-react';

const Documentation: React.FC = () => {
  const [activeTab, setActiveTab] = useState('getting-started');

  const tabs = [
    { id: 'getting-started', label: 'Getting Started', icon: BookOpen },
    { id: 'api-reference', label: 'API Reference', icon: Code },
    { id: 'quantum-concepts', label: 'Quantum Concepts', icon: Cpu },
    { id: 'security', label: 'Security Guide', icon: Shield },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'getting-started':
        return (
          <div className="prose prose-invert max-w-none">
            <h3 className="text-2xl font-bold text-white mb-6">Getting Started with QuantumSecure API</h3>
            
            <div className="bg-black/30 rounded-lg p-6 mb-6">
              <h4 className="text-lg font-semibold text-white mb-3">Quick Setup</h4>
              <pre className="bg-black/50 text-green-400 p-4 rounded text-sm overflow-x-auto">
{`# Install the QuantumSecure SDK
npm install @quantumsecure/sdk

# Initialize the client
import { QuantumSecure } from '@quantumsecure/sdk';

const client = new QuantumSecure({
  apiKey: 'your-api-key',
  endpoint: 'https://api.quantumsecure.com'
});`}
              </pre>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-white mb-3">Authentication</h4>
                <p className="text-gray-300 mb-3">All API requests require authentication using your quantum-secured API key.</p>
                <code className="text-cyan-400 text-sm bg-black/30 p-2 rounded block">
                  Authorization: Bearer qsk_1234567890abcdef
                </code>
              </div>
              
              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-white mb-3">Rate Limits</h4>
                <p className="text-gray-300 mb-3">Quantum operations are limited to ensure stability:</p>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Key generation: 100/hour</li>
                  <li>• Encryption: 1000/hour</li>
                  <li>• Random generation: 500/hour</li>
                </ul>
              </div>
            </div>
          </div>
        );
      
      case 'api-reference':
        return (
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">API Reference</h3>
            
            <div className="space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-semibold">POST</span>
                  <code className="text-cyan-400">/api/quantum/generate-key</code>
                </div>
                <p className="text-gray-300 mb-4">Generate a quantum-secured encryption key using BB84 protocol.</p>
                
                <div className="bg-black/30 rounded p-4">
                  <h5 className="text-white font-medium mb-2">Parameters</h5>
                  <pre className="text-green-400 text-sm">
{`{
  "keyLength": 256,      // Key length in bits
  "algorithm": "BB84",   // QKD algorithm
  "entanglement": true   // Use entangled photons
}`}
                  </pre>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-semibold">GET</span>
                  <code className="text-cyan-400">/api/security/threats</code>
                </div>
                <p className="text-gray-300 mb-4">Get real-time threat analysis powered by quantum algorithms.</p>
                
                <div className="bg-black/30 rounded p-4">
                  <h5 className="text-white font-medium mb-2">Response</h5>
                  <pre className="text-cyan-400 text-sm">
{`{
  "threats_detected": 0,
  "quantum_anomalies": 0,
  "risk_level": "low",
  "scan_duration": "2.3ms"
}`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'quantum-concepts':
        return (
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Quantum Security Concepts</h3>
            
            <div className="space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                <h4 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <Key className="w-5 h-5 text-purple-400" />
                  <span>Quantum Key Distribution (QKD)</span>
                </h4>
                <p className="text-gray-300 leading-relaxed mb-4">
                  QKD uses quantum mechanical properties to ensure secure communication. Any attempt to 
                  eavesdrop on the quantum channel will introduce detectable disturbances, alerting both parties.
                </p>
                <div className="bg-purple-500/10 border-l-4 border-purple-500 p-4 rounded-r">
                  <p className="text-purple-300 text-sm">
                    <strong>BB84 Protocol:</strong> Uses the uncertainty principle to detect eavesdropping attempts 
                    through quantum bit error rate monitoring.
                  </p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                <h4 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                  <span>Quantum Entanglement</span>
                </h4>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Quantum entanglement creates correlations between particles that persist regardless of distance. 
                  This property enables ultra-secure communication channels that are theoretically unbreakable.
                </p>
                <div className="bg-cyan-500/10 border-l-4 border-cyan-500 p-4 rounded-r">
                  <p className="text-cyan-300 text-sm">
                    <strong>Security Advantage:</strong> Any measurement of entangled particles immediately affects 
                    their partners, making unauthorized access detectable.
                  </p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                <h4 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span>Post-Quantum Cryptography</span>
                </h4>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Traditional encryption methods will be vulnerable to quantum computers. Post-quantum 
                  cryptography develops algorithms that remain secure against both classical and quantum attacks.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-500/10 p-4 rounded">
                    <h5 className="text-green-400 font-semibold mb-2">Lattice-based</h5>
                    <p className="text-sm text-gray-400">CRYSTALS-KYBER, CRYSTALS-DILITHIUM</p>
                  </div>
                  <div className="bg-blue-500/10 p-4 rounded">
                    <h5 className="text-blue-400 font-semibold mb-2">Hash-based</h5>
                    <p className="text-sm text-gray-400">XMSS, SPHINCS+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'security':
        return (
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Security Best Practices</h3>
            
            <div className="space-y-6">
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-6">
                <h4 className="text-xl font-semibold text-yellow-400 mb-4">Security Recommendations</h4>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-yellow-400 mt-0.5" />
                    <span>Always validate quantum key authenticity before use</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Key className="w-5 h-5 text-yellow-400 mt-0.5" />
                    <span>Rotate quantum keys regularly (recommended: every 24 hours)</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Cpu className="w-5 h-5 text-yellow-400 mt-0.5" />
                    <span>Monitor quantum error rates for potential security breaches</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                <h4 className="text-xl font-semibold text-white mb-4">Implementation Checklist</h4>
                <div className="space-y-3">
                  {[
                    'Implement proper error handling for quantum operations',
                    'Set up monitoring for quantum decoherence events',
                    'Configure automatic key rotation policies',
                    'Establish secure backup procedures for quantum states',
                    'Test post-quantum migration strategies'
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-green-500/20 rounded border border-green-500/40 flex items-center justify-center">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      </div>
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Documentation</h2>
          <p className="text-gray-300 text-lg">Comprehensive guides and API references</p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
          <div className="border-b border-white/10">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-4 whitespace-nowrap border-b-2 transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'border-purple-400 text-purple-400 bg-purple-500/10'
                        : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          
          <div className="p-8">
            {renderContent()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Documentation;