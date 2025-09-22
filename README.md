# humkX - The Enterprise AI Platform

A modern enterprise AI platform that enables businesses to discover, provision, and manage AI agents for various operational needs.

## Features

- **Business Email Authentication**: Secure signup with business email validation
- **User Profile Management**: Complete profile management system
- **Dashboard**: Comprehensive overview of provisioned agents and usage statistics
- **Agent Catalog**: Browse and provision AI agents from a curated catalog
- **Agent Management**: Track agent status and configuration

## Technology Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Vite for build tooling

### Backend (Ready for Integration)
- Node.js with Express.js
- PostgreSQL database
- JWT authentication
- RESTful API design

## Getting Started

### Prerequisites
- Node.js 18+ 
- Docker (for containerized deployment)
- Kubernetes cluster (for production deployment)

### Local Development

1. Clone the repository:
```bash
git clone <repository-url>
cd humkx
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Docker Build

Build the Docker image:
```bash
docker build -t humkx:latest .
```

Run the container:
```bash
docker run -p 80:80 humkx:latest
```

### Kubernetes Deployment

1. Apply the Kubernetes manifests:
```bash
kubectl apply -f k8s/
```

2. Access the application through your ingress controller or load balancer.

## Project Structure

```
src/
├── components/          # React components
│   ├── auth/           # Authentication components
│   ├── dashboard/      # Dashboard components
│   ├── agents/         # Agent-related components
│   ├── profile/        # Profile management
│   └── layout/         # Layout components
├── contexts/           # React contexts
├── types/              # TypeScript type definitions
└── main.tsx           # Application entry point
```

## Key Features

### Authentication
- Business email validation (excludes consumer email domains)
- Secure login/signup flow
- Protected routes and components

### Dashboard
- Real-time statistics and metrics
- Quick access to provisioned agents
- Usage analytics and growth tracking

### Agent Catalog
- Searchable and filterable agent directory
- Category-based organization
- Agent status tracking (in-use vs available)
- One-click agent provisioning

### Profile Management
- Comprehensive user profile editing
- Company and role information
- Account settings and preferences

## Backend Integration

The frontend is designed to integrate with a Node.js backend. Key API endpoints expected:

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `GET /api/agents` - Get available agents
- `POST /api/agents/:id/provision` - Provision an agent
- `GET /api/user/agents` - Get user's provisioned agents

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  company VARCHAR(255) NOT NULL,
  role VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Agents Table
```sql
CREATE TABLE agents (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(50) NOT NULL,
  category VARCHAR(100) NOT NULL,
  capabilities TEXT[] NOT NULL,
  pricing_type VARCHAR(10) NOT NULL,
  pricing_amount INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### User Agents Table
```sql
CREATE TABLE user_agents (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  agent_id VARCHAR(50) REFERENCES agents(id),
  status VARCHAR(20) DEFAULT 'active',
  configuration JSONB,
  provisioned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Security Features

- Business email validation
- JWT token authentication
- CORS protection
- XSS protection headers
- Content Security Policy
- Secure Docker container

## Performance Optimizations

- Lazy loading of components
- Optimized bundle splitting
- Nginx caching for static assets
- Gzip compression
- Image optimization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.