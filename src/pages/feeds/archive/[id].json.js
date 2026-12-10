import { archivePosts, feedCompanies, postsOf } from '../../../lib/feeds.js';

export function getStaticPaths() {
  return ['all', ...feedCompanies.filter(company => company.count).map(company => company.id)]
    .map(id => ({ params: { id } }));
}

export function GET({ params }) {
  const posts = params.id === 'all' ? archivePosts : postsOf(params.id);
  return Response.json(posts);
}
