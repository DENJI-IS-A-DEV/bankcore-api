const router = require('express').Router();
const pool = require('../config/database');
const requireAuth = require('../middleware/requireAuth');

router.get('/balance', requireAuth, async (req, res) => {
  const { rows } = await pool.query(
      'SELECT id, balance FROM accounts WHERE user_id = $1',
          [req.userId]
            );

              if (!rows[0]) {
                  return res.status(404).json({ error: 'Account not found' });
                    }

                      res.json({ account_id: rows[0].id, balance: rows[0].balance });
                      });

                      module.exports = router;