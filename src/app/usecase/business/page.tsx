import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "@/styles/article.css";

export const metadata: Metadata = {
  title: "社内MTG・取引先の日程調整ツール【Slack対応・登録不要】| よていくん",
  description: "社内ミーティングや取引先との打ち合わせ日程をSlack・メールひとつで完了。よていくんはURLを発行してシェアするだけで全員の都合がヒートマップに集計されます。登録不要・無料。",
  alternates: {
    canonical: "https://yotei-kun.jp/usecase/business",
  },
  openGraph: {
    title: "社内MTG・取引先の日程調整ツール【Slack対応・登録不要】| よていくん",
    description: "社内ミーティングや取引先との打ち合わせ日程をSlack・メールひとつで完了。よていくんはURLを発行してシェアするだけで全員の都合がヒートマップに集計されます。登録不要・無料。",
    url: "https://yotei-kun.jp/usecase/business",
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
    <span>社内MTG・ビジネスでの日程調整</span>
  </nav>

  <div className="alt-hero">
    <h1 className="alt-hero-title">社内MTG・取引先の日程調整を<br />Slack一本で終わらせる方法</h1>
    <p className="alt-hero-sub">候補日のURLをSlackに貼るだけ。相手の登録不要で、<mark>全員の都合がヒートマップに自動集計されます。</mark>メールの往復ゼロで日程調整が完結します。</p>
    <a href="/" className="hero-cta">よていくんを使う（無料）</a>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">ビジネスの日程調整でよくある困りごと</h2>
    <p className="section-body">社内MTGや取引先との打ち合わせで、日程調整に思った以上の時間を取られていませんか。多くの場合、問題はツールの選択と手順にあります。</p>

    <div className="fail-list" style={{marginTop:"16px"}}>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">メールの往復が多くて時間がかかる</div>
          <div className="fail-desc">日程候補を出して、相手が回答して、また別の候補を出して…という繰り返しが発生する。1件の打ち合わせを確定するまでに数日かかることも珍しくありません。</div>
        </div>
      </div>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">参加者が増えると全員の都合が合わない</div>
          <div className="fail-desc">人数が多いほど調整の難易度が上がります。数人の回答を手動でまとめているうちに、最初の候補日がすべて埋まってしまうこともあります。</div>
        </div>
      </div>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">回答が来ない・確認の連絡が必要になる</div>
          <div className="fail-desc">登録が必要なツールだと相手の対応が遅れることがあります。「使い方がわからない」「アカウントを作るのが面倒」という理由で回答が後回しにされるケースがあります。</div>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よていくんを使った場合の流れ</h2>
    <p className="section-body">SlackにURLを貼るだけで、日程調整がすべて完結します。メールの往復や手動での集計作業が不要になります。</p>

    <div className="howto" style={{marginTop:"20px"}}>
      <div className="step" id="step1">
        <span className="step-num">1</span>
        <div className="step-body">
          <div className="step-title">イベントURLを発行する（登録不要・1分以内）</div>
          <div className="step-sub"><a href="/schedule-adjustment-tool">日程調整ツール</a>にアクセスして、イベント名・候補期間・時間帯を入力するだけでURLが発行されます。アカウント登録は不要です。操作は1分以内に完了します。</div>
        </div>
      </div>
      <div className="step" id="step2">
        <span className="step-num">2</span>
        <div className="step-body">
          <div className="step-title">URLをSlackかメールで送る（相手は登録不要でそのまま回答）</div>
          <div className="step-sub">発行したURLをSlackチャンネルやメールに貼り付けて共有します。受け取った相手はURLを開き、名前を入力してヒートマップをドラッグするだけで回答できます。アカウント登録・アプリのインストールは一切不要です。</div>
        </div>
      </div>
      <div className="step" id="step3">
        <span className="step-num">3</span>
        <div className="step-body">
          <div className="step-title">ヒートマップで全員の都合を確認する</div>
          <div className="step-sub"><mark>全員OKの時間帯が色で一目でわかります。</mark>色が濃い時間帯ほど参加できる人が多いため、最適な日程をすぐに判断できます。全員の回答を待たなくても、途中経過をリアルタイムで確認できます。</div>
        </div>
      </div>
      <div className="step" id="step4">
        <span className="step-num">4</span>
        <div className="step-body">
          <div className="step-title">日程確定・Googleカレンダーに追加</div>
          <div className="step-sub">日程が決まったらSlackやメールで連絡します。よていくんの結果画面からGoogleカレンダーに直接追加することもできます。イベント名と日時が入力済みの状態で開くので、そのまま保存するだけです。</div>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よていくん vs メールでの調整 比較</h2>
    <p className="section-body">従来のメール往復による日程調整と、よていくんを使った場合の違いをまとめました。候補日の送信から集計・カレンダー登録まで、すべてのステップで手間が変わります。</p>

    <div className="compare-wrap" style={{marginTop:"20px"}}>
      <table className="compare-table">
        <thead>
          <tr>
            <th>比較項目</th>
            <th className="th-yotei">よていくん</th>
            <th>メール往復</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>候補送信</td>
            <td className="td-yotei">URLを1回送るだけ</td>
            <td>候補日を文面で作成・送信</td>
          </tr>
          <tr>
            <td>回答収集</td>
            <td className="td-yotei">○（URLから自動集約）</td>
            <td>×（返信メールを個別に確認）</td>
          </tr>
          <tr>
            <td>集計</td>
            <td className="td-yotei">○（ヒートマップに自動集計）</td>
            <td>×（手動で突き合わせが必要）</td>
          </tr>
          <tr>
            <td>カレンダー登録</td>
            <td className="td-yotei">○（結果画面からワンタップ）</td>
            <td>×（手動でコピーして登録）</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p className="compare-note">※ 2026年3月時点の情報です。</p>
    <p className="section-body" style={{marginTop:"16px"}}>メールで日程調整を行う場合、参加者が3人を超えると回答のまとめに時間がかかり始めます。よていくんなら参加者が何人でも、回答がヒートマップにリアルタイムで反映されるため、集計作業は発生しません。</p>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">ビジネスシーンでの使い方のコツ</h2>
    <p className="section-body">よていくんをビジネスで使う際に知っておくと便利なポイントをまとめました。少し工夫するだけで回答が集まる速さが変わります。</p>

    <div className="fail-list" style={{marginTop:"16px"}}>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">候補日は5〜10日分用意する</div>
          <div className="fail-desc">候補が少ないと全員の都合が合わず再調整になることがあります。社内MTGなら1週間分、取引先との打ち合わせなら2週間分程度を設定しておくと、一回で確定しやすくなります。</div>
        </div>
      </div>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">締め切りを明示する</div>
          <div className="fail-desc">「〇日（〇曜日）までに回答をお願いします」と締め切りを一緒に伝えると、回答率が上がります。URLを送る際のメッセージやメール本文に必ず記載しておきましょう。</div>
        </div>
      </div>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">SlackではURLをそのまま貼るだけ</div>
          <div className="fail-desc">よていくんのURLをSlackに貼り付けると、プレビューが自動で表示されます。URLだけで内容が伝わるので、説明文を長く書く必要はありません。</div>
        </div>
      </div>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">調整さんから乗り換える場合も操作は同じ</div>
          <div className="fail-desc">URLを発行してシェアする基本の流れは変わりません。<a href="/chouseisan-alternative">調整さんの代わりに使えるツール</a>として、ヒートマップのドラッグ操作とGoogleカレンダー直接追加機能が加わったイメージで使い始められます。</div>
        </div>
      </div>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">時間帯も候補に含める</div>
          <div className="fail-desc">「〇月〇日」だけでなく、時間帯（午前・午後・夕方など）もあわせて候補に入れておくと、「日は合うけど時間が合わない」という事態を防げます。よていくんはヒートマップで時間帯ごとに都合を入力できます。</div>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よくある質問</h2>
    <div className="faq">
      <details className="faq-item">
        <summary className="faq-q">取引先にも登録させずに使えますか？</summary>
        <div className="faq-a">はい、取引先への登録は一切不要です。よていくんで発行したURLを送るだけで、相手はアカウント登録なしにそのまま回答画面へ進めます。名前を入力してヒートマップをドラッグするだけで回答が完了するので、相手に余計な手間をかけません。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">Slack以外でも使えますか？</summary>
        <div className="faq-a">はい、メール・Chatwork・Teams・LINEなど、URLを送れる手段であれば何でも使えます。よていくんはURLを発行するだけなので、相手がどのツールを使っていても回答してもらえます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">何人まで回答できますか？</summary>
        <div className="faq-a">1イベントあたり200人まで回答できます。社内の全体MTGや複数の取引先を巻き込んだ大規模な日程調整にも対応しています。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">Googleカレンダーへの追加はどうやりますか？</summary>
        <div className="faq-a">日程確定後、よていくんの結果画面に表示される「Googleカレンダーに追加」ボタンをタップするだけです。イベント名と日時が自動入力された状態でカレンダーの作成画面が開くので、そのまま保存できます。</div>
      </details>
    </div>
  </div>

  <hr className="sep" />

  <div className="final-cta">
    <div className="final-cta-title">次の打ち合わせをよていくんで調整する</div>
    <div className="final-cta-sub">登録不要・無料。URLを発行してSlackに貼るだけです。</div>
    <a href="/" className="final-cta-btn">日程調整を作る</a>
  </div>

  <div className="related-links section">
    <h2 className="section-h2">関連ページ</h2>
    <div className="related-grid">
      <a href="/schedule-adjustment-tool" className="related-card">
        <div className="related-title">日程調整ツールの詳細</div>
        <div className="related-desc">よていくんの機能・使い方・他ツールとの比較を詳しく解説しています。</div>
      </a>
      <a href="/chouseisan-alternative" className="related-card">
        <div className="related-title">調整さんの代わりに使えるツール</div>
        <div className="related-desc">調整さんとよていくんを機能・操作感・広告の有無で比較しています。</div>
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
