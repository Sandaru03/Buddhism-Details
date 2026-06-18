import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Temple from '@/models/Temple';

export async function GET() {
  try {
    await connectToDatabase();
    const temples = await Temple.find({}).sort({ createdAt: -1 });
    return NextResponse.json(temples);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch temples' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    await connectToDatabase();
    
    const temple = await Temple.create(body);
    return NextResponse.json(temple, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create temple' }, { status: 500 });
  }
}
