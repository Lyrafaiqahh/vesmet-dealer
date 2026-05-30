import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/testimonials - fetch all approved testimonials
export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { isApproved: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, testimonials }, { status: 200 });
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal mengambil data testimoni' },
      { status: 500 }
    );
  }
}
