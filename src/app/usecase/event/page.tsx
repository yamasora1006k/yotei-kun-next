import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "@/styles/article.css";

export const metadata: Metadata = {
  title: "飲み会・懇親会の日程調整ツール【幹事が5分で完了・無料】| よていくん",
  description: "飲み会・懇親会の日程調整を幹事が5分で完了。よていくんはURLを発行してLINEに貼るだけで全員の都合をヒートマップに集計。参加者も登録不要で回答できます。無料。",
  alternates: {
    canonical: "https://yotei-kun.jp/usecase/event",
  },
  openGraph: {
    title: "飲み会・懇親会の日程調整ツール【幹事が5分で完了・無料】| よていくん",
    description: "飲み会・懇親会の日程調整を幹事が5分で完了。URLを発行してLINEに貼るだけで全員の都合がヒートマップに集計されます。参加者も登録不要・無料。",
    url: "https://yotei-kun.jp/usecase/event",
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
    <span>飲み会・懇親会の日程調整</span>
  </nav>

  <div className="alt-hero">
    <h1 className="alt-hero-title">飲み会・懇親会の日程調整を、<br />幹事が5分で終わらせる方法</h1>
    <p className="alt-hero-sub">LINEグループにURLをひとつ貼るだけ。<mark>全員の都合がヒートマップに自動集計されるので、幹事が個別に聞いて回る必要がありません。</mark>登録不要・無料。</p>
    <a href="/" className="hero-cta">よていくんを使う（無料）</a>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">飲み会の日程調整でよくある困りごと</h2>
    <p className="section-body">幹事を引き受けたとき、日程調整だけで思った以上の時間と手間がかかることがあります。参加者が増えるほど、都合を揃えることの難しさも増します。よくある3つの困りごとを整理しました。</p>

    <div style={{marginTop:"20px", display:"flex", flexDirection:"column", gap:"12px"}}>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>LINEで個別に聞くと回答がバラバラになる</div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>「○日どう？」と聞くと「その日は無理」「翌週なら大丈夫」などバラバラな返信が届き、幹事が手動で集計することになります。人数が多いほど管理が大変になります。</div>
      </div>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>返事が遅い人を個別に催促しにくい</div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>なかなか返事をくれない人に「早く答えてほしい」とメッセージするのは気まずいものです。一方で催促しないと日程が決まらず、お店の予約も進みません。</div>
      </div>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>全員の都合が合う日がわからない</div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>10人・20人の都合をLINEのメッセージで突き合わせると、全員参加できる日がいつなのか把握しにくくなります。「多数決で決める」だけでは参加できない人が出てしまいます。</div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よていくんを幹事に使うメリット</h2>
    <p className="section-body">よていくんは<a href="/schedule-adjustment-tool">日程調整ツール</a>として、幹事の手間を最小化するために設計されています。LINEで個別に聞く方法と比べると、手間と所要時間の差が明確です。</p>

    <div className="compare-wrap" style={{marginTop:"20px"}}>
      <table className="compare-table">
        <thead>
          <tr>
            <th>特徴</th>
            <th className="th-yotei">よていくん</th>
            <th>LINEで個別に聞く</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>幹事の手間</td>
            <td className="td-yotei">URLを1回送るだけ</td>
            <td>一人ひとりに聞いて集計</td>
          </tr>
          <tr>
            <td>集計作業</td>
            <td className="td-yotei">○（ヒートマップに自動集計）</td>
            <td>×（手動でまとめる必要あり）</td>
          </tr>
          <tr>
            <td>参加者の手間</td>
            <td className="td-yotei">URLをタップして数秒で完了</td>
            <td>メッセージを考えて返信</td>
          </tr>
          <tr>
            <td>アカウント登録</td>
            <td className="td-yotei">不要（幹事も参加者も）</td>
            <td>不要</td>
          </tr>
          <tr>
            <td>都合のいい日の把握</td>
            <td className="td-yotei">ヒートマップでひと目でわかる</td>
            <td>集計してみないとわからない</td>
          </tr>
          <tr>
            <td>LINEから回答</td>
            <td className="td-yotei">○（URLをタップするだけ）</td>
            <td>○</td>
          </tr>
          <tr>
            <td>料金</td>
            <td className="td-yotei">○（全機能無料）</td>
            <td>○</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p className="compare-note">※ 2026年3月時点の情報です。</p>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">幹事がよていくんで日程調整を終わらせる手順</h2>
    <p className="section-body">URLを発行してLINEに投稿するだけで、全員の都合がヒートマップに自動で集まります。4つのステップで解説します。</p>

    <div className="howto" style={{marginTop:"20px"}}>
      <div className="step">
        <span className="step-num">1</span>
        <div className="step-body">
          <div className="step-title">日程調整URLを発行する（1分以内）</div>
          <div className="step-sub"><a href="/schedule-adjustment-tool">よていくんの日程調整ツール</a>にアクセスして、イベント名（例：「4月の飲み会日程」）と候補期間を入力するだけでURLが発行されます。アカウント登録は不要です。候補日の開始・終了日と時間帯を選んで作成ボタンを押すだけで完了します。慣れれば1分かかりません。</div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">2</span>
        <div className="step-body">
          <div className="step-title">LINEグループに締め切りと一緒にURLを投稿する</div>
          <div className="step-sub">発行したURLを「○日（○）23時まで回答をお願いします！」と締め切りを添えてLINEグループに投稿します。参加者はURLをタップするだけで回答画面に進めます。名前を入力してヒートマップを指でなぞる操作で、スマホ操作に不慣れなメンバーでも迷わず回答できます。アプリインストールや登録は一切不要です。</div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">3</span>
        <div className="step-body">
          <div className="step-title">ヒートマップで参加しやすい日を確認する</div>
          <div className="step-sub">回答が集まるとヒートマップにリアルタイムで反映されます。色が濃い時間帯ほど参加できる人が多い日です。<mark>全員分をまとめる手間ゼロで、最適な日がひと目でわかります。</mark>締め切り前でも途中経過を確認できるので、どの日が有力かを早めに把握して仮予約の判断にも使えます。詳しい使い方は<a href="/guide/how-to-schedule">日程調整ガイド</a>をご覧ください。</div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">4</span>
        <div className="step-body">
          <div className="step-title">日程確定・お店の予約へ</div>
          <div className="step-sub">ヒートマップで参加人数が多い日を確認したら、LINEグループで日程を発表します。よていくんの結果画面からGoogleカレンダーにワンタップで追加することもできます。イベント名と日時が自動入力された状態でカレンダー追加画面が開くので、保存するだけです。幹事はそのままお店の予約手配に進めます。</div>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">幹事がうまくいくコツ</h2>
    <p className="section-body">よていくんを使うときに少し意識するだけで、回答が早く集まり、日程がスムーズに決まります。</p>

    <div style={{marginTop:"20px", display:"flex", flexDirection:"column", gap:"16px"}}>
      <div>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>候補日は2週間分程度入れる</div>
        <p className="section-body" style={{marginTop:"0"}}>1週間だけだと「その週は全員無理」という状況になることがあります。2〜3週間分の候補日を設定しておくと、参加者が集まりやすい日を見つけやすくなります。<a href="/schedule-adjustment-tool">よていくんの日程調整ツール</a>では候補日の範囲を自由に設定できます。</p>
      </div>
      <div>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>締め切りを必ず伝える</div>
        <p className="section-body" style={{marginTop:"0"}}>「暇なときに答えて」だと後回しにされます。「〇月〇日（〇曜日）までに」と具体的な締め切りをURLと一緒に伝えるだけで、回答率が変わります。お店の予約に必要な日数から逆算して締め切りを決めると、スムーズに進みます。</p>
      </div>
      <div>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>「まだの人は〜」と一言添えるだけでOK</div>
        <p className="section-body" style={{marginTop:"0"}}>締め切り前日に「まだ答えていない人はぜひ！」とグループに一言投稿するだけで、うっかり忘れていたメンバーが回答してくれます。よていくんはリアルタイムで集計状況を確認できるので、誰が未回答かは管理画面ではなくヒートマップの人数で把握できます。</p>
      </div>
      <div>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>全員参加より「多数決」で決める意識を持つ</div>
        <p className="section-body" style={{marginTop:"0"}}>参加者が増えると全員の都合が合う日を見つけるのは難しくなります。よていくんのヒートマップを見て「最も色が濃い日＝最多参加人数の日」を選ぶ方針にすると、決断がスムーズになります。全員一致ではなく「多くが参加できる日」を基準にすると幹事の心理的負担も下がります。</p>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">こんな飲み会・イベントで使われています</h2>
    <p className="section-body">よていくんはさまざまな種類の集まりの日程調整に活用されています。代表的なシーンをご紹介します。</p>

    <div style={{marginTop:"20px", display:"flex", flexDirection:"column", gap:"12px"}}>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>会社・職場の歓送迎会・忘年会・新年会</div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>部署や会社全体の人数が多い場合でも、1つのURLで全員の都合を一度に集められます。ビジネスメールで共有する場合も、URLをそのまま貼り付けるだけで使えます。</div>
      </div>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>友人グループの飲み会・ランチ・旅行</div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>LINEグループにURLを貼るだけなので、友人同士の気軽な集まりにぴったりです。「また日程合わせよう」という話から、実際に動き出すまでのハードルが下がります。</div>
      </div>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>サークル・部活のコンパ・打ち上げ</div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>試合後の打ち上げや学期末のコンパなど、メンバーが多いサークル・部活のイベントにも対応しています。LINEグループから離れずに回答できるため、全員からの回答が集まりやすいです。</div>
      </div>
      <div style={{border:"1px solid var(--k10,#e5e7eb)", borderRadius:"8px", padding:"16px 20px"}}>
        <div style={{fontWeight:"700", fontSize:"1rem", marginBottom:"6px"}}>OB・OG会・同窓会</div>
        <div style={{color:"var(--k60,#4b5563)", fontSize:"0.95rem", lineHeight:"1.7"}}>久しぶりに連絡するメンバーへの日程調整は、登録不要で使えるツールが向いています。よていくんはURLを開くだけで回答できるため、社会人になってから忙しいOB・OGにも返答してもらいやすいと好評です。</div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よくある質問</h2>
    <div className="faq">
      <details className="faq-item">
        <summary className="faq-q">参加者全員がアカウント登録しないといけませんか？</summary>
        <div className="faq-a">
          不要です。よていくんは作成者（幹事）も参加者（回答者）もアカウント登録なしで使えます。URLを開いて名前を入力し、ヒートマップを指でなぞるだけで回答が完了します。
          飲み会メンバーが初めて使う場合でも、案内のメッセージに「URLを開くだけで回答できます」と書き添えれば迷わず使ってもらえます。
        </div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">LINEグループに送れば全員に届きますか？</summary>
        <div className="faq-a">
          はい。よていくんで発行したURLをLINEグループに投稿すると、メンバーはトーク画面からURLをタップするだけで回答画面に進めます。アプリのインストールや登録は不要です。
          LINEのトーク画面からブラウザが開き、そのまま回答できます。参加者が多いグループでも、URLを1回投稿するだけで全員に届きます。
        </div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">お店の予約に向いた日を見つけやすいですか？</summary>
        <div className="faq-a">
          はい。よていくんのヒートマップは、参加できる人数が多い時間帯ほど色が濃くなります。全員の回答が集まった時点で、どの日の何時が参加者が多いかひと目でわかるため、お店を予約する日程選びにそのまま使えます。
          途中経過もリアルタイムで確認できるため、回答が7〜8割集まった時点で仮の日程を決めてお店を仮予約しておくことも可能です。
        </div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">何人まで参加できますか？</summary>
        <div className="faq-a">
          1イベントあたり200人まで回答できます。少人数の飲み会から大規模な懇親会・同窓会まで対応しています。200人を超えるような大規模なイベントについては、お問い合わせください。
        </div>
      </details>
    </div>
  </div>

  <div className="final-cta">
    <div className="final-cta-title">飲み会の日程調整を始める</div>
    <div className="final-cta-sub">登録不要・無料。URLを発行してLINEに貼るだけです。</div>
    <a href="/" className="final-cta-btn">日程調整を作る</a>
  </div>

  <div className="related-links section">
    <h2 className="section-h2">関連ページ</h2>
    <div className="related-grid">
      <a href="/schedule-adjustment-tool" className="related-card">
        <div className="related-title">日程調整ツールの詳細</div>
        <div className="related-desc">よていくんの機能・使い方・他ツールとの比較を詳しく解説しています。</div>
      </a>
      <a href="/guide/how-to-schedule" className="related-card">
        <div className="related-title">グループ日程調整ガイド</div>
        <div className="related-desc">幹事向けに、日程調整をスムーズに終わらせるコツと手順を解説しています。</div>
      </a>
      <a href="/usecase/circle" className="related-card">
        <div className="related-title">サークル・部活での使い方</div>
        <div className="related-desc">LINEグループでの日程調整をスムーズに終わらせる方法を解説しています。</div>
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
