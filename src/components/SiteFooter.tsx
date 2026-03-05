import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav className="site-footer-nav">
        <Link href="/" className="sfn-link">ホーム</Link>
        <span className="sfn-sep">|</span>
        <Link href="/about" className="sfn-link">よていくんとは？</Link>
        <span className="sfn-sep">|</span>
        <Link href="/schedule-adjustment-tool" className="sfn-link">日程調整ツール</Link>
        <span className="sfn-sep">|</span>
        <Link href="/chouseisan-alternative" className="sfn-link">調整さんの代替</Link>
        <span className="sfn-sep">|</span>
        <Link href="/guide/how-to-schedule" className="sfn-link">日程調整の方法</Link>
        <span className="sfn-sep">|</span>
        <Link href="/usecase" className="sfn-link">活用シーン</Link>
        <span className="sfn-sep">|</span>
        <Link href="/blog" className="sfn-link">ブログ</Link>
        <span className="sfn-sep">|</span>
        <Link href="/privacy" className="sfn-link">プライバシーポリシー</Link>
      </nav>
      <p className="site-footer-copy">© 2025 よていくん</p>
    </footer>
  );
}
