import PortfolioHome from '@/components/portfolio/PortfolioHome';
import { type Locale } from '@/i18n/config';

type HomePageProps = {
  params: {
    locale: Locale;
  };
};

export default function HomePage({ params: { locale } }: HomePageProps) {
  return <PortfolioHome locale={locale} />;
}
