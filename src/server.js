require('dotenv').config();
const express = require('express');
const pool = require('./config/database');

const app = express();2
app.use(require('helmet')());
app.use(express.json());
app.use('/auth', require('./routes/auth'));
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