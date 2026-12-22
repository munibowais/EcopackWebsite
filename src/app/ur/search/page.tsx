import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('search', 'ur');

export default function Page() {
  return renderPage('search', 'ur');
}
