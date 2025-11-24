import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; 
  const itemId = parseInt(id);
    const item = await prisma.item.findUnique({
    where: { id: itemId },
  });

  if (!item) {
    return NextResponse.json({ message: "Item not found" }, { status: 404 });
  }

  return NextResponse.json(item);
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const itemId = parseInt(id);
    
    await prisma.item.delete({
      where: { id: itemId },
    });

    return NextResponse.json({ message: "Item deleted successfully" });
  } catch (error) {
    return NextResponse.json({ message: "Error deleting item" }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const itemId = parseInt(id); 
    const body = await request.json();
    const { name, category, quantity } = body;
    const updatedItem = await prisma.item.update({
      where: { id: itemId },
      data: {
        name,
        category,
        quantity: Number(quantity),
      },
    });

    return NextResponse.json(updatedItem);
  } catch (error) {
    return NextResponse.json({ message: "Error updating item" }, { status: 500 });
  }
}