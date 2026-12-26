import { NextResponse } from 'next/server';
import { Op } from 'sequelize';
import { Blog } from '@/lib/models';
import { deletePhysicalFiles } from '@/lib/utils/fileStorage';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      const blog = await Blog.findByPk(id);
      if (!blog) {
        return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
      }
      return NextResponse.json({ blog });
    }

    const pageParam = searchParams.get('page');
    const limitParam = searchParams.get('limit');
    const search = (searchParams.get('search') || '').trim();
    const status = (searchParams.get('status') || '').trim();
    const author = (searchParams.get('author') || '').trim();

    const where = {};

    if (search) {
      const pattern = `%${search}%`;
      where[Op.or] = [
        { title: { [Op.like]: pattern } },
        { slug: { [Op.like]: pattern } },
        { excerpt: { [Op.like]: pattern } },
      ];
    }

    if (status === 'published') {
      where.is_published = true;
    } else if (status === 'draft') {
      where.is_published = false;
    }

    if (author && author !== 'all') {
      where.author_slug = author;
    }

    // Return full list when pagination params are omitted for backward compatibility
    if (!pageParam && !limitParam) {
      const data = await Blog.findAll({ where, order: [['createdAt', 'DESC']] });
      return NextResponse.json({
        blogs: data,
        total: data.length,
        page: 1,
        limit: data.length || 10,
        totalPages: 1,
      });
    }

    const limit = Math.min(Math.max(parseInt(limitParam || '10', 10) || 10, 1), 100);
    const requestedPage = Math.max(parseInt(pageParam || '1', 10) || 1, 1);

    const { count, rows } = await Blog.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      limit,
      offset: (requestedPage - 1) * limit,
    });

    const totalPages = Math.max(Math.ceil(count / limit), 1);

    return NextResponse.json({
      blogs: rows,
      total: count,
      page: Math.min(requestedPage, totalPages),
      limit,
      totalPages,
    });
  } catch (error) {
    console.error('Blog Fetch Error:', error);
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}

function normalizeSlug(raw) {
  if (!raw) return '';
  return String(raw)
    .trim()
    .replace(/\?+/g, '')
    .replace(/^\/+|\/+$/g, '');
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (body.slug) {
      body.slug = normalizeSlug(body.slug);
    }
    const blog = await Blog.create(body);
    return NextResponse.json({ success: true, blog });
  } catch(err) {
    console.error('Blog Create Error:', err);
    return NextResponse.json({ 
      error: err.message,
      details: err.errors ? err.errors.map(e => e.message) : null
    }, { status: 400 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;
    if (!id) return NextResponse.json({ error: 'Missing ID' }, { status: 400 });
    if (updateData.slug) {
      updateData.slug = normalizeSlug(updateData.slug);
    }

    const blog = await Blog.findByPk(id);
    if (!blog) return NextResponse.json({ error: 'Blog not found' }, { status: 404 });

    await blog.update(updateData);
    return NextResponse.json({ success: true, blog });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing ID' }, { status: 400 });

    const blog = await Blog.findByPk(id);
    if (!blog) return NextResponse.json({ error: 'Blog not found' }, { status: 404 });

    // Collect all image paths for deletion
    if (blog.image_url) {
      await deletePhysicalFiles(blog.image_url);
    }

    // Destroy the DB record
    await blog.destroy();
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
