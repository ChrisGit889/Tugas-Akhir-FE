import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  const items = await prisma.item.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });
  return NextResponse.json(items);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, category, quantity } = body;

    const newItem = await prisma.item.create({
      data: {
        name,
        category,
        quantity: Number(quantity),
      },
    });

    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Gagal membuat item" }, { status: 500 });
  }
}