import { NextResponse } from 'next/server';
import { SuccessStory } from '@/lib/models';
import { deletePhysicalFiles } from '@/lib/utils/fileStorage';
import { buildSearchWhere, queryPaginated } from '@/lib/utils/pagination';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const category = (searchParams.get('category') || '').trim();
    const mediaType = (searchParams.get('media_type') || '').trim();

    const where = buildSearchWhere(search, ['title', 'category']);
    if (category && category !== 'all') {
      where.category = category;
    }
    if (mediaType && mediaType !== 'all') {
      where.media_type = mediaType;
    }

    const payload = await queryPaginated({
      model: SuccessStory,
      searchParams,
      where,
      dataKey: 'successStories',
      defaultLimit: 10,
    });

    return NextResponse.json(payload);
  } catch (error) {
    console.error('Error fetching success stories:', error);
    return NextResponse.json({ error: 'Failed to fetch success stories' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const story = await SuccessStory.create(body);
    return NextResponse.json({ success: true, successStory: story });
  } catch(err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;
    if (!id) return NextResponse.json({ error: 'Missing ID' }, { status: 400 });

    const story = await SuccessStory.findByPk(id);
    if (!story) return NextResponse.json({ error: 'Story not found' }, { status: 404 });

    await story.update(updateData);
    return NextResponse.json({ success: true, successStory: story });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing ID' }, { status: 400 });

    const story = await SuccessStory.findByPk(id);
    if (!story) return NextResponse.json({ error: 'Story not found' }, { status: 404 });

    // Collect all media paths for deletion
    const filesToDelete = [];
    if (story.image_url) filesToDelete.push(story.image_url);
    if (story.video_url) filesToDelete.push(story.video_url);

    // Physically delete the files
    await deletePhysicalFiles(filesToDelete);

    // Destroy the DB record
    await story.destroy();
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
