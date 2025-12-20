import { cookies } from 'next/headers';
import { verifyToken } from './jwt';
import connectDB from '@/db/connect';
import User from '@/models/User';

const AUTH_COOKIE_NAME = 'auth_token';

/**
 * Get the current authenticated user from the request
 * @returns {Promise<Object|null>} - User object or null if not authenticated
 */
export async function getCurrentUser() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

        if (!token) {
            return null;
        }

        const decoded = verifyToken(token);
        if (!decoded || !decoded.userId) {
            return null;
        }

        await connectDB();
        const user = await User.findById(decoded.userId).select('-password');

        if (!user) {
            return null;
        }

        return user;
    } catch (error) {
        console.error('Error getting current user:', error);
        return null;
    }
}

/**
 * Set authentication cookie
 * @param {string} token - JWT token
 */
export async function setAuthCookie(token) {
    const cookieStore = await cookies();
    cookieStore.set(AUTH_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    });
}

/**
 * Clear authentication cookie
 */
export async function clearAuthCookie() {
    const cookieStore = await cookies();
    cookieStore.delete(AUTH_COOKIE_NAME);
}
