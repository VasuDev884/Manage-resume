import jwt from 'jsonwebtoken';

const generateToken = (user) =>
  jwt.sign({ id: user._id, email: user.email, name: user.name }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '7d'
  });

export default generateToken;
