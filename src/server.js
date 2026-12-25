require('dotenv').config();
const express = require('express');
const pool = require('./config/database');
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters');
    }

const app = express();
const { rateLimit } = require('express-rate-limit');
app.use(require('helmet')());
app.use(express.json());
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 10,                // 10 tries per IP address
      message: { error: 'Too many attempts. Try again later.' },
      });

      app.use('/auth', authLimiter, require('./routes/auth'));
app.use('/account', require('./routes/account'));
app.use((err, req, res, next) => {
    console.error(err); // full details, only in your terminal

      const status = err.status || 500;
        res.status(status).json({ error: 'Something went wrong' });
        });

const PORT = process.env.PORT || 3000;

async function start() {
  await pool.query('SELECT 1');
    console.log('Database connected');

      const server = app.listen(PORT, (err) => {
          if (err) throw err;
              console.log(`Server running on port ${PORT}`);
                });

                  const shutdown = () => server.close(async () => {
                      await pool.end();
                          process.exit(0);
                            });
                              process.once('SIGINT', shutdown);
                                process.once('SIGTERM', shutdown);
                                }

                                start().catch((err) => {
                                  console.error('Startup failed:', err.message);
                                    process.exit(1);
                                    });