const router = require('express').Router();
const argon2 = require('argon2');
const { z } = require('zod');
const pool = require('../config/database');

const schema = z.object({
  full_name: z.string().trim().min(2).max(100),
    email: z.string().trim().toLowerCase().pipe(z.email()),
      password: z.string().min(8).max(128),
      });

      router.post('/register', async (req, res) => {
        const input = schema.safeParse(req.body);
          if (!input.success) {
              return res.status(400).json({ error: 'Invalid details' });
                }

                  const { full_name, email, password } = input.data;
                    const hash = await argon2.hash(password);
                      const client = await pool.connect();

                        try {
                            await client.query('BEGIN');
                                const { rows } = await client.query(
                                      'INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3) RETURNING id',
                                            [full_name, email, hash]
                                                );
                                                    await client.query('INSERT INTO accounts (user_id) VALUES ($1)', [rows[0].id]);
                                                        await client.query('COMMIT');
                                                            res.status(201).json({ id: rows[0].id });
                                                              } catch (err) {
                                                                  await client.query('ROLLBACK');
                                                                      if (err.code === '23505') {
                                                                            return res.status(409).json({ error: 'Email already registered' });
                                                                                }
                                                                                    throw err;
                                                                                      } finally {
                                                                                          client.release();
                                                                                            }
                                                                                            });

                                                                                            module.exports = router;