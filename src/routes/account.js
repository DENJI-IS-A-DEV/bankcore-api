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
const { z } = require('zod');
const depositSchema = z.object({
  amount: z.number().int().positive().max(100000000), // kobo
  });

  router.post('/deposit', requireAuth, async (req, res) => {
    const input = depositSchema.safeParse(req.body);
      if (!input.success) {
          return res.status(400).json({ error: 'Invalid amount' });
            }
              const { amount } = input.data;
                const client = await pool.connect();

                  try {
                      await client.query('BEGIN');

                          const { rows } = await client.query(
                                'UPDATE accounts SET balance = balance + $1 WHERE user_id = $2 RETURNING id, balance', // blank 1
                                      [amount, req.userId]
                                          );
                                              if (!rows[0]) {
                                                    await client.query('ROLLBACK');
                                                          return res.status(404).json({ error: 'Account not found' });
                                                              }

                                                                  await client.query(
                                                                        'INSERT INTO transactions (account_id, type, amount) VALUES ($1, $2, $3)', // blank 2
                                                                              [rows[0].id, 'deposit', amount]
                                                                                  );

                                                                                      await client.query('COMMIT');
                                                                                          res.status(201).json({ balance: rows[0].balance });
                                                                                            } catch (err) {
                                                                                                await client.query('ROLLBACK');
                                                                                                    throw err;
                                                                                                      } finally {
                                                                                                          client.release();
                                                                                                            }
                                                                                                            });
                      module.exports = router;