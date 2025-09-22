const pool = require('../config/database');

async function runMigrations() {
  const client = await pool.connect();
  
  try {
    console.log('Running database migrations...');
    
    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        company VARCHAR(255) NOT NULL,
        role VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // Create agents table
    await client.query(`
      CREATE TABLE IF NOT EXISTS agents (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        icon VARCHAR(50) NOT NULL,
        category VARCHAR(100) NOT NULL,
        capabilities TEXT[] NOT NULL,
        pricing_type VARCHAR(10) NOT NULL,
        pricing_amount INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // Create user_agents table
    await client.query(`
      CREATE TABLE IF NOT EXISTS user_agents (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        agent_id VARCHAR(50) REFERENCES agents(id) ON DELETE CASCADE,
        status VARCHAR(20) DEFAULT 'active',
        configuration JSONB,
        provisioned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_id, agent_id)
      )
    `);
    
    // Create updated_at trigger function
    await client.query(`
      CREATE OR REPLACE FUNCTION update_updated_at_column()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.updated_at = CURRENT_TIMESTAMP;
        RETURN NEW;
      END;
      $$ language 'plpgsql';
    `);
    
    // Create trigger for users table
    await client.query(`
      DROP TRIGGER IF EXISTS update_users_updated_at ON users;
      CREATE TRIGGER update_users_updated_at
        BEFORE UPDATE ON users
        FOR EACH ROW
        EXECUTE FUNCTION update_updated_at_column();
    `);
    
    // Insert sample agents data
    await client.query(`
      INSERT INTO agents (id, name, description, icon, category, capabilities, pricing_type, pricing_amount)
      VALUES 
        ('data-analyst', 'Data Analyst AI', 'Advanced data analysis and visualization capabilities with automated reporting features.', 'BarChart3', 'Analytics', ARRAY['Data Processing', 'Statistical Analysis', 'Report Generation', 'Visualization'], 'paid', 99),
        ('content-writer', 'Content Writer AI', 'Professional content creation for blogs, articles, marketing materials, and technical documentation.', 'PenTool', 'Content', ARRAY['Blog Writing', 'SEO Optimization', 'Technical Docs', 'Marketing Copy'], 'paid', 79),
        ('code-reviewer', 'Code Review Assistant', 'Automated code review and quality assurance with security vulnerability detection.', 'Code', 'Development', ARRAY['Code Analysis', 'Security Scanning', 'Performance Review', 'Best Practices'], 'paid', 149),
        ('customer-support', 'Customer Support AI', 'Intelligent customer service automation with multi-language support and sentiment analysis.', 'MessageCircle', 'Support', ARRAY['24/7 Support', 'Multi-language', 'Sentiment Analysis', 'Ticket Routing'], 'paid', 129),
        ('financial-advisor', 'Financial Advisor AI', 'Investment analysis, risk assessment, and financial planning assistance for enterprises.', 'TrendingUp', 'Finance', ARRAY['Risk Analysis', 'Portfolio Management', 'Market Research', 'Compliance Check'], 'paid', 199),
        ('hr-assistant', 'HR Assistant AI', 'Streamline recruitment, employee onboarding, and HR operations with intelligent automation.', 'Users', 'Human Resources', ARRAY['Resume Screening', 'Interview Scheduling', 'Onboarding', 'Policy Q&A'], 'free', NULL),
        ('marketing-optimizer', 'Marketing Optimizer', 'Campaign optimization, A/B testing, and marketing performance analysis for better ROI.', 'Target', 'Marketing', ARRAY['Campaign Analysis', 'A/B Testing', 'ROI Tracking', 'Audience Insights'], 'paid', 159),
        ('security-monitor', 'Security Monitor AI', 'Continuous security monitoring, threat detection, and incident response automation.', 'Shield', 'Security', ARRAY['Threat Detection', 'Incident Response', 'Compliance Monitoring', 'Risk Assessment'], 'paid', 249)
      ON CONFLICT (id) DO NOTHING
    `);
    
    console.log('Database migrations completed successfully!');
    
  } catch (error) {
    console.error('Migration error:', error);
    throw error;
  } finally {
    client.release();
  }
}

// Run migrations if this file is executed directly
if (require.main === module) {
  runMigrations()
    .then(() => {
      console.log('Migrations finished');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Migration failed:', error);
      process.exit(1);
    });
}

module.exports = runMigrations;