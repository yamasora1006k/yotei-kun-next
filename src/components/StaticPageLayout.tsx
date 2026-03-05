import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

interface Props {
  children: React.ReactNode;
  withArticleStyles?: boolean;
}

export default function StaticPageLayout({ children, withArticleStyles = false }: Props) {
  return (
    <>
      <SiteHeader />
      <main>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
