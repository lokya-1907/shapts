import jwt from 'jsonwebtoken';
import env from '../config/env.js';

export const signToken = (user) => {
  const payload = {
    sub: user._id ? user._id.toString() : user.id,
    role: user.role,
    email: user.email
  };
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiry });
};

export const signRefreshToken = (user) => {
  const payload = {
    sub: user._id ? user._id.toString() : user.id,
    type: 'refresh'
  };
  return jwt.sign(payload, env.refreshSecret, { expiresIn: env.refreshExpiry });
};

export default { signToken, signRefreshToken };

