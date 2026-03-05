'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function SiteHeader() {
  useEffect(() => {
    // ハンバーガーメニューのJS
    function toggleHb() {
      const btn = document.getElementById('hb-btn');
      const menu = document.getElementById('hb-menu');
      const overlay = document.getElementById('hb-overlay');
      if (!btn || !menu || !overlay) return;
      const isOpen = menu.classList.contains('open');
      if (isOpen) {
        btn.classList.remove('open');
        menu.classList.remove('open');
        overlay.classList.remove('open');
      } else {
        btn.classList.add('open');
        menu.classList.add('open');
        overlay.classList.add('open');
      }
    }
    function closeHb() {
      const btn = document.getElementById('hb-btn');
      const menu = document.getElementById('hb-menu');
      const overlay = document.getElementById('hb-overlay');
      btn?.classList.remove('open');
      menu?.classList.remove('open');
      overlay?.classList.remove('open');
    }

    const btn = document.getElementById('hb-btn');
    const overlay = document.getElementById('hb-overlay');
    const closeBtn = document.getElementById('hb-close');

    btn?.addEventListener('click', toggleHb);
    overlay?.addEventListener('click', closeHb);
    closeBtn?.addEventListener('click', closeHb);

    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeHb(); };
    document.addEventListener('keydown', handleKey);

    return () => {
      btn?.removeEventListener('click', toggleHb);
      overlay?.removeEventListener('click', closeHb);
      closeBtn?.removeEventListener('click', closeHb);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <>
      <header className="header">
        <Link href="/" className="logo-link">
          <Image src="/assets/icon.png" alt="よていくん" width={32} height={32} className="logo-icon" />
          <div>
            <div className="logo-text">よていくん</div>
            <div className="logo-sub">日程調整ツール</div>
          </div>
        </Link>
        <div className="hb-wrap">
          <button className="hb-btn" id="hb-btn" aria-label="メニューを開く">
            <span></span><span></span><span></span>
          </button>
          <Image className="hb-icon-bounce" src="/assets/icon.png" alt="" width={26} height={26} aria-hidden="true" />
        </div>
      </header>

      <div className="hb-overlay" id="hb-overlay"></div>
      <nav className="hb-menu" id="hb-menu" aria-label="サイトメニュー">
        <div className="hb-menu-inner">
          <div className="hb-menu-top">
            <span className="hb-menu-title">MENU</span>
            <button className="hb-close" id="hb-close" aria-label="閉じる">✕</button>
          </div>
          <ul className="hb-nav">
            <li><Link href="/" className="hb-nav-link">ホーム</Link></li>
            <li><Link href="/about" className="hb-nav-link">よていくんとは？</Link></li>
            <li><div className="hb-nav-divider"></div></li>
            <li><Link href="/schedule-adjustment-tool" className="hb-nav-link">日程調整ツール</Link></li>
            <li><Link href="/chouseisan-alternative" className="hb-nav-link">調整さんの代替</Link></li>
            <li><Link href="/guide/how-to-schedule" className="hb-nav-link">日程調整の方法</Link></li>
            <li><div className="hb-nav-divider"></div></li>
            <li><Link href="/usecase" className="hb-nav-link">活用シーン</Link></li>
            <li><Link href="/blog" className="hb-nav-link hb-nav-muted">ブログ</Link></li>
            <li><div className="hb-nav-divider"></div></li>
            <li><Link href="/privacy" className="hb-nav-link hb-nav-muted">プライバシーポリシー</Link></li>
          </ul>
        </div>
      </nav>
    </>
  );
}
