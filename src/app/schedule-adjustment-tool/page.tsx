import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "無料の日程調整ツール | 登録不要・広告なし | よていくん",
  description: "登録不要・完全無料の日程調整ツール「よていくん」。ヒートマップ上のドラッグ操作で日程回答が数秒で完了。Googleカレンダー直接追加にも対応。飲み会・社内MTG・サークル活動の日程調整に。",
  alternates: {
    canonical: "https://yotei-kun.jp/schedule-adjustment-tool",
  },
  openGraph: {
    title: "無料の日程調整ツール | 登録不要・広告なし | よていくん",
    description: "登録不要・完全無料の日程調整ツール。ヒートマップドラッグで回答・Googleカレンダー直接追加対応。",
    url: "https://yotei-kun.jp/schedule-adjustment-tool",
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
    <span>日程調整ツール</span>
  </nav>

  <div className="alt-hero">
    <h1 className="alt-hero-title">グループの日程調整を<br />URLひとつで。</h1>
    <p className="alt-hero-sub">よていくんは<mark>登録不要・無料</mark>の日程調整ツールです。URLを発行してLINEやSlackに貼るだけで、全員の都合をヒートマップで確認できます。</p>
    <a href="/" className="hero-cta">日程調整を作る（無料）</a>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よていくんでできること</h2>
    <p className="section-body">複数人の都合を一度に収集できるツールです。URLを発行してグループに送るだけで、参加者がそれぞれ空いている時間帯をヒートマップ上でドラッグして回答します。全員の回答がリアルタイムで集計され、<mark>どの時間帯に都合がつく人が多いかが色の濃さで一目でわかります。</mark></p>
    <p className="section-body" style={{marginTop:"12px"}}>日程が確定したら、結果画面から<mark>Googleカレンダーに直接追加することもできます。</mark></p>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よく使われる場面</h2>
    <div className="use-grid">
      <div className="use-item">
        <div className="use-name">飲み会・ご飯の約束</div>
        <div className="use-desc">幹事がURLをLINEグループに送ると、みんなが都合の良い日を選んで回答してくれます。</div>
      </div>
      <div className="use-item">
        <div className="use-name">社内ミーティング</div>
        <div className="use-desc">Slackにリンクを貼るだけで日程調整が始まります。決まったらGoogleカレンダーにそのまま追加できます。</div>
      </div>
      <div className="use-item">
        <div className="use-name">サークル・部活の練習日</div>
        <div className="use-desc">人数が多くても全員の回答をヒートマップで一覧できるので、最多都合日がすぐわかります。</div>
      </div>
      <div className="use-item">
        <div className="use-name">勉強会・オンラインイベント</div>
        <div className="use-desc">回答者はアカウント不要。<mark>名前を入力してドラッグするだけ</mark>なので、ハードルが低くて回答が集まりやすいです。</div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">使い方</h2>
    <div className="howto">
      <div className="step">
        <span className="step-num">1</span>
        <div className="step-body">
          <div className="step-title">イベントを作成してURLを発行</div>
          <div className="step-sub">イベント名と候補期間を入力します。アカウント登録は不要です。</div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">2</span>
        <div className="step-body">
          <div className="step-title">URLをLINEやSlackに送る</div>
          <div className="step-sub">参加者はURLを開いて名前を入れ、<mark>都合のいい日時をドラッグするだけです。</mark></div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">3</span>
        <div className="step-body">
          <div className="step-title">ヒートマップで結果を確認</div>
          <div className="step-sub">全員の回答が集計されます。決まった日程はGoogleカレンダーに直接追加できます。</div>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">他のツールとの比較</h2>
    <div className="compare-wrap">
      <table className="compare-table">
        <thead>
          <tr>
            <th>機能</th>
            <th className="th-yotei">よていくん</th>
            <th>調整さん</th>
            <th>doodle</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>料金</td>
            <td className="td-yotei">無料</td>
            <td>無料（広告あり）</td>
            <td>有料プランあり</td>
          </tr>
          <tr>
            <td>登録</td>
            <td className="td-yotei">不要</td>
            <td>不要</td>
            <td>一部必要</td>
          </tr>
          <tr>
            <td>回答操作</td>
            <td className="td-yotei">ヒートマップをドラッグ</td>
            <td>チェックボックス</td>
            <td>チェックボックス</td>
          </tr>
          <tr>
            <td>カレンダー連携</td>
            <td className="td-yotei">Googleカレンダーに直接追加</td>
            <td>なし</td>
            <td>あり（有料）</td>
          </tr>
          <tr>
            <td>日本語</td>
            <td className="td-yotei">○</td>
            <td>○</td>
            <td>○</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p className="compare-note">※ 2026年3月時点の情報です。</p>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よくある質問</h2>
    <div className="faq">
      <details className="faq-item">
        <summary className="faq-q">参加者もアカウント登録が必要ですか？</summary>
        <div className="faq-a">不要です。URLを開いて名前を入力し、ヒートマップをドラッグするだけで回答できます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">何人まで回答できますか？</summary>
        <div className="faq-a">1イベントあたり200人まで回答できます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">LINEから回答できますか？</summary>
        <div className="faq-a">できます。LINEのトークにURLを貼ると、受け取った人はそのままタップして回答できます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">Googleカレンダーへの追加はどうやるのですか？</summary>
        <div className="faq-a">結果画面にカレンダー追加ボタンがあります。タップするとイベント名と日時が入力済みの状態でGoogleカレンダーの追加画面が開きます。</div>
      </details>
    </div>
  </div>

  <div className="final-cta">
    <div className="final-cta-title">よていくんで日程調整してみる</div>
    <div className="final-cta-sub">登録不要・無料。URLを発行してシェアするだけです。</div>
    <a href="/" className="final-cta-btn">日程調整を作る</a>
  </div>

  <div className="related-links section">
    <h2 className="section-h2">関連ページ</h2>
    <div className="related-grid">
      <a href="/chouseisan-alternative" className="related-card">
        <div className="related-title">調整さんの代わりに使えるツール</div>
        <div className="related-desc">調整さんとよていくんを機能・操作感・広告の有無で比較しています。</div>
      </a>
      <a href="/guide/how-to-schedule" className="related-card">
        <div className="related-title">グループ日程調整ガイド</div>
        <div className="related-desc">幹事向けに、日程調整をスムーズに終わらせるコツと手順を解説しています。</div>
      </a>
      <a href="/usecase/circle" className="related-card">
        <div className="related-title">サークル・部活での使い方</div>
        <div className="related-desc">LINEグループで部員全員の都合を素早く集める方法を解説しています。</div>
      </a>
      <a href="/blog/schedule-line" className="related-card">
        <div className="related-title">LINEで日程調整する方法</div>
        <div className="related-desc">LINEグループでの日程調整をスムーズにするコツをまとめた記事です。</div>
      </a>
    </div>
  </div>

</main>
      <SiteFooter />
    </>
  );
}
