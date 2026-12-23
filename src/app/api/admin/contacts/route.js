import { NextResponse } from 'next/server';
import { Contact } from '@/lib/models';
import { buildSearchWhere, queryPaginated } from '@/lib/utils/pagination';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const where = buildSearchWhere(search, ['name', 'phone', 'email', 'message']);

    const payload = await queryPaginated({
      model: Contact,
      searchParams,
      where,
      dataKey: 'contacts',
      defaultLimit: 9,
    });

    return NextResponse.json(payload);
  } catch (error) {
    console.error('Error fetching contacts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch contact inquiries.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing ID' }, { status: 400 });
    }

    const contact = await Contact.findByPk(id);
    if (!contact) {
      return NextResponse.json({ error: 'Contact not found' }, { status: 404 });
    }

    await contact.destroy();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting contact:', error);
    return NextResponse.json(
      { error: 'Failed to delete contact inquiry.' },
      { status: 500 }
    );
  }
}
