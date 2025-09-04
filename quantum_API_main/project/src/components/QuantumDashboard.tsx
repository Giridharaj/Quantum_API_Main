import React, { useState, useEffect } from 'react';
import { Activity, Shield, Key, Cpu, TrendingUp, AlertTriangle } from 'lucide-react';
import QuantumCircuit from './QuantumCircuit';
import SecurityMetrics from './SecurityMetrics';

const QuantumDashboard: React.FC = () => {
  const [quantumState, setQuantumState] = useState({
    entanglement: 0,
    coherence: 0,
    fidelity: 0,
  });

  const [securityMetrics] = useState({
    activeConnections: 1247,
    threatsBlocked: 89,
    keyExchanges: 534,
    uptime: 99.97,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setQuantumState({
        entanglement: Math.random() * 100,
        coherence: 85 + Math.random() * 15,
        fidelity: 95 + Math.random() * 5,
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Quantum Security Dashboard</h2>
          <p className="text-gray-300 text-lg">Real-time monitoring of quantum security systems</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <QuantumCircuit />
          </div>
          <div className="space-y-6">
            <SecurityMetrics metrics={securityMetrics} />
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Quantum Entanglement</h3>
              <Activity className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-2">
              {quantumState.entanglement.toFixed(1)}%
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${quantumState.entanglement}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Quantum Coherence</h3>
              <Cpu className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-2">
              {quantumState.coherence.toFixed(1)}%
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${quantumState.coherence}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Fidelity</h3>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-2">
              {quantumState.fidelity.toFixed(1)}%
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${quantumState.fidelity}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Security Level</h3>
              <Shield className="w-5 h-5 text-orange-400" />
            </div>
            <div className="text-2xl font-bold text-green-400 mb-2">
              MAXIMUM
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuantumDashboard;