import { Op } from 'sequelize';

/**
 * Builds a Sequelize `Op.or` search clause across the given column names.
 */
export function buildSearchWhere(search, fields = []) {
  const term = (search || '').trim();
  if (!term || fields.length === 0) return {};

  const pattern = `%${term}%`;
  return {
    [Op.or]: fields.map((field) => ({ [field]: { [Op.like]: pattern } })),
  };
}

/**
 * Queries a Sequelize model with optional pagination (`page` and `limit` query params).
 * Preserves full-list behavior when pagination params are omitted.
 */
export async function queryPaginated({
  model,
  searchParams,
  where = {},
  order = [['createdAt', 'DESC']],
  dataKey = 'items',
  defaultLimit = 10,
}) {
  const pageParam = searchParams.get('page');
  const limitParam = searchParams.get('limit');

  if (!pageParam && !limitParam) {
    const rows = await model.findAll({ where, order });
    return {
      [dataKey]: rows,
      total: rows.length,
      page: 1,
      limit: rows.length || defaultLimit,
      totalPages: 1,
    };
  }

  const limit = Math.min(Math.max(parseInt(limitParam || String(defaultLimit), 10) || defaultLimit, 1), 100);
  const requestedPage = Math.max(parseInt(pageParam || '1', 10) || 1, 1);

  const { count, rows } = await model.findAndCountAll({
    where,
    order,
    limit,
    offset: (requestedPage - 1) * limit,
  });

  const totalPages = Math.max(Math.ceil(count / limit), 1);

  return {
    [dataKey]: rows,
    total: count,
    page: Math.min(requestedPage, totalPages),
    limit,
    totalPages,
  };
}
