const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all available agents
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { category, search } = req.query;
    
    let query = `
      SELECT 
        a.*,
        CASE WHEN ua.agent_id IS NOT NULL THEN true ELSE false END as is_in_use
      FROM agents a
      LEFT JOIN user_agents ua ON a.id = ua.agent_id AND ua.user_id = $1
    `;
    
    const queryParams = [req.user.id];
    const conditions = [];
    
    if (category && category !== 'all') {
      conditions.push(`a.category = $${queryParams.length + 1}`);
      queryParams.push(category);
    }
    
    if (search) {
      conditions.push(`(a.name ILIKE $${queryParams.length + 1} OR a.description ILIKE $${queryParams.length + 1})`);
      queryParams.push(`%${search}%`);
    }
    
    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(' AND ')}`;
    }
    
    query += ' ORDER BY a.name';
    
    const result = await pool.query(query, queryParams);
    
    const agents = result.rows.map(row => ({
      id: row.id,
      name: row.name,
      description: row.description,
      icon: row.icon,
      category: row.category,
      capabilities: row.capabilities,
      isInUse: row.is_in_use,
      pricing: {
        type: row.pricing_type,
        amount: row.pricing_amount
      }
    }));

    res.json(agents);

  } catch (error) {
    console.error('Get agents error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Provision an agent
router.post('/:agentId/provision', authenticateToken, async (req, res) => {
  const { agentId } = req.params;
  const { configuration = {} } = req.body;

  try {
    // Check if agent exists
    const agentResult = await pool.query('SELECT id, name FROM agents WHERE id = $1', [agentId]);
    if (agentResult.rows.length === 0) {
      return res.status(404).json({ error: 'Agent not found' });
    }

    // Check if user already has this agent provisioned
    const existingResult = await pool.query(
      'SELECT id FROM user_agents WHERE user_id = $1 AND agent_id = $2',
      [req.user.id, agentId]
    );

    if (existingResult.rows.length > 0) {
      return res.status(400).json({ error: 'Agent already provisioned for this user' });
    }

    // Provision the agent
    const result = await pool.query(
      `INSERT INTO user_agents (user_id, agent_id, configuration) 
       VALUES ($1, $2, $3) 
       RETURNING id, user_id, agent_id, status, configuration, provisioned_at`,
      [req.user.id, agentId, JSON.stringify(configuration)]
    );

    const userAgent = result.rows[0];
    const agent = agentResult.rows[0];

    res.status(201).json({
      message: 'Agent provisioned successfully',
      userAgent: {
        id: userAgent.id,
        userId: userAgent.user_id,
        agentId: userAgent.agent_id,
        status: userAgent.status,
        configuration: userAgent.configuration,
        provisionedAt: userAgent.provisioned_at,
        agent: {
          name: agent.name
        }
      }
    });

  } catch (error) {
    console.error('Provision agent error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get agent categories
router.get('/categories', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query('SELECT DISTINCT category FROM agents ORDER BY category');
    const categories = result.rows.map(row => row.category);
    res.json(categories);

  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;