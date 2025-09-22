export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
export async function fetchArticles(params: Record<string, any> = {}) {
  const qs = new URLSearchParams(params as any).toString();
  const res = await fetch(`${API_URL}/content?${qs}`);
  if (!res.ok) throw new Error('Failed to fetch articles');
  const data = await res.json();
  return (data?.items || data || []).map((it: any) => ({
    id: it._id || it.guid || it.id,
    title: it.headline || it.title,
    summary: it.abstract || it.summary || it.subtitle || '',
    category: it.section || it.category || 'Tin mới',
    publishedAt: it.firstpublished || it.publishedAt || it.pub_date || it.created,
    cover: it.featured_media || it.image || null,
    slug: it.slug || it._id || it.guid
  }));
}
export async function fetchArticle(slug: string) {
  const res = await fetch(`${API_URL}/content/${slug}`);
  if (!res.ok) throw new Error('Not found');
  return await res.json();
}