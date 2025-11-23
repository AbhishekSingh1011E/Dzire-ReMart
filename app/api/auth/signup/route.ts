import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Missing required fields', details: 'Please provide name, email, and password' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate password length
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    // Connect to database
    try {
      await connectDB();
    } catch (dbError: any) {
      console.error('Database connection error:', dbError);
      return NextResponse.json(
        {
          error: 'Database connection failed',
          details: dbError.message || 'Unable to connect to database. Please check your MongoDB connection.',
          help: 'Make sure MongoDB is running or check your MONGODB_URI in .env.local'
        },
        { status: 500 }
      );
    }

    // Check if user already exists
    try {
      const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
      if (existingUser) {
        return NextResponse.json(
          { error: 'User already exists', details: 'An account with this email already exists. Please sign in instead.' },
          { status: 400 }
        );
      }
    } catch (findError: any) {
      console.error('Error checking existing user:', findError);
      return NextResponse.json(
        { error: 'Database query failed', details: findError.message },
        { status: 500 }
      );
    }

    // Hash password
    let hashedPassword: string;
    try {
      hashedPassword = await bcrypt.hash(password, 12);
    } catch (hashError: any) {
      console.error('Password hashing error:', hashError);
      return NextResponse.json(
        { error: 'Password encryption failed', details: hashError.message },
        { status: 500 }
      );
    }

    // Create user
    try {
      const user = await User.create({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: hashedPassword,
      });

      return NextResponse.json(
        {
          message: 'User created successfully',
          user: {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
          },
        },
        { status: 201 }
      );
    } catch (createError: any) {
      console.error('User creation error:', createError);
      
      // Handle duplicate key error
      if (createError.code === 11000) {
        return NextResponse.json(
          { error: 'User already exists', details: 'An account with this email already exists.' },
          { status: 400 }
        );
      }

      return NextResponse.json(
        {
          error: 'Failed to create user',
          details: createError.message || 'An error occurred while creating your account',
        },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error('Signup error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error.message || 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}




