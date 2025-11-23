import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';

// POST - Update stock for multiple products
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { updates } = await request.json();

    if (!Array.isArray(updates)) {
      return NextResponse.json(
        { success: false, error: 'Updates must be an array' },
        { status: 400 }
      );
    }

    const results = await Promise.all(
      updates.map(async (item: any) => {
        const { productId, quantity, operation = 'set' } = item;

        const product = await Product.findById(productId);

        if (!product) {
          return { productId, success: false, error: 'Product not found' };
        }

        // Update stock based on operation
        if (operation === 'add') {
          product.stockQuantity += quantity;
        } else if (operation === 'subtract') {
          product.stockQuantity = Math.max(0, product.stockQuantity - quantity);
        } else {
          product.stockQuantity = quantity;
        }

        // Update inStock status
        product.inStock = product.stockQuantity > 0;

        await product.save();

        return {
          productId,
          success: true,
          newStock: product.stockQuantity,
          inStock: product.inStock,
        };
      })
    );

    return NextResponse.json({
      success: true,
      data: results,
      message: 'Stock updated successfully',
    });
  } catch (error: any) {
    console.error('Update stock error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// GET - Get low stock products
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const threshold = parseInt(searchParams.get('threshold') || '10');

    const lowStockProducts = await Product.find({
      stockQuantity: { $lte: threshold, $gt: 0 },
    }).select('name stockQuantity category price');

    const outOfStock = await Product.find({
      stockQuantity: 0,
    }).select('name category price');

    return NextResponse.json({
      success: true,
      data: {
        lowStock: lowStockProducts,
        outOfStock: outOfStock,
        counts: {
          lowStock: lowStockProducts.length,
          outOfStock: outOfStock.length,
        },
      },
    });
  } catch (error: any) {
    console.error('Get stock status error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

