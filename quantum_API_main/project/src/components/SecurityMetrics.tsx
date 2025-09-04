import React from 'react';
import { Shield, Users, Key, Clock } from 'lucide-react';

interface SecurityMetricsProps {
  metrics: {
    activeConnections: number;
    threatsBlocked: number;
    keyExchanges: number;
    uptime: number;
  };
}

const SecurityMetrics: React.FC<SecurityMetricsProps> = ({ metrics }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Security Metrics</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-blue-400" />
              <span className="text-gray-300">Active Connections</span>
            </div>
            <span className="text-white font-bold">{metrics.activeConnections.toLocaleString()}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-red-400" />
              <span className="text-gray-300">Threats Blocked</span>
            </div>
            <span className="text-red-400 font-bold">{metrics.threatsBlocked}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Key className="w-5 h-5 text-green-400" />
              <span className="text-gray-300">Key Exchanges</span>
            </div>
            <span className="text-green-400 font-bold">{metrics.keyExchanges}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-purple-400" />
              <span className="text-gray-300">Uptime</span>
            </div>
            <span className="text-purple-400 font-bold">{metrics.uptime}%</span>
          </div>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">System Status</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Quantum Network</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm">Active</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Encryption Layer</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm">Secured</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-300">API Gateway</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm">Online</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityMetrics;