import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';

export async function POST(request: NextRequest) {
  try {
    const orderData = await request.json();

    await connectDB();

    const order = await Order.create(orderData);

    return NextResponse.json({
      success: true,
      orderId: order._id.toString(),
      message: 'Order created successfully',
    });
  } catch (error: any) {
    console.error('Create order error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to create order',
      },
      { status: 500 }
    );
  }
}

