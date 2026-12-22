import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('search', 'en');

export default function Page() {
  return renderPage('search', 'en');
}
