import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "ブログ | よていくん - 日程調整ツール",
  description: "よていくんのブログ。日程調整ツールの比較・LINEでの日程調整方法・調整さんの代替など、日程調整に役立つ記事をまとめています。",
  alternates: {
    canonical: "https://yotei-kun.jp/blog",
  },
  openGraph: {
    title: "ブログ | よていくん - 日程調整ツール",
    description: "日程調整ツールの比較・LINEでの日程調整方法・調整さんの代替など、日程調整に役立つ記事をまとめています。",
    url: "https://yotei-kun.jp/blog",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
  <div className="index-hero">
    <div className="index-hero-label">Blog</div>
    <h1 className="index-hero-title">ブログ</h1>
    <p className="index-hero-sub">日程調整に役立つ情報をまとめています。</p>
  </div>

  <div className="index-body">
    <div className="index-section-label">Articles</div>
    <div className="card-grid">

      <a href="/blog/schedule-adjustment-tools" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80&auto=format&fit=crop" alt="日程調整ツール比較" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">比較・選び方</span>
          <div className="article-card-title">日程調整ツール比較【2026年版】登録不要・無料で使えるおすすめ5選</div>
          <div className="article-card-desc">無料で使える日程調整ツールを5つ比較。登録不要・LINEから回答できる・ヒートマップで集計など、選び方のポイントを解説します。</div>
          <div className="article-card-meta">2026.03.05</div>
        </div>
      </a>

      <a href="/blog/schedule-line" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80&auto=format&fit=crop" alt="LINEで日程調整" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">使い方</span>
          <div className="article-card-title">LINEで日程調整する方法【2026年版】グループ・友達・サークルで使えるコツ</div>
          <div className="article-card-desc">LINEでの日程調整をスムーズに終わらせるコツ。よていくんを使ったLINE日程調整の手順とよくある失敗を解説。</div>
          <div className="article-card-meta">2026.03.05</div>
        </div>
      </a>

      <a href="/blog/chouseisan-alternative" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=80&auto=format&fit=crop" alt="調整さんの代替ツール" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">比較・選び方</span>
          <div className="article-card-title">調整さんの代わりになるツール5選【2026年版】無料・広告なし・登録不要</div>
          <div className="article-card-desc">調整さんの代替ツールを5つ比較。広告なし・登録不要・ヒートマップ機能などの観点からおすすめを紹介します。</div>
          <div className="article-card-meta">2026.03.05</div>
        </div>
      </a>

      <a href="/chouseisan-alternative" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80&auto=format&fit=crop" alt="調整さんの代替" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">比較・選び方</span>
          <div className="article-card-title">調整さんの代替ツール比較｜よていくんとの違いを徹底解説</div>
          <div className="article-card-desc">調整さんとよていくんを機能・広告・ヒートマップ・操作感で比較。乗り換えを検討している方向けに詳しく解説します。</div>
          <div className="article-card-meta">2026.03.05</div>
        </div>
      </a>

      <a href="/tools/schedule-adjustment" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80&auto=format&fit=crop" alt="日程調整ツール一覧" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">ツール紹介</span>
          <div className="article-card-title">日程調整ツール【無料・登録不要・LINEで使える】機能まとめ</div>
          <div className="article-card-desc">よていくんの機能をまとめて紹介。登録不要・無料・LINEから回答できる・ヒートマップ集計など、選び方のポイントも解説。</div>
          <div className="article-card-meta">2026.03.05</div>
        </div>
      </a>

      <a href="/blog/chouseisan-problems" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1586892477838-2b96e85e0f96?w=600&q=80&auto=format&fit=crop" alt="調整さんが使いにくい理由" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">比較・選び方</span>
          <div className="article-card-title">調整さんが使いにくい5つの理由と、乗り換えるべきツールの選び方</div>
          <div className="article-card-desc">調整さんの広告・重さ・ヒートマップなしなど5つの不満を解説。代替ツールの選び方と比較もまとめています。</div>
          <div className="article-card-meta">2026.03.05</div>
        </div>
      </a>

      <a href="/blog/chouseisan-no-registration" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=80&auto=format&fit=crop" alt="調整さん登録なし" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">使い方</span>
          <div className="article-card-title">調整さんを登録なしで使う方法と、もっと手軽な代替ツール【2026年版】</div>
          <div className="article-card-desc">調整さんは登録不要で使えます。ただしURLを失うと編集できません。登録なしでより使いやすいツールも紹介。</div>
          <div className="article-card-meta">2026.03.05</div>
        </div>
      </a>

      <a href="/blog/kanji-schedule-tips" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&q=80&auto=format&fit=crop" alt="幹事の日程調整コツ" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">コツ・ノウハウ</span>
          <div className="article-card-title">幹事が楽になる日程調整の方法とコツ【2026年版】</div>
          <div className="article-card-desc">LINEで「いつ空いてる？」と聞くのをやめるだけで返信率が激変。幹事の日程調整を10分で終わらせるコツを解説。</div>
          <div className="article-card-meta">2026.03.05</div>
        </div>
      </a>

      <a href="/blog/no-reply-schedule" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80&auto=format&fit=crop" alt="日程調整の返信が来ない" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">コツ・ノウハウ</span>
          <div className="article-card-title">日程調整の返信が来ない原因と、催促せずにまとめるコツ</div>
          <div className="article-card-desc">返信が来ない原因は「回答コストの高さ」。URLひとつで解決する方法と、催促テンプレートを紹介します。</div>
          <div className="article-card-meta">2026.03.05</div>
        </div>
      </a>

      <a href="/blog/attendance-check-tool" className="article-card">
        <div className="article-card-thumb"><img src="https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600&q=80&auto=format&fit=crop" alt="出欠確認ツール無料" loading="lazy" /></div>
        <div className="article-card-body">
          <span className="article-card-tag">ツール紹介</span>
          <div className="article-card-title">出欠確認ツール【無料・登録不要】LINEで使えるおすすめ比較【2026年版】</div>
          <div className="article-card-desc">無料・登録不要でLINEから使える出欠確認ツールを比較。よていくん・調整さん・Googleフォームなどを機能で比較します。</div>
          <div className="article-card-meta">2026.03.05</div>
        </div>
      </a>

    </div>

    <div className="related-links" style={{marginTop:"0"}}>
      <h2 className="section-h2">関連ページ</h2>
      <div className="related-grid">
        <a href="/usecase" className="related-card">
          <div className="related-title">ユースケース一覧</div>
          <div className="related-desc">飲み会・サークル・社内MTGなど、シーン別の使い方をまとめています。</div>
        </a>
        <a href="/schedule-adjustment-tool" className="related-card">
          <div className="related-title">日程調整ツールの詳細</div>
          <div className="related-desc">よていくんの機能・使い方・他ツールとの比較を詳しく解説しています。</div>
        </a>
        <a href="/guide/how-to-schedule" className="related-card">
          <div className="related-title">使い方ガイド</div>
          <div className="related-desc">日程調整をスムーズに終わらせるコツと手順を解説しています。</div>
        </a>
        <a href="/tools/schedule-adjustment" className="related-card">
          <div className="related-title">日程調整ツール一覧</div>
          <div className="related-desc">登録不要・無料で使える日程調整ツールの機能をまとめています。</div>
        </a>
      </div>
    </div>
  </div>
</main>
      <SiteFooter />
    </>
  );
}
