import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/getUser';

/**
 * Higher-order function that wraps an API route handler to require authentication
 * @param {Function} handler - The API route handler function
 * @returns {Function} - Wrapped handler that checks authentication
 */
export function withAuth(handler) {
    return async (request, context) => {
        try {
            const user = await getCurrentUser();

            if (!user) {
                return NextResponse.json(
                    { success: false, message: 'Authentication required' },
                    { status: 401 }
                );
            }

            // Attach user to request for use in handler
            request.user = user;
            return handler(request, context);
        } catch (error) {
            console.error('Auth middleware error:', error);
            return NextResponse.json(
                { success: false, message: 'Authentication error' },
                { status: 500 }
            );
        }
    };
}

/**
 * Higher-order function that wraps an API route handler to require specific roles
 * @param {string[]} allowedRoles - Array of allowed role names
 * @returns {Function} - Middleware function
 */
export function withRole(allowedRoles) {
    return (handler) => {
        return withAuth(async (request, context) => {
            const user = request.user;

            if (!allowedRoles.includes(user.role)) {
                return NextResponse.json(
                    { success: false, message: 'Access denied. Insufficient permissions.' },
                    { status: 403 }
                );
            }

            return handler(request, context);
        });
    };
}

/**
 * Shorthand for admin-only routes
 */
export const withAdmin = withRole(['admin']);

/**
 * Shorthand for user or admin routes
 */
export const withUserOrAdmin = withRole(['user', 'admin']);
