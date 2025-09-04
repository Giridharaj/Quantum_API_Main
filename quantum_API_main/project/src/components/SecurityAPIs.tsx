import React, { useState } from 'react';
import { Shield, Key, Lock, Terminal, Copy, Play, CheckCircle } from 'lucide-react';

const SecurityAPIs: React.FC = () => {
  const [activeEndpoint, setActiveEndpoint] = useState('quantum-key');
  const [apiResponse, setApiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const endpoints = [
    {
      id: 'quantum-key',
      name: 'Quantum Key Generation',
      method: 'POST',
      url: '/api/quantum/generate-key',
      description: 'Generate quantum-secured encryption keys',
      icon: Key,
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 'secure-encrypt',
      name: 'Quantum Encryption',
      method: 'POST',
      url: '/api/security/encrypt',
      description: 'Encrypt data using quantum-resistant algorithms',
      icon: Lock,
      color: 'from-cyan-500 to-blue-500',
    },
    {
      id: 'threat-detect',
      name: 'Threat Detection',
      method: 'GET',
      url: '/api/security/threats',
      description: 'Real-time quantum-enhanced threat analysis',
      icon: Shield,
      color: 'from-red-500 to-orange-500',
    },
  ];

  const exampleRequests = {
    'quantum-key': {
      request: JSON.stringify({
        keyLength: 256,
        algorithm: 'BB84',
        entanglement: true
      }, null, 2),
      response: JSON.stringify({
        keyId: 'qk_1f2e3d4c5b6a7890',
        publicKey: 'quantum_key_material_base64...',
        algorithm: 'BB84',
        entropy: 256,
        timestamp: new Date().toISOString(),
        security_level: 'post-quantum'
      }, null, 2)
    },
    'secure-encrypt': {
      request: JSON.stringify({
        data: 'sensitive_information',
        keyId: 'qk_1f2e3d4c5b6a7890',
        algorithm: 'CRYSTALS-KYBER'
      }, null, 2),
      response: JSON.stringify({
        encryptedData: 'encrypted_quantum_cipher_text...',
        signature: 'quantum_digital_signature...',
        timestamp: new Date().toISOString(),
        verified: true
      }, null, 2)
    },
    'threat-detect': {
      request: JSON.stringify({
        scan_type: 'full',
        quantum_analysis: true
      }, null, 2),
      response: JSON.stringify({
        threats_detected: 0,
        quantum_anomalies: 0,
        risk_level: 'low',
        scan_duration: '2.3ms',
        quantum_enhanced: true,
        recommendations: []
      }, null, 2)
    }
  };

  const simulateApiCall = async () => {
    setIsLoading(true);
    setApiResponse('');
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setApiResponse(exampleRequests[activeEndpoint as keyof typeof exampleRequests].response);
    setIsLoading(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Security API Endpoints</h2>
          <p className="text-gray-300 text-lg">Quantum-enhanced security services</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-6">Available Endpoints</h3>
            {endpoints.map((endpoint) => {
              const Icon = endpoint.icon;
              return (
                <button
                  key={endpoint.id}
                  onClick={() => setActiveEndpoint(endpoint.id)}
                  className={`w-full text-left p-6 rounded-xl border transition-all duration-300 ${
                    activeEndpoint === endpoint.id
                      ? 'bg-white/10 border-white/20'
                      : 'bg-white/5 border-white/10 hover:bg-white/7'
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${endpoint.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        endpoint.method === 'POST' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                      }`}>
                        {endpoint.method}
                      </span>
                    </div>
                  </div>
                  <h4 className="text-white font-semibold mb-2">{endpoint.name}</h4>
                  <p className="text-gray-400 text-sm mb-2">{endpoint.description}</p>
                  <code className="text-xs text-cyan-400 bg-black/30 px-2 py-1 rounded">
                    {endpoint.url}
                  </code>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-semibold">Request Example</h4>
                <button
                  onClick={() => copyToClipboard(exampleRequests[activeEndpoint as keyof typeof exampleRequests].request)}
                  className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <pre className="bg-black/50 text-green-400 p-4 rounded-lg text-sm overflow-x-auto">
                {exampleRequests[activeEndpoint as keyof typeof exampleRequests].request}
              </pre>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-semibold">Test API</h4>
                <button
                  onClick={simulateApiCall}
                  disabled={isLoading}
                  className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                  <span>{isLoading ? 'Processing...' : 'Send Request'}</span>
                </button>
              </div>
              
              {apiResponse ? (
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm">Response received</span>
                  </div>
                  <pre className="bg-black/50 text-cyan-400 p-4 rounded-lg text-sm overflow-x-auto">
                    {apiResponse}
                  </pre>
                </div>
              ) : (
                <div className="bg-black/30 border-2 border-dashed border-gray-600 p-8 rounded-lg text-center">
                  <Terminal className="w-8 h-8 text-gray-500 mx-auto mb-3" />
                  <p className="text-gray-500">Click "Send Request" to test the API endpoint</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityAPIs;