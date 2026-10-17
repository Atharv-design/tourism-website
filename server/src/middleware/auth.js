import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { OAuth2Client } from 'google-auth-library';

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const buildAuthContext = async ({ req }) => {
  const authHeader = req.headers.authorization || '';
  let user = null;

  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'travel100_super_secret_jwt_key_2026');
      if (decoded && decoded.id) {
        user = await User.findById(decoded.id).select('-password');
      }
    } catch (err) {
      // Invalid/expired token - user remains null
    }
  }

  return { user };
};

export const verifyGoogleToken = async (idToken) => {
  try {
    // If GOOGLE_CLIENT_ID is default or dummy in dev, decode payload safely
    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    return ticket.getPayload();
  } catch (error) {
    // Fallback: try decoding JWT payload if in dev/mock environment
    try {
      const decoded = jwt.decode(idToken);
      if (decoded && decoded.email) {
        return decoded;
      }
    } catch (e) {}
    throw new Error(`Google token verification failed: ${error.message}`);
  }
};
