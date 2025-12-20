import { NextResponse } from 'next/server';
import connectDB from '@/db/connect';
import User from '@/models/User';
import { generateToken, setAuthCookie } from '@/lib/auth';

export async function POST(request) {
    try {
        const body = await request.json();
        const { email, password, name, mobileNumber } = body;

        // Validate required fields
        if (!email || !password || !name || !mobileNumber) {
            return NextResponse.json(
                { success: false, message: 'Please provide email, password, name, and mobile number' },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { success: false, message: 'Please provide a valid email address' },
                { status: 400 }
            );
        }

        // Validate password length
        if (password.length < 6) {
            return NextResponse.json(
                { success: false, message: 'Password must be at least 6 characters long' },
                { status: 400 }
            );
        }

        // Validate mobile number format (10 digits)
        const mobileRegex = /^[0-9]{10}$/;
        if (!mobileRegex.test(mobileNumber)) {
            return NextResponse.json(
                { success: false, message: 'Please provide a valid 10-digit mobile number' },
                { status: 400 }
            );
        }

        await connectDB();

        // Check if user already exists
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return NextResponse.json(
                { success: false, message: 'An account with this email already exists' },
                { status: 409 }
            );
        }

        // Create new user (password is hashed in the model's pre-save hook)
        const user = await User.create({
            email: email.toLowerCase(),
            password,
            name: name.trim(),
            mobileNumber: mobileNumber.trim(),
            role: 'user', // Default role
        });

        // Generate JWT token
        const token = generateToken({
            userId: user._id.toString(),
            email: user.email,
            role: user.role,
        });

        // Set authentication cookie
        await setAuthCookie(token);

        // Return user data (password excluded by model's toJSON method)
        return NextResponse.json(
            {
                success: true,
                message: 'Account created successfully',
                user: {
                    id: user._id,
                    email: user.email,
                    name: user.name,
                    mobileNumber: user.mobileNumber,
                    role: user.role,
                },
            },
            { status: 201 }
        );
    } catch (error) {
        console.error('Signup error:', error);

        // Handle mongoose validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err) => err.message);
            return NextResponse.json(
                { success: false, message: messages.join(', ') },
                { status: 400 }
            );
        }

        // Handle duplicate key error
        if (error.code === 11000) {
            return NextResponse.json(
                { success: false, message: 'An account with this email already exists' },
                { status: 409 }
            );
        }

        return NextResponse.json(
            { success: false, message: 'An error occurred during signup' },
            { status: 500 }
        );
    }
}
