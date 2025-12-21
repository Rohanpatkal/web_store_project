import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

if (!JWT_SECRET && process.env.NODE_ENV !== 'development') {
    console.warn('Warning: JWT_SECRET is not defined. Using a default secret for development.');
}

const getSecret = () => JWT_SECRET || 'default-dev-secret-change-in-production';

/**
 * Generate a JWT token for a user
 * @param {Object} payload - Data to encode in the token
 * @returns {string} - JWT token
 */
export function generateToken(payload) {
    return jwt.sign(payload, getSecret(), {
        expiresIn: JWT_EXPIRES_IN,
    });
}

/**
 * Verify and decode a JWT token
 * @param {string} token - JWT token to verify
 * @returns {Object|null} - Decoded payload or null if invalid
 */
export function verifyToken(token) {
    try {
        return jwt.verify(token, getSecret());
    } catch (error) {
        console.error('Token verification failed:', error.message);
        return null;
    }
}

/**
 * Decode a token without verification (for debugging)
 * @param {string} token - JWT token to decode
 * @returns {Object|null} - Decoded payload or null
 */
export function decodeToken(token) {
    try {
        return jwt.decode(token);
    } catch (error) {
        return null;
    }
}
