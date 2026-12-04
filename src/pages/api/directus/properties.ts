import type { NextApiRequest, NextApiResponse } from 'next';
import { readCms } from '@/lib/studio/server';
import { localized, publicProperty, PropertyRecord } from '@/lib/studio/model';

const applyQueryFilters = (items: any[], query: NextApiRequest['query']) => {
  const { operation_type, property_type, city, min_price, max_price, featured, limit, id, slug } = query;
  let results = [...items];

  if (id) {
    const requestedId = String(id);
    results = results.filter(
      (item) =>
        String(item.id) === requestedId ||
        String(item.Slug || '').toLowerCase() === requestedId.toLowerCase() ||
        String(item.title_slug || '').toLowerCase() === requestedId.toLowerCase()
    );
  }

  if (slug) {
    const requestedSlug = String(slug).toLowerCase();
    results = results.filter(
      (item) =>
        String(item.Slug || '').toLowerCase() === requestedSlug ||
        String(item.title_slug || '').toLowerCase() === requestedSlug
    );
  }

  if (operation_type) {
    const op = String(operation_type).toLowerCase();
    results = results.filter((item) =>
      (item.Operation_type || []).some((value: string) => String(value).toLowerCase() === op)
    );
  }

  if (property_type) {
    const pt = String(property_type).toLowerCase();
    results = results.filter((item) =>
      (item.Property_type || []).some((value: string) => String(value).toLowerCase() === pt)
    );
  }

  if (city) {
    const cityQuery = String(city).toLowerCase();
    results = results.filter((item) => String(item.City || '').toLowerCase().includes(cityQuery));
  }

  const min = min_price ? Number(min_price) : undefined;
  const max = max_price ? Number(max_price) : undefined;
  if (typeof min === 'number' && !Number.isNaN(min)) {
    results = results.filter((item) => Number(item.Price) >= min);
  }
  if (typeof max === 'number' && !Number.isNaN(max)) {
    results = results.filter((item) => Number(item.Price) <= max);
  }

  if (featured === 'true') {
    results = results.filter((item) => Boolean(item.Featured));
  }

  const limitValue = limit ? Number(limit) : undefined;
  if (limitValue && limitValue > 0) {
    results = results.slice(0, limitValue);
  }

  return results;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({message:'Method not allowed'});
  res.setHeader('Cache-Control', 'no-store');
  try {
    const locale = String(req.query.locale || req.query.lang || 'es');
    const rows: PropertyRecord[] = await readCms('/items/lc_properties?limit=-1&fields=id,published');
    const items = rows.flatMap(row => { const p = localized(row, locale); return p ? [publicProperty(row.id,p)] : []; });
    const filtered = applyQueryFilters(items, req.query);
    if (req.query.id || req.query.slug) return filtered[0] ? res.json(filtered[0]) : res.status(404).json({message:'Property not found'});
    return res.json(filtered);
  } catch { return res.status(503).json({message:'Las propiedades no están disponibles temporalmente.'}); }
}
