import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Temple from '@/models/Temple';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const body = await request.json();
    await connectToDatabase();
    
    const { id } = await params;

    const temple = await Temple.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!temple) {
      return NextResponse.json({ error: 'Temple not found' }, { status: 404 });
    }

    return NextResponse.json(temple);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update temple' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectToDatabase();
    const { id } = await params;
    
    const deletedTemple = await Temple.findByIdAndDelete(id);
    
    if (!deletedTemple) {
      return NextResponse.json({ error: 'Temple not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Temple deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete temple' }, { status: 500 });
  }
}
