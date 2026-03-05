import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "ユースケース | よていくん - 日程調整ツール",
  description: "よていくんのユースケース一覧。飲み会・懇親会・サークル・部活・社内MTGなど、シーン別の日程調整の使い方をまとめています。",
  alternates: {
    canonical: "https://yotei-kun.jp/usecase",
  },
  openGraph: {
    title: "ユースケース | よていくん - 日程調整ツール",
    description: "飲み会・懇親会・サークル・部活・社内MTGなど、シーン別の日程調整の使い方をまとめています。",
    url: "https://yotei-kun.jp/usecase",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
  <div className="index-hero">
    <div className="index-hero-label">Use Cases</div>
    <h1 className="index-hero-title">ユースケース</h1>
    <p className="index-hero-sub">よていくんはどんなシーンで使えますか？<br />シーン別の使い方をまとめました。</p>
  </div>

  <div className="index-body">
    <div className="index-section-label">Scenes</div>
    <div className="card-grid">

      <a href="/usecase/event" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&q=80&auto=format&fit=crop" alt="飲み会・懇親会の日程調整" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">飲み会・懇親会</span>
          <div className="article-card-title">飲み会・懇親会の日程調整を、幹事が5分で終わらせる方法</div>
          <div className="article-card-desc">LINEにURLをひとつ貼るだけ。全員の都合が自動集計されるので幹事の手間がゼロになります。</div>
        </div>
      </a>

      <a href="/usecase/circle" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80&auto=format&fit=crop" alt="サークル・部活の日程調整" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">サークル・部活</span>
          <div className="article-card-title">サークル・部活の日程調整を、LINEひとつで終わらせる</div>
          <div className="article-card-desc">部員が増えても、LINEグループにURLをひとつ貼るだけ。全員の都合をヒートマップで一度に集められます。</div>
        </div>
      </a>

      <a href="/usecase/business" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80&auto=format&fit=crop" alt="社内MTG・ビジネスの日程調整" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">社内MTG・ビジネス</span>
          <div className="article-card-title">社内MTG・取引先の日程調整をSlack一本で終わらせる方法</div>
          <div className="article-card-desc">URLをSlackに貼るだけ。相手の登録不要で全員の都合がヒートマップに集計。メールの往復ゼロで完結します。</div>
        </div>
      </a>

    </div>

    <div className="usecase-cta">
      <div className="usecase-cta-title">どのシーンでもすぐ使えます</div>
      <div className="usecase-cta-sub">登録不要・無料。URLを発行してシェアするだけで<br />全員の都合がヒートマップに自動集計されます。</div>
      <a href="/" className="hero-cta" style={{display:"inline-block"}}>日程調整を作る（無料）</a>
    </div>

    <div className="related-links" style={{marginTop:"48px"}}>
      <h2 className="section-h2">関連ページ</h2>
      <div className="related-grid">
        <a href="/blog" className="related-card">
          <div className="related-title">ブログ一覧</div>
          <div className="related-desc">日程調整ツールの比較・使い方など、役立つ記事をまとめています。</div>
        </a>
        <a href="/schedule-adjustment-tool" className="related-card">
          <div className="related-title">日程調整ツールの詳細</div>
          <div className="related-desc">よていくんの機能・使い方・他ツールとの比較を詳しく解説しています。</div>
        </a>
        <a href="/guide/how-to-schedule" className="related-card">
          <div className="related-title">使い方ガイド</div>
          <div className="related-desc">日程調整をスムーズに終わらせるコツと手順を解説しています。</div>
        </a>
        <a href="/chouseisan-alternative" className="related-card">
          <div className="related-title">調整さんの代わりに使えるツール</div>
          <div className="related-desc">調整さんとよていくんの機能・操作感を比較しています。</div>
        </a>
      </div>
    </div>
  </div>
</main>
      <SiteFooter />
    </>
  );
}
