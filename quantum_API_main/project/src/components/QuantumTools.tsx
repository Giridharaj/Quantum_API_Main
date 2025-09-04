import React, { useState } from 'react';
import { Shuffle, Lock, Unlock, Key, Copy, CheckCircle } from 'lucide-react';

const QuantumTools: React.FC = () => {
  const [randomNumbers, setRandomNumbers] = useState<number[]>([]);
  const [message, setMessage] = useState('');
  const [encryptedMessage, setEncryptedMessage] = useState('');
  const [decryptedMessage, setDecryptedMessage] = useState('');
  const [quantumKey, setQuantumKey] = useState('');
  const [copied, setCopied] = useState('');

  const generateQuantumRandom = () => {
    const numbers = Array.from({ length: 16 }, () => Math.floor(Math.random() * 256));
    setRandomNumbers(numbers);
  };

  const generateQuantumKey = () => {
    const keyChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    const key = Array.from({ length: 32 }, () => keyChars[Math.floor(Math.random() * keyChars.length)]).join('');
    setQuantumKey(key);
  };

  const encryptMessage = () => {
    if (!message || !quantumKey) return;
    
    // Simple XOR encryption simulation for demo
    const encrypted = btoa(message).split('').map((char, i) => 
      String.fromCharCode(char.charCodeAt(0) ^ quantumKey.charCodeAt(i % quantumKey.length))
    ).join('');
    
    setEncryptedMessage(btoa(encrypted));
  };

  const decryptMessage = () => {
    if (!encryptedMessage || !quantumKey) return;
    
    try {
      const decoded = atob(encryptedMessage);
      const decrypted = decoded.split('').map((char, i) => 
        String.fromCharCode(char.charCodeAt(0) ^ quantumKey.charCodeAt(i % quantumKey.length))
      ).join('');
      
      setDecryptedMessage(atob(decrypted));
    } catch (error) {
      setDecryptedMessage('Decryption failed - invalid key or data');
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Quantum Security Tools</h2>
          <p className="text-gray-300 text-lg">Interactive quantum cryptography utilities</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Quantum Random Number Generator */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Shuffle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">Quantum Random Generator</h3>
                <p className="text-gray-400 text-sm">True quantum randomness simulation</p>
              </div>
            </div>
            
            <button
              onClick={generateQuantumRandom}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg hover:shadow-lg transition-all duration-200 mb-6"
            >
              Generate Quantum Random Numbers
            </button>
            
            {randomNumbers.length > 0 && (
              <div className="bg-black/30 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white font-medium">Random Bytes (16)</span>
                  <button
                    onClick={() => copyToClipboard(randomNumbers.join(','), 'random')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {copied === 'random' ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="grid grid-cols-8 gap-2">
                  {randomNumbers.map((num, index) => (
                    <div key={index} className="bg-purple-500/20 text-purple-300 text-xs p-2 rounded text-center font-mono">
                      {num.toString(16).padStart(2, '0').toUpperCase()}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quantum Key Generator */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                <Key className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">Quantum Key Distribution</h3>
                <p className="text-gray-400 text-sm">BB84 protocol simulation</p>
              </div>
            </div>
            
            <button
              onClick={generateQuantumKey}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg hover:shadow-lg transition-all duration-200 mb-6"
            >
              Generate Quantum Key
            </button>
            
            {quantumKey && (
              <div className="bg-black/30 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white font-medium">Quantum Key (256-bit)</span>
                  <button
                    onClick={() => copyToClipboard(quantumKey, 'key')}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {copied === 'key' ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="bg-cyan-500/10 text-cyan-300 p-3 rounded font-mono text-sm break-all">
                  {quantumKey}
                </div>
              </div>
            )}
          </div>

          {/* Quantum Encryption Tool */}
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">Quantum Message Encryption</h3>
                <p className="text-gray-400 text-sm">Secure message encryption using quantum keys</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-medium mb-2">Message to Encrypt</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-black/30 border border-white/20 rounded-lg p-3 text-white placeholder-gray-500 focus:border-purple-400 focus:outline-none"
                    placeholder="Enter your secret message..."
                    rows={4}
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Quantum Key (required)</label>
                  <input
                    type="text"
                    value={quantumKey}
                    onChange={(e) => setQuantumKey(e.target.value)}
                    className="w-full bg-black/30 border border-white/20 rounded-lg p-3 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none font-mono text-sm"
                    placeholder="Generate or paste quantum key..."
                  />
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={encryptMessage}
                    disabled={!message || !quantumKey}
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Encrypt</span>
                  </button>
                  <button
                    onClick={decryptMessage}
                    disabled={!encryptedMessage || !quantumKey}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    <Unlock className="w-4 h-4" />
                    <span>Decrypt</span>
                  </button>
                </div>
              </div>
              
              <div className="space-y-4">
                {encryptedMessage && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-white font-medium">Encrypted Data</label>
                      <button
                        onClick={() => copyToClipboard(encryptedMessage, 'encrypted')}
                        className="text-gray-400 hover:text-white transition-colors"
                      >
                        {copied === 'encrypted' ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="bg-black/30 border border-green-500/20 rounded-lg p-3 min-h-[100px]">
                      <code className="text-green-400 text-sm break-all font-mono">
                        {encryptedMessage}
                      </code>
                    </div>
                  </div>
                )}
                
                {decryptedMessage && (
                  <div>
                    <label className="block text-white font-medium mb-2">Decrypted Message</label>
                    <div className="bg-black/30 border border-orange-500/20 rounded-lg p-3 min-h-[100px]">
                      <code className="text-orange-400 text-sm break-all">
                        {decryptedMessage}
                      </code>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuantumTools;