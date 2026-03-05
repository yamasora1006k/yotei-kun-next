import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "@/styles/article.css";

export const metadata: Metadata = {
  title: "調整さんの代わりになる日程調整ツール【登録不要・無料】| よていくん",
  description: "調整さんの代替として使える無料の日程調整ツール「よていくん」。ヒートマップ上でドラッグ操作・Googleカレンダー直接追加など、調整さんにはない機能を登録不要・完全無料で提供。",
  alternates: {
    canonical: "https://yotei-kun.jp/chouseisan-alternative",
  },
  openGraph: {
    title: "調整さんの代わりになる日程調整ツール【登録不要・無料】| よていくん",
    description: "調整さんの代替として使える無料の日程調整ツール。ヒートマップ上でドラッグ操作・Googleカレンダー直接追加など調整さんにはない機能が揃っています。",
    url: "https://yotei-kun.jp/chouseisan-alternative",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>

  <nav className="breadcrumb" aria-label="パンくずリスト">
    <a href="/">ホーム</a>
    <span className="bc-sep">›</span>
    <span>調整さんの代替ツール</span>
  </nav>

  <div className="alt-hero">
    <h1 className="alt-hero-title">調整さんの代わりに<br />使える日程調整ツール</h1>
    <p className="alt-hero-sub"><mark>登録不要・広告なし・無料。</mark>ヒートマップをドラッグするだけで回答でき、決まった日程はGoogleカレンダーにそのまま追加できます。</p>
    <a href="/" className="hero-cta">使ってみる（無料）</a>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">調整さんとよていくん、何が違う？</h2>
    <p className="section-body">基本的な使い方（URLを発行してシェアする）は同じです。よていくんが異なるのは回答の操作感と、日程確定後の動線です。</p>

    <div className="compare-wrap" style={{marginTop:"20px"}}>
      <table className="compare-table">
        <thead>
          <tr>
            <th>機能</th>
            <th className="th-yotei">よていくん</th>
            <th>調整さん</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>完全無料</td>
            <td className="td-yotei">○</td>
            <td>○</td>
          </tr>
          <tr>
            <td>登録不要</td>
            <td className="td-yotei">○</td>
            <td>○</td>
          </tr>
          <tr>
            <td>広告表示</td>
            <td className="td-yotei">なし</td>
            <td>あり（無料版）</td>
          </tr>
          <tr>
            <td>回答操作</td>
            <td className="td-yotei">ヒートマップをドラッグ</td>
            <td>チェックボックスを1つずつ</td>
          </tr>
          <tr>
            <td>Googleカレンダー追加</td>
            <td className="td-yotei">結果画面からワンタップ</td>
            <td>手動でコピー</td>
          </tr>
          <tr>
            <td>ヒートマップ表示</td>
            <td className="td-yotei">○</td>
            <td>○</td>
          </tr>
          <tr>
            <td>コメント機能</td>
            <td className="td-yotei">○</td>
            <td>○</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p className="compare-note">※ 2026年3月時点の情報です。</p>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">ドラッグで回答できる、というのはどういうこと？</h2>
    <p className="section-body">調整さんは日時ごとにチェックボックスを1つずつ選ぶ形式です。よていくんはカレンダー型のヒートマップ上を指でなぞると、<mark>通った範囲が一気に選択されます。</mark>10日分の候補があっても、ドラッグ数回で回答が終わります。</p>
    <p className="section-body" style={{marginTop:"12px"}}>スマホで回答する場合、この差が特に出ます。<mark>小さいチェックボックスを何度もタップするより、なぞる方が早くて確実です。</mark></p>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">使い方は調整さんとほぼ同じ</h2>
    <div className="howto">
      <div className="step">
        <span className="step-num">1</span>
        <div className="step-body">
          <div className="step-title">イベントを作成してURLを発行</div>
          <div className="step-sub">イベント名と候補期間を入力するだけ。登録不要で1分かかりません。</div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">2</span>
        <div className="step-body">
          <div className="step-title">URLをLINEやSlackに貼る</div>
          <div className="step-sub">参加者は名前を入力して<mark>ヒートマップをドラッグするだけ。</mark>登録不要なのでそのまま回答してもらえます。</div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">3</span>
        <div className="step-body">
          <div className="step-title">結果を見てGoogleカレンダーに追加</div>
          <div className="step-sub">全員の回答がヒートマップに集計されます。日程が決まったら<mark>結果画面からカレンダーに直接追加できます。</mark></div>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よくある質問</h2>
    <div className="faq">
      <details className="faq-item">
        <summary className="faq-q">調整さんから乗り換えても使い方は同じですか？</summary>
        <div className="faq-a">ほぼ同じです。URLを発行してシェアし、回答を集める流れは変わりません。回答の操作がドラッグ形式になる点と、結果画面からGoogleカレンダーに追加できる点が異なります。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">調整さんのデータを移行できますか？</summary>
        <div className="faq-a">移行機能はありません。新しいイベントをよていくんで作り直す形になります。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">本当に無料ですか？</summary>
        <div className="faq-a">全機能を無料で使えます。有料プランはなく、広告も表示されません。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">何人まで回答できますか？</summary>
        <div className="faq-a">1イベントあたり200人まで回答できます。</div>
      </details>
    </div>
  </div>

  <div className="final-cta">
    <div className="final-cta-title">よていくんを試してみる</div>
    <div className="final-cta-sub">登録不要・無料。URLを発行してシェアするだけです。</div>
    <a href="/" className="final-cta-btn">日程調整を作る</a>
  </div>

  <div className="related-links section">
    <h2 className="section-h2">関連ページ</h2>
    <div className="related-grid">
      <a href="/schedule-adjustment-tool" className="related-card">
        <div className="related-title">日程調整ツールの使い方</div>
        <div className="related-desc">よていくんの機能・使い方・他ツールとの比較をまとめて解説しています。</div>
      </a>
      <a href="/guide/how-to-schedule" className="related-card">
        <div className="related-title">グループ日程調整ガイド</div>
        <div className="related-desc">幹事向けに、日程調整をスムーズに終わらせるコツと手順を解説しています。</div>
      </a>
      <a href="/usecase/business" className="related-card">
        <div className="related-title">社内MTG・ビジネスでの使い方</div>
        <div className="related-desc">Slack・メールと組み合わせた取引先との打ち合わせ日程調整の方法。</div>
      </a>
      <a href="/blog/schedule-adjustment-tools" className="related-card">
        <div className="related-title">日程調整ツール比較【2026年版】</div>
        <div className="related-desc">無料・登録不要で使えるツールをまとめて比較した記事です。</div>
      </a>
    </div>
  </div>

</main>
      <SiteFooter />
    </>
  );
}
