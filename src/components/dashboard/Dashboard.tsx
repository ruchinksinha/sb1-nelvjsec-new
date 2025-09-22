import React, { useState, useEffect } from 'react';
import { Plus, Bot, Calendar, Activity, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { UserAgent } from '../../types/agent';
import { API_BASE_URL } from '../../config/api';

interface DashboardProps {
  onNavigate: (view: 'catalog') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [userAgents, setUserAgents] = useState<UserAgent[]>([]);
  const [stats, setStats] = useState({
    totalAgents: 0,
    activeAgents: 0,
    totalUsage: 0,
    monthlyGrowth: 15.8
  });

  useEffect(() => {
    const fetchUserAgents = async () => {
      try {
        const token = localStorage.getItem('humkx_token');
        if (!token) return;

        const response = await fetch(`${API_BASE_URL}/user/agents`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const agentsData = await response.json();
          setUserAgents(agentsData);
          setStats({
            totalAgents: agentsData.length,
            activeAgents: agentsData.filter((agent: UserAgent) => agent.status === 'active').length,
            totalUsage: 156, // This could be calculated from actual usage data
            monthlyGrowth: 15.8 // This could be calculated from historical data
          });
        }
      } catch (error) {
        console.error('Failed to fetch user agents:', error);
      }
    };

    if (user) {
      fetchUserAgents();
    }
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-gray-600 mt-2">
          Manage your AI agents and monitor their performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Agents</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalAgents}</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-2">
              <Bot className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Agents</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeAgents}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-2">
              <Activity className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Usage</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalUsage}h</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-2">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Growth</p>
              <p className="text-2xl font-bold text-gray-900">+{stats.monthlyGrowth}%</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-2">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
        </div>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => onNavigate('catalog')}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Agent</span>
          </button>
        </div>
      </div>

      {/* Provisioned Agents */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Your Provisioned Agents</h2>
        </div>
        <div className="p-6">
          {userAgents.length === 0 ? (
            <div className="text-center py-8">
              <Bot className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No agents provisioned yet</p>
              <button
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Browse Agent Catalog</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {userAgents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-2">
                      <Bot className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 capitalize">
                        {agent.agent?.name || agent.agentId.replace('-', ' ')}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Provisioned on {new Date(agent.provisionedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        agent.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : agent.status === 'inactive'
                          ? 'bg-gray-100 text-gray-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                    </span>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      Configure
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;