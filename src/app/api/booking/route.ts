import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import { Resend } from 'resend';

// Resend initialization
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Zod Schema validation for booking POST
const bookingPostSchema = z.object({
  name: z.string().min(2, { message: 'Nama lengkap minimal 2 karakter' }),
  phone: z.string().regex(/^[0-9+]{8,15}$/, { message: 'Nomor telepon tidak valid (8-15 digit)' }),
  email: z.string().email({ message: 'Format alamat email tidak valid' }),
  preferred_date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Tanggal pilihan tidak valid',
  }),
  model: z.string().min(1, { message: 'Model Vespa wajib dipilih' }),
  notes: z.string().optional(),
});

// GET /api/booking - fetch all bookings (Admin CRM)
export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, bookings }, { status: 200 });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal mengambil data booking' },
      { status: 500 }
    );
  }
}

// POST /api/booking - save new test ride booking and send notification email
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request body using Zod
    const parsed = bookingPostSchema.safeParse(body);
    if (!parsed.success) {
      const errorMsg = parsed.error.issues.map((i) => i.message).join(', ');
      return NextResponse.json({ success: false, error: errorMsg }, { status: 400 });
    }

    const { name, phone, email, preferred_date, model, notes } = parsed.data;

    // Save booking to PostgreSQL
    const booking = await prisma.booking.create({
      data: {
        name,
        phone,
        email,
        preferredDate: new Date(preferred_date),
        model,
        notes: notes || '',
        status: 'Pending',
      },
    });

    // Send email notification using Resend
    const formattedDate = new Date(preferred_date).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const emailSubject = `Booking Test Ride Baru — ${name} (${model})`;
    const emailHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 12px; background-color: #F5F2EE;">
        <h2 style="color: #1A1814; font-family: sans-serif; border-bottom: 2px solid #D63A2F; padding-bottom: 10px;">Pengajuan Booking Test Ride Baru</h2>
        <p style="font-size: 14px; color: #1A1814;">Telah masuk pengajuan booking test ride melalui website VESMET Surabaya:</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-top: 15px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 150px; color: #8C8880;">Nama Pengendara</td>
            <td style="padding: 8px 0; color: #1A1814;">: ${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #8C8880;">Nomor WhatsApp</td>
            <td style="padding: 8px 0; color: #1A1814;">: ${phone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #8C8880;">Alamat Email</td>
            <td style="padding: 8px 0; color: #1A1814;">: ${email}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #8C8880;">Model Vespa</td>
            <td style="padding: 8px 0; color: #1A1814;">: <strong>${model}</strong></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #8C8880;">Tanggal Pilihan</td>
            <td style="padding: 8px 0; color: #1A1814;">: ${formattedDate}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #8C8880; vertical-align: top;">Catatan Tambahan</td>
            <td style="padding: 8px 0; color: #1A1814;">: ${notes || '-'}</td>
          </tr>
        </table>
        <div style="margin-top: 25px; padding-top: 15px; border-t: 1px solid #ddd; font-size: 11px; color: #8C8880; text-align: center;">
          <p>Sistem Reservasi Otomatis &bull; VESMET Surabaya</p>
        </div>
      </div>
    `;

    if (resend) {
      try {
        await resend.emails.send({
          from: 'VESMET Notification <onboarding@resend.dev>',
          to: 'sales@vesmet-dealer.com', // In sandbox, this goes to the registered onboarding email
          replyTo: email,
          subject: emailSubject,
          html: emailHtml,
        });
        console.log(`Email successfully sent for booking ID: ${booking.id}`);
      } catch (err) {
        console.error('Resend email sending failed:', err);
      }
    } else {
      console.log('\n--- RESEND OFFLINE MOCK EMAIL ---');
      console.log(`To: sales@vesmet-dealer.com`);
      console.log(`Reply-To: ${email}`);
      console.log(`Subject: ${emailSubject}`);
      console.log(`Content:\n${emailHtml.replace(/<[^>]*>/g, '').trim()}`);
      console.log('----------------------------------\n');
    }

    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal memproses pendaftaran booking' },
      { status: 500 }
    );
  }
}

// PATCH /api/booking - update booking status (Admin CRM)
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: 'ID dan status wajib diisi' },
        { status: 400 }
      );
    }

    if (status !== 'Pending' && status !== 'Dihubungi' && status !== 'Selesai') {
      return NextResponse.json(
        { success: false, error: 'Status booking tidak valid' },
        { status: 400 }
      );
    }

    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ success: true, booking: updatedBooking }, { status: 200 });
  } catch (error) {
    console.error('Error updating booking status:', error);
    return NextResponse.json(
      { success: false, error: 'Gagal memperbarui status booking' },
      { status: 500 }
    );
  }
}
