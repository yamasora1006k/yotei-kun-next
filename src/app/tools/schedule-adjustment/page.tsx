import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "日程調整ツール【無料・登録不要・LINEで使える】| よていくん",
  description: "登録不要・無料で使える日程調整ツール「よていくん」。URLを発行してLINEに貼るだけで全員の都合をヒートマップに自動集計。スマホから30秒で回答できます。",
  alternates: {
    canonical: "https://yotei-kun.jp/tools/schedule-adjustment",
  },
  openGraph: {
    title: "日程調整ツール【無料・登録不要・LINEで使える】| よていくん",
    description: "登録不要・無料で使える日程調整ツール「よていくん」。URLを発行してLINEに貼るだけで全員の都合をヒートマップに自動集計。スマホから30秒で回答できます。",
    url: "https://yotei-kun.jp/tools/schedule-adjustment",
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
    <h1 className="alt-hero-title">日程調整ツール<br />【無料・登録不要・LINEで使える】</h1>
    <p className="alt-hero-sub">URLを発行してLINEに貼るだけ。<mark>全員の都合がヒートマップに自動集計されるので、個別に聞いて回る手間がゼロになります。</mark>アカウント登録不要・スマホ対応・完全無料。</p>
    <a href="/" className="hero-cta">日程調整を作る（無料）</a>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">日程調整ツールとは</h2>
    <p className="section-body">日程調整ツールとは、複数の人の都合のいい日程を一度にまとめて収集・集計できるWebサービスです。主催者がURLを発行して参加者に送ると、参加者はURLを開いて都合のいい日を入力するだけで全員の回答が自動で集計されます。</p>
    <p className="section-body">LINEやメールで個別に「○日どうですか？」とやり取りする手間が不要になり、幹事・主催者の負担を大幅に減らせます。飲み会・サークル・社内MTG・取引先との打ち合わせなど、あらゆるシーンで活用されています。</p>

    <div style={{marginTop:"20px", display:"flex", flexDirection:"column", gap:"12px"}}>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>個別にやり取りする手間がなくなる</div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>主催者はURLを1回発行してシェアするだけ。参加者は届いたURLを開いて都合を入力するだけで、全員分の回答がひとつの画面に自動でまとまります。</div>
      </div>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>全員の都合をヒートマップで可視化</div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>よていくんのヒートマップは、参加できる人が多い日時ほど色が濃くなります。何人分の回答が集まっても、最適な日程がひと目でわかります。</div>
      </div>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>登録不要・スマホから30秒で回答</div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>よていくんは参加者側もアカウント登録なしで使えます。LINEからURLをタップし、名前を入力してヒートマップをなぞるだけで回答が完了します。</div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よていくんの主な機能</h2>
    <p className="section-body">よていくんは<a href="/schedule-adjustment-tool">日程調整ツール</a>として、グループでのスケジュール調整に必要な機能をシンプルにまとめています。</p>

    <div className="compare-wrap" style={{marginTop:"20px"}}>
      <table className="compare-table">
        <thead>
          <tr>
            <th>機能</th>
            <th className="th-yotei">よていくん</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>URLで日程収集</td>
            <td className="td-yotei">○（1分で発行・シェア）</td>
          </tr>
          <tr>
            <td>ヒートマップ集計</td>
            <td className="td-yotei">○（リアルタイム反映）</td>
          </tr>
          <tr>
            <td>アカウント登録</td>
            <td className="td-yotei">不要（作成者・回答者とも）</td>
          </tr>
          <tr>
            <td>LINEから回答</td>
            <td className="td-yotei">○（URLタップで即回答）</td>
          </tr>
          <tr>
            <td>Googleカレンダー連携</td>
            <td className="td-yotei">○（ワンタップで追加）</td>
          </tr>
          <tr>
            <td>スマホ対応</td>
            <td className="td-yotei">○（iOS・Android対応）</td>
          </tr>
          <tr>
            <td>同時回答人数</td>
            <td className="td-yotei">200人まで</td>
          </tr>
          <tr>
            <td>料金</td>
            <td className="td-yotei">無料（全機能）</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p className="compare-note">※ 2026年3月時点の情報です。</p>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">日程調整ツールの使い方（4ステップ）</h2>
    <p className="section-body">よていくんを使った日程調整は、URLを発行してシェアするだけです。4つのステップで解説します。</p>

    <div className="howto" style={{marginTop:"20px"}}>
      <div className="step">
        <span className="step-num">1</span>
        <div className="step-body">
          <div className="step-title">よていくんにアクセスしてURLを発行する</div>
          <div className="step-sub"><a href="/">よていくん</a>にアクセスして、イベント名・候補期間・時間帯を入力するだけでURLが発行されます。アカウント登録は不要です。操作は1分以内に完了します。発行したURLをコピーして、参加者に送る準備をします。</div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">2</span>
        <div className="step-body">
          <div className="step-title">LINEやメール・Slackでシェアする</div>
          <div className="step-sub">発行したURLをLINEグループやメール・Slackで共有します。「○日までに回答をお願いします」と締め切りを一緒に伝えると、回答率が上がります。参加者はURLを開くだけで回答画面に進めます。<mark>アプリのインストールも登録も不要です。</mark></div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">3</span>
        <div className="step-body">
          <div className="step-title">ヒートマップで集計を確認する</div>
          <div className="step-sub">回答が集まるとヒートマップにリアルタイムで反映されます。色が濃い時間帯ほど参加できる人が多いため、最適な日程がひと目でわかります。途中経過もいつでも確認できます。詳しい活用方法は<a href="/guide/how-to-schedule">日程調整ガイド</a>をご覧ください。</div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">4</span>
        <div className="step-body">
          <div className="step-title">日程確定・Googleカレンダーに追加</div>
          <div className="step-sub">ヒートマップで最適な日程を選んだら、参加者に連絡します。よていくんの結果画面からGoogleカレンダーにワンタップで追加することもできます。イベント名と日時が自動入力された状態で開くので、そのまま保存するだけです。</div>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">日程調整ツールを選ぶポイント</h2>
    <p className="section-body">日程調整ツールはいくつか存在しますが、選ぶときに確認しておきたいポイントをまとめました。用途や参加者のITリテラシーに合わせて選ぶことが重要です。</p>

    <div style={{marginTop:"20px", display:"flex", flexDirection:"column", gap:"16px"}}>
      <div>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>参加者が登録なしで使えるか</div>
        <p className="section-body" style={{marginTop:"0"}}>回答者側に「アカウント登録が必要」なツールだと、登録をためらって回答が遅れることがあります。LINEグループや友人との飲み会など、ITリテラシーが様々なメンバーが参加する場合は、<mark>登録不要で使えるツール</mark>を選ぶと回答率が上がります。よていくんは作成者も回答者も登録不要です。</p>
      </div>
      <div>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>LINEやSlackからそのまま使えるか</div>
        <p className="section-body" style={{marginTop:"0"}}>URLをLINEやSlackに貼るだけで、参加者がそのまま回答できるかどうかを確認しましょう。別のアプリに切り替えが必要なツールは、回答の手間が増えます。よていくんはURLをタップするだけでブラウザが開いて回答できます。</p>
      </div>
      <div>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>集計が自動かどうか</div>
        <p className="section-body" style={{marginTop:"0"}}>回答を収集したあと、手動で集計が必要なツールは主催者の負担が増えます。よていくんはヒートマップに自動集計されるため、何人分の回答が集まっても集計作業はゼロです。<a href="/chouseisan-alternative">調整さんの代替ツール</a>としてよていくんを選ぶ方も増えています。</p>
      </div>
      <div>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>スマホから使いやすいか</div>
        <p className="section-body" style={{marginTop:"0"}}>LINEで日程調整をする場合、参加者のほとんどがスマホから回答します。スマホ画面での操作性が良いかどうかを確認しておきましょう。よていくんはヒートマップのドラッグ操作がスマホのタッチ操作に最適化されています。</p>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">シーン別・おすすめの使い方</h2>
    <p className="section-body">よていくんはさまざまなシーンで活用されています。用途別の使い方をご紹介します。</p>

    <div style={{marginTop:"20px", display:"flex", flexDirection:"column", gap:"12px"}}>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}><a href="/usecase/event" style={{color:"inherit", textDecoration:"none"}}>飲み会・懇親会の幹事</a></div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>LINEグループにURLを1回投稿するだけで、全員の都合が自動集計されます。参加者が多い職場の飲み会や同窓会でも、幹事の手間を最小化できます。</div>
      </div>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}><a href="/usecase/circle" style={{color:"inherit", textDecoration:"none"}}>サークル・部活の日程調整</a></div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>練習日・合宿・試合などイベントごとにURLを発行して管理できます。部員が多いサークルでも、LINEグループから離れずに回答できるため全員の回答が集まりやすいです。</div>
      </div>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}><a href="/usecase/business" style={{color:"inherit", textDecoration:"none"}}>社内MTG・取引先との打ち合わせ</a></div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>SlackやメールにURLを貼るだけで、相手の登録不要で回答を収集できます。メールの往復が不要になり、日程確定までの時間を大幅に短縮できます。</div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よくある質問</h2>
    <div className="faq">
      <details className="faq-item">
        <summary className="faq-q">日程調整ツールとは何ですか？</summary>
        <div className="faq-a">
          複数人の都合のいい日程を一度に収集・集計できるWebサービスです。主催者がURLを発行して参加者に送ると、参加者はURLを開いて都合を入力するだけで、全員の回答が自動でまとまります。
          よていくんはヒートマップ形式で回答を集計するため、参加できる人が多い日時がひと目でわかります。
        </div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">よていくんは無料で使えますか？</summary>
        <div className="faq-a">
          はい、完全無料で使えます。イベントの作成・URLの発行・回答の収集・ヒートマップでの集計・Googleカレンダーへの追加、すべての機能が無料です。アカウント登録も不要です。
        </div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">登録なしで使えますか？</summary>
        <div className="faq-a">
          はい、作成者も回答者もアカウント登録なしで使えます。URLを開いてイベント名・候補期間を入力するだけでURLが発行されます。参加者はURLを開いて名前を入力しヒートマップをドラッグするだけで回答が完了します。
        </div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">スマホから使えますか？</summary>
        <div className="faq-a">
          はい、スマホ・タブレット・PCのどこからでも使えます。LINEやSlackから届いたURLをタップしてそのままブラウザで回答できます。アプリのインストールは不要です。
          ヒートマップのドラッグ操作もスマホのタッチ操作に対応しているため、スマホから快適に使えます。
        </div>
      </details>
    </div>
  </div>

  <div className="final-cta">
    <div className="final-cta-title">日程調整ツールを今すぐ試す</div>
    <div className="final-cta-sub">登録不要・無料。URLを発行してシェアするだけです。</div>
    <a href="/" className="final-cta-btn">日程調整を作る</a>
  </div>

  <div className="related-links section">
    <h2 className="section-h2">関連ページ</h2>
    <div className="related-grid">
      <a href="/schedule-adjustment-tool" className="related-card">
        <div className="related-title">日程調整ツールの詳細・比較</div>
        <div className="related-desc">よていくんの機能・他ツールとの比較・選び方を詳しく解説しています。</div>
      </a>
      <a href="/guide/how-to-schedule" className="related-card">
        <div className="related-title">グループ日程調整ガイド</div>
        <div className="related-desc">日程調整をスムーズに終わらせるコツと手順を解説しています。</div>
      </a>
      <a href="/chouseisan-alternative" className="related-card">
        <div className="related-title">調整さんの代わりに使えるツール</div>
        <div className="related-desc">調整さんとよていくんの機能・操作感を比較しています。</div>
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
