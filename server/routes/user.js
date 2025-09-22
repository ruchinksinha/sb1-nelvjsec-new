const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { validateProfileUpdate } = require('../middleware/validation');

const router = express.Router();

// Get user profile
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, email, first_name, last_name, company, role, created_at FROM users WHERE id = $1',
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = result.rows[0];
    res.json({
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      company: user.company,
      role: user.role,
      createdAt: user.created_at
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update user profile
router.put('/profile', authenticateToken, validateProfileUpdate, async (req, res) => {
  const { firstName, lastName, company, role } = req.body;

  try {
    // Build dynamic update query
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (firstName !== undefined) {
      updates.push(`first_name = $${paramCount}`);
      values.push(firstName);
      paramCount++;
    }
    if (lastName !== undefined) {
      updates.push(`last_name = $${paramCount}`);
      values.push(lastName);
      paramCount++;
    }
    if (company !== undefined) {
      updates.push(`company = $${paramCount}`);
      values.push(company);
      paramCount++;
    }
    if (role !== undefined) {
      updates.push(`role = $${paramCount}`);
      values.push(role);
      paramCount++;
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    values.push(req.user.id);
    const query = `
      UPDATE users 
      SET ${updates.join(', ')} 
      WHERE id = $${paramCount}
      RETURNING id, email, first_name, last_name, company, role, created_at
    `;

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = result.rows[0];
    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        company: user.company,
        role: user.role,
        createdAt: user.created_at
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user's provisioned agents
router.get('/agents', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        ua.id,
        ua.user_id,
        ua.agent_id,
        ua.status,
        ua.configuration,
        ua.provisioned_at,
        a.name as agent_name,
        a.description as agent_description,
        a.icon as agent_icon,
        a.category as agent_category
      FROM user_agents ua
      JOIN agents a ON ua.agent_id = a.id
      WHERE ua.user_id = $1
      ORDER BY ua.provisioned_at DESC
    `, [req.user.id]);

    const userAgents = result.rows.map(row => ({
      id: row.id,
      userId: row.user_id,
      agentId: row.agent_id,
      status: row.status,
      configuration: row.configuration,
      provisionedAt: row.provisioned_at,
      agent: {
        name: row.agent_name,
        description: row.agent_description,
        icon: row.agent_icon,
        category: row.agent_category
      }
    }));

    res.json(userAgents);

  } catch (error) {
    console.error('Get user agents error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;