import jwt from 'jsonwebtoken';

const auth = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).send('Access denied');

  try {
    const mysecret_key=process.env.secret_key;
    const decoded = jwt.verify(token,'process.env.secret_key');
    req.user = decoded; // { userId: decoded.userId, role: decoded.role }
    next();
  } catch (ex) {
    res.status(400).send('Invalid token');
  }
};

const authorize = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).send('Forbidden');
    }
    next();
  };
};


export { auth, authorize };
