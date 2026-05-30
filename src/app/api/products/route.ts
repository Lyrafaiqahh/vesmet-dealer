import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/products - fetch all products
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { name: 'asc' },
    });
    return NextResponse.json({ success: true, products }, { status: 200 });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal mengambil data produk' },
      { status: 500 }
    );
  }
}

// POST /api/products - create a new product (Admin)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      price,
      category,
      colorName,
      colorHex,
      image,
      year,
      engine,
      capacity,
      transmission,
      tagline,
      description,
      specs,
    } = body;

    // Validation
    if (!name || !price || !category || !colorName || !colorHex) {
      return NextResponse.json(
        { success: false, error: 'Nama, harga, kategori, nama warna, dan hex warna wajib diisi' },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        category,
        colorName,
        colorHex,
        image: image || '',
        year: year || '2025',
        engine: engine || '',
        capacity: capacity || '',
        transmission: transmission || '',
        tagline: tagline || '',
        description: description || '',
        specs: specs || {},
      },
    });

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal menambahkan produk baru' },
      { status: 500 }
    );
  }
}

// PUT /api/products - update an existing product (Admin)
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const {
      id,
      name,
      price,
      category,
      colorName,
      colorHex,
      image,
      year,
      engine,
      capacity,
      transmission,
      tagline,
      description,
      specs,
    } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'ID produk wajib disertakan' },
        { status: 400 }
      );
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        price: price !== undefined ? Number(price) : undefined,
        category,
        colorName,
        colorHex,
        image,
        year,
        engine,
        capacity,
        transmission,
        tagline,
        description,
        specs,
      },
    });

    return NextResponse.json({ success: true, product }, { status: 200 });
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal memperbarui data produk' },
      { status: 500 }
    );
  }
}

// DELETE /api/products - delete a product (Admin)
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'ID produk wajib disertakan' },
        { status: 400 }
      );
    }

    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Produk berhasil dihapus' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal menghapus produk' },
      { status: 500 }
    );
  }
}
