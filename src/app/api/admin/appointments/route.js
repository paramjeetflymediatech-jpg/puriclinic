import { NextResponse } from 'next/server';
import { Appointment } from '@/lib/models';
import { buildSearchWhere, queryPaginated } from '@/lib/utils/pagination';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const status = (searchParams.get('status') || '').trim();

    const where = buildSearchWhere(search, ['name', 'phone', 'email', 'service', 'message']);
    if (status && status !== 'all') {
      where.status = status;
    }

    const payload = await queryPaginated({
      model: Appointment,
      searchParams,
      where,
      dataKey: 'appointments',
      defaultLimit: 10,
    });

    return NextResponse.json(payload);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return NextResponse.json({ error: 'Failed to fetch appointments' }, { status: 500 });
  }
}
