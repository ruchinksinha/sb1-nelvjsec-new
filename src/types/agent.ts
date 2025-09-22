export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  isInUse: boolean;
  capabilities: string[];
  pricing: {
    type: 'free' | 'paid';
    amount?: number;
  };
}

export interface UserAgent {
  id: string;
  userId: string;
  agentId: string;
  provisionedAt: string;
  status: 'active' | 'inactive' | 'pending';
  configuration?: Record<string, any>;
}