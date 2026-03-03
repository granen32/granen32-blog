import PortfolioHome from '@/components/portfolio/PortfolioHome';
import { defaultLocale } from '@/i18n/config';

export default function Home() {
  return <PortfolioHome locale={defaultLocale} />;
}
