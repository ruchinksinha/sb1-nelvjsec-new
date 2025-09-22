import React, { useState } from 'react';
import { 
  CheckCircle, 
  Plus, 
  BarChart3, 
  PenTool, 
  Code, 
  MessageCircle, 
  TrendingUp, 
  Users, 
  Target, 
  Shield,
  DollarSign,
  Zap
} from 'lucide-react';
import { Agent } from '../../types/agent';

interface AgentTileProps {
  agent: Agent;
  onProvision: (agentId: string) => void;
}

const iconMap = {
  BarChart3,
  PenTool,
  Code,
  MessageCircle,
  TrendingUp,
  Users,
  Target,
  Shield,
};

const AgentTile: React.FC<AgentTileProps> = ({ agent, onProvision }) => {
  const [isProvisioning, setIsProvisioning] = useState(false);
  const IconComponent = iconMap[agent.icon as keyof typeof iconMap] || BarChart3;

  const handleProvision = async () => {
    setIsProvisioning(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    onProvision(agent.id);
    setIsProvisioning(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 overflow-hidden group">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-2 group-hover:from-blue-700 group-hover:to-indigo-700 transition-all duration-200">
              <IconComponent className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{agent.name}</h3>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                {agent.category}
              </span>
            </div>
          </div>
          {agent.isInUse && (
            <div className="flex items-center space-x-1 text-green-600">
              <CheckCircle className="h-5 w-5" />
              <span className="text-sm font-medium">In Use</span>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {agent.description}
        </p>

        {/* Capabilities */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Key Capabilities:</h4>
          <div className="flex flex-wrap gap-1">
            {agent.capabilities.slice(0, 3).map((capability, index) => (
              <span
                key={index}
                className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full"
              >
                {capability}
              </span>
            ))}
            {agent.capabilities.length > 3 && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                +{agent.capabilities.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Pricing */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            {agent.pricing.type === 'free' ? (
              <>
                <Zap className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-600">Free</span>
              </>
            ) : (
              <>
                <DollarSign className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">
                  ${agent.pricing.amount}/month
                </span>
              </>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-gray-100">
          {agent.isInUse ? (
            <button
              disabled
              className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-green-50 text-green-700 rounded-lg font-medium cursor-not-allowed"
            >
              <CheckCircle className="h-4 w-4" />
              <span>Provisioned</span>
            </button>
          ) : (
            <button
              onClick={handleProvision}
              disabled={isProvisioning}
              className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProvisioning ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Provisioning...</span>
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  <span>Provision Agent</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentTile;