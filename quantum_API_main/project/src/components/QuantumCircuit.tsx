import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const QuantumCircuit: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [qubits, setQubits] = useState([
    { id: 0, state: '|0⟩', probability: [1, 0] },
    { id: 1, state: '|0⟩', probability: [1, 0] },
    { id: 2, state: '|0⟩', probability: [1, 0] },
  ]);

  const [gates] = useState([
    { type: 'H', position: [0, 1], name: 'Hadamard' },
    { type: 'CNOT', position: [1, 2], name: 'Controlled-NOT' },
    { type: 'X', position: [2, 1], name: 'Pauli-X' },
  ]);

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        setQubits(prev => prev.map(qubit => ({
          ...qubit,
          state: Math.random() > 0.5 ? '|0⟩' : '|1⟩',
          probability: [Math.random(), Math.random()].map(val => val / 2)
        })));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isRunning]);

  const resetCircuit = () => {
    setIsRunning(false);
    setQubits([
      { id: 0, state: '|0⟩', probability: [1, 0] },
      { id: 1, state: '|0⟩', probability: [1, 0] },
      { id: 2, state: '|0⟩', probability: [1, 0] },
    ]);
  };

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Quantum Circuit Simulator</h3>
          <p className="text-gray-400">Interactive quantum computing visualization</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              isRunning 
                ? 'bg-red-500 hover:bg-red-600 text-white' 
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isRunning ? 'Pause' : 'Run'}</span>
          </button>
          <button
            onClick={resetCircuit}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-lg transition-all duration-200"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {qubits.map((qubit, index) => (
          <div key={qubit.id} className="flex items-center space-x-4">
            <div className="w-16 text-white font-mono text-lg">
              q[{qubit.id}]:
            </div>
            
            <div className="flex-1 relative">
              <div className="h-1 bg-gray-600 rounded"></div>
              {gates
                .filter(gate => gate.position[0] === index)
                .map((gate, gateIndex) => (
                  <div
                    key={gateIndex}
                    className="absolute top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-500 to-cyan-500 w-12 h-8 rounded flex items-center justify-center text-white text-sm font-bold"
                    style={{ left: `${(gate.position[1] / 3) * 100}%` }}
                  >
                    {gate.type}
                  </div>
                ))}
            </div>
            
            <div className="w-24 text-right">
              <div className="text-white font-mono text-lg">{qubit.state}</div>
              <div className="text-sm text-gray-400">
                |0⟩: {(qubit.probability[0] * 100).toFixed(1)}%
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-black/20 rounded-xl">
        <h4 className="text-white font-semibold mb-2">Quantum State Information</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-400">Circuit Depth:</span>
            <span className="text-white ml-2">3 layers</span>
          </div>
          <div>
            <span className="text-gray-400">Quantum Volume:</span>
            <span className="text-white ml-2">64</span>
          </div>
          <div>
            <span className="text-gray-400">Error Rate:</span>
            <span className="text-green-400 ml-2">0.001%</span>
          </div>
          <div>
            <span className="text-gray-400">Execution Time:</span>
            <span className="text-white ml-2">{isRunning ? 'Running...' : 'Stopped'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuantumCircuit;