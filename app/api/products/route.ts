import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';

export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || 'createdAt';
    const order = searchParams.get('order') === 'asc' ? 1 : -1;
    const limit = parseInt(searchParams.get('limit') || '20');
    const page = parseInt(searchParams.get('page') || '1');

    let query: any = {};
    const orConditions: any[] = [];

    // Handle category filter - check both category and categoryName fields
    if (category && category !== 'all' && category !== 'All') {
      orConditions.push(
        { category: category },
        { categoryName: category }
      );
    }

    // Handle search - use regex for better compatibility
    if (search) {
      const searchConditions = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
      
      if (orConditions.length > 0) {
        // If category filter exists, combine with search using $and
        query.$and = [
          { $or: orConditions },
          { $or: searchConditions }
        ];
      } else {
        query.$or = searchConditions;
      }
    } else if (orConditions.length > 0) {
      // Only category filter
      query.$or = orConditions;
    }

    const skip = (page - 1) * limit;

    // Build sort object - ensure valid field
    const sortField = sort || 'createdAt';
    const sortObj: any = {};
    sortObj[sortField] = order;

    const products = await Product.find(query)
      .sort(sortObj)
      .limit(limit)
      .skip(skip)
      .lean();

    const total = await Product.countDocuments(query);

    console.log(`Fetched ${products.length} products (total: ${total})`);

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch products',
      details: error.message 
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const data = await request.json();

    const product = await Product.create(data);

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}




