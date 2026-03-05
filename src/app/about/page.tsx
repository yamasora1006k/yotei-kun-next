import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "よていくんとは？ | 無料・登録不要の日程調整ツール - スケジュール調整をURLで共有",
  description: "よていくんは登録不要・完全無料の日程調整ツールです。URLをシェアするだけで複数人の都合をかんたんに集められます。飲み会・MTG・イベント・サークルの日程決めに。ヒートマップで最適日時がひと目でわかります。",
  alternates: {
    canonical: "https://yotei-kun.jp/about",
  },
  openGraph: {
    title: "よていくんとは？ | 無料・登録不要の日程調整ツール",
    description: "よていくんは登録不要・完全無料の日程調整ツール。URLをシェアするだけで複数人の都合を集められます。ヒートマップで最適日時がひと目でわかります。",
    url: "https://yotei-kun.jp/about",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>

  {/* Hero */}
  <div className="hero">
    <h1 className="hero-title">URLをシェアするだけで<br />日程調整ができます</h1>
    <p className="hero-sub"><mark>登録不要・完全無料</mark>。名前を入力するだけで誰でも回答できます。<br />LINEやSlackでのグループ調整・飲み会・MTG・イベントの日程決めに最適なツールです。</p>
    <a href="/" className="hero-cta">＋ 今すぐ無料で始める</a>
  </div>

  <hr className="sep" />

  {/* Features */}
  <div className="section">
    <h2 className="section-h2">特徴</h2>
    <div className="features">
      <div className="feature">
        <div className="feature-label">登録不要</div>
        <div className="feature-text">アカウント作成は一切不要。<mark>名前を入力するだけで回答できます。</mark>招待された側も登録なしで使えます。</div>
      </div>
      <div className="feature">
        <div className="feature-label">URLをシェア</div>
        <div className="feature-text"><mark>URLをLINEやSlackに貼るだけ。</mark>メンバーへの案内がとても簡単です。</div>
      </div>
      <div className="feature">
        <div className="feature-label">完全無料</div>
        <div className="feature-text">すべての機能を無料でご利用いただけます。回答人数・イベント数に制限はありません。</div>
      </div>
      <div className="feature">
        <div className="feature-label">時間帯で調整</div>
        <div className="feature-text">1時間・30分・15分・カスタム単位で時間スロットを設定できます。細かい時間調整が得意です。</div>
      </div>
      <div className="feature">
        <div className="feature-label">ヒートマップ表示</div>
        <div className="feature-text">全員の回答をヒートマップで可視化。<mark>一番都合のいい日時が一目でわかります。</mark></div>
      </div>
      <div className="feature">
        <div className="feature-label">スマホ対応</div>
        <div className="feature-text">スマートフォンでも快適に操作できます。ドラッグ・タップで直感的に日時を選択できます。</div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  {/* Use cases */}
  <div className="section">
    <h2 className="section-h2">こんな時に使えます</h2>
    <div className="usecases">
      <div className="usecase">
        <div>
          <div className="usecase-title">友達との飲み会・食事</div>
          <div className="usecase-text">LINEグループにURLを貼るだけで全員の予定を一度に収集できます。</div>
        </div>
      </div>
      <div className="usecase">
        <div>
          <div className="usecase-title">仕事のMTG調整</div>
          <div className="usecase-text">チームや取引先との打ち合わせ日程を、メールに貼るだけでスムーズに調整できます。</div>
        </div>
      </div>
      <div className="usecase">
        <div>
          <div className="usecase-title">サークル・部活のイベント</div>
          <div className="usecase-text">部員全員の都合を一度に確認。練習日や合宿の日程調整に最適です。</div>
        </div>
      </div>
      <div className="usecase">
        <div>
          <div className="usecase-title">オンライン勉強会・配信</div>
          <div className="usecase-text">参加者の都合に合わせた時間帯を見つけるのに、細かい時間スロットが便利です。</div>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  {/* How-to */}
  <div className="section">
    <h2 className="section-h2">使い方</h2>
    <div className="howto">
      <div className="step">
        <span className="step-num">1</span>
        <div className="step-body">
          <div className="step-title">イベントを作る</div>
          <div className="step-sub">イベント名・日程の候補期間・時間帯を入力するだけ。1分もかかりません。</div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">2</span>
        <div className="step-body">
          <div className="step-title">URLをシェアする</div>
          <div className="step-sub">発行されたURLをLINE・Slack・メールなどで参加者に送ります。登録不要なのでそのまま回答してもらえます。</div>
        </div>
      </div>
      <div className="step">
        <span className="step-num">3</span>
        <div className="step-body">
          <div className="step-title">回答を集めて結果を確認</div>
          <div className="step-sub">参加者が名前と都合のいい日時を選択します。ヒートマップでリアルタイムに集計され、最適な日程がひと目でわかります。</div>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  {/* Strengths */}
  <div className="section">
    <h2 className="section-h2">よていくんの特徴</h2>
    <div className="strengths">
      <div className="strength">
        <div className="strength-title">ヒートマップ上で直接操作</div>
        <div className="strength-text">回答画面のヒートマップ上でそのまま<mark>ドラッグして日時を選択</mark>できます。他のツールにありがちな「チェックボックスを一個ずつポチポチ」が不要で、複数日程を一気に直感的に選べます。</div>
      </div>
      <div className="strength">
        <div className="strength-title">Googleカレンダーに直接追加</div>
        <div className="strength-text">日程が決まったら<mark>ワンタップでGoogleカレンダーに予定を追加</mark>できます。コピー＆ペーストの手間なく、調整から登録まで完結します。</div>
      </div>
      <div className="strength">
        <div className="strength-title">ヒートマップで全体を即把握</div>
        <div className="strength-text">全員が参加可能な時間帯はアンバー色で強調表示。参加率に応じてグラデーションで色が変わるため、最適な日時が一目でわかります。</div>
      </div>
      <div className="strength">
        <div className="strength-title">登録不要</div>
        <div className="strength-text">作成者も回答者も、<mark>アカウント登録は一切不要。</mark>URLを受け取ったその場で名前を入力して回答できます。</div>
      </div>
      <div className="strength">
        <div className="strength-title">リアルタイム同期</div>
        <div className="strength-text">参加者が回答するとその場で集計が更新されます。複数人が同時に回答しても安全に集計されます。</div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  {/* 比較表 */}
  <div className="section">
    <h2 className="section-h2">日程調整ツール比較</h2>
    <div className="compare-wrap">
      <table className="compare-table">
        <thead>
          <tr>
            <th>機能・特徴</th>
            <th className="th-yotei">よていくん</th>
            <th>調整さん</th>
            <th>doodle</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>完全無料</td>
            <td className="td-yotei">○</td>
            <td>○</td>
            <td>一部有料</td>
          </tr>
          <tr>
            <td>登録不要</td>
            <td className="td-yotei">○</td>
            <td>○</td>
            <td>作成者は登録推奨</td>
          </tr>
          <tr>
            <td>ヒートマップ上でドラッグ操作</td>
            <td className="td-yotei">○</td>
            <td>×</td>
            <td>×</td>
          </tr>
          <tr>
            <td>Googleカレンダー直接追加</td>
            <td className="td-yotei">○</td>
            <td>×</td>
            <td>○</td>
          </tr>
          <tr>
            <td>ヒートマップ表示</td>
            <td className="td-yotei">○</td>
            <td>○</td>
            <td>○</td>
          </tr>
          <tr>
            <td>時間帯での調整</td>
            <td className="td-yotei">○</td>
            <td>○</td>
            <td>○</td>
          </tr>
          <tr>
            <td>日本語UI</td>
            <td className="td-yotei">○</td>
            <td>○</td>
            <td>英語メイン</td>
          </tr>
          <tr>
            <td>広告なし</td>
            <td className="td-yotei">○</td>
            <td>× 広告あり</td>
            <td>無料版は広告あり</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p className="compare-note">※ 2026年3月時点の情報です。各サービスの仕様は変更される場合があります。</p>
  </div>

  <hr className="sep" />

  {/* シーン別使い方 */}
  <div className="section">
    <h2 className="section-h2">よく使われる場面</h2>
    <div className="scenes">

      <div className="scene-card">
        <div className="scene-body">
          <h3 className="scene-title">飲み会・懇親会の日程調整</h3>
          <p className="scene-text">幹事がよていくんでURLを発行し、LINEグループに貼るだけ。メンバーは名前を入れてヒートマップをドラッグするだけで回答完了。登録不要なので回答率が上がります。日程が決まったらGoogleカレンダーにワンタップで追加できます。</p>
        </div>
      </div>

      <div className="scene-card">
        <div className="scene-body">
          <h3 className="scene-title">社内MTG・打ち合わせの日程調整</h3>
          <p className="scene-text">チームや取引先に候補日時のURLをメールやSlackで送るだけ。アカウント登録不要なので相手に手間をかけません。ヒートマップで全員の空き時間が一目でわかるので、日程調整のやり取りが大幅に減ります。</p>
        </div>
      </div>

      <div className="scene-card">
        <div className="scene-body">
          <h3 className="scene-title">サークル・部活のイベント日程</h3>
          <p className="scene-text">部員全員の都合を一度に収集。LINEグループにURLを貼るだけで参加できます。ヒートマップのドラッグ操作でスマホからも快適に回答できるため、回答漏れが減ります。練習日・合宿・試合など複数イベントの管理にも使えます。</p>
        </div>
      </div>

      <div className="scene-card">
        <div className="scene-body">
          <h3 className="scene-title">オンライン勉強会・ウェビナーの日程調整</h3>
          <p className="scene-text">参加者が全国に散らばっていても、URLひとつで日程回答を収集できます。ヒートマップで参加可能な人数が多い時間帯が一目でわかるので、最大参加人数を確保した日時設定が可能です。</p>
        </div>
      </div>

    </div>
  </div>

  <hr className="sep" />

  {/* FAQ */}
  <div className="section">
    <h2 className="section-h2">よくある質問</h2>
    <div className="faq">
      <details className="faq-item">
        <summary className="faq-q">アカウント登録は必要ですか？</summary>
        <div className="faq-a">不要です。イベントの作成も回答も、アカウントなしでご利用いただけます。名前を入力するだけで回答できます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">無料で使えますか？</summary>
        <div className="faq-a">はい、すべての機能を完全無料でご利用いただけます。有料プランはありません。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">何人まで回答できますか？</summary>
        <div className="faq-a">1イベントあたり最大200人まで回答できます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">LINEやSlackでも使えますか？</summary>
        <div className="faq-a">はい。発行されたURLをLINEやSlackに貼り付けるだけで、メンバーがすぐに回答できます。アプリのインストールも不要です。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">回答後に修正できますか？</summary>
        <div className="faq-a">はい。回答済みの場合でも「回答を編集する」ボタンから修正できます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">作成したイベントはいつでも削除できますか？</summary>
        <div className="faq-a">はい。イベント作成者はいつでもデータを完全に削除できます。削除するとFirebaseからも完全に消去されます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">回答を締め切ることはできますか？</summary>
        <div className="faq-a">はい。イベント作成者は結果画面から「回答を締め切る」ことができます。締め切り後は新規回答ができなくなります。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">日単位での調整はできますか？</summary>
        <div className="faq-a">はい。イベント作成時に「日単位で選ぶ」モードを選択すると、時間帯なしで日付のみでの調整ができます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">調整さんとの違いは何ですか？</summary>
        <div className="faq-a">よていくんはヒートマップ上でそのまま日時をドラッグ選択できるため、チェックボックスを一個ずつ選ぶ手間がなく直感的に操作できます。また、決まった日程をワンタップでGoogleカレンダーに追加できる機能も備えています。登録不要・完全無料でご利用いただけます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">スマートフォンでも使えますか？</summary>
        <div className="faq-a">はい。スマートフォンでも快適に操作できます。ドラッグ・タップで直感的に日時を選択できます。LINEで受け取ったURLをそのままタップするだけで回答できます。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">幹事として使うのに向いていますか？</summary>
        <div className="faq-a">はい。よていくんは幹事の日程調整作業を大幅に効率化します。URLをLINEグループに貼るだけで全員の予定を収集でき、ヒートマップで最適な日時が一目でわかります。</div>
      </details>
    </div>
  </div>

  {/* Final CTA */}
  <div className="final-cta">
    <div className="final-cta-title">さっそく使ってみましょう</div>
    <div className="final-cta-sub">登録不要・無料。1分で日程調整を始められます。</div>
    <a href="/" className="final-cta-btn">＋ 今すぐ作る</a>
  </div>

  {/* SEO補完テキスト（クローラー向け） */}
  </main>
      <SiteFooter />
    </>
  );
}
