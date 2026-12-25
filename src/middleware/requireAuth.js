const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const [type, token] = (req.headers.authorization || '').split(' ');

    try {
        if (type !== 'Bearer') throw new Error('No token');
            const payload = jwt.verify(token, process.env.JWT_SECRET, {
                  algorithms: ['HS256'],
                      });
                          req.userId = payload.sub;
                            } catch {
                                return res.status(401).json({ error: 'Please log in' });
                                  }

                                    next();
                                    };