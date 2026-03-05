import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "日程調整を一瞬で終わらせる方法【幹事必読】| よていくん",
  description: "「日程調整って面倒くさい」と思っている幹事の方へ。よていくんを使えばURLをシェアするだけで全員の都合が自動集計されます。登録不要・無料でヒートマップドラッグ操作が使える日程調整の最速手順を解説。",
  alternates: {
    canonical: "https://yotei-kun.jp/guide/how-to-schedule",
  },
  openGraph: {
    title: "日程調整を一瞬で終わらせる方法【幹事必読】| よていくん",
    description: "URLをシェアするだけで全員の都合が集まる。日程調整の最速手順とコツをわかりやすく解説します。",
    url: "https://yotei-kun.jp/guide/how-to-schedule",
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
    <span>日程調整ガイド</span>
  </nav>

  <div className="guide-hero">
    <h1 className="guide-hero-title">グループの日程調整、<br />どうやるのが早い？</h1>
    <p className="guide-hero-sub">LINEで個別に聞いて回る方法は、人数が増えるほど大変です。日程調整ツールを使うと、<mark>URLをひとつ送るだけで全員の都合が集まります。</mark></p>
    <div className="guide-meta">
      <span className="guide-meta-item">更新：2026年3月</span>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よくある方法と、その問題点</h2>
    <p className="section-body">グループの日程調整でよく使われる方法を振り返ってみます。</p>

    <div className="fail-list" style={{marginTop:"16px"}}>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">LINEで一人ずつ聞く</div>
          <div className="fail-desc">人数が多くなると往復のメッセージが増えます。「この日どう？」「その日はムリ」のやり取りを全員分やると、まとめるだけで時間がかかります。</div>
        </div>
      </div>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">Googleスプレッドシートを共有する</div>
          <div className="fail-desc">操作に慣れていない人が多いと、入力方法の説明から始まることがあります。回答が集まらず催促するケースもよくあります。</div>
        </div>
      </div>
      <div className="fail-item">
        <div className="fail-body">
          <div className="fail-title">締め切りを決めずに送る</div>
          <div className="fail-desc">「暇なときに教えて」だと後回しにされがちです。締め切りを明示するだけで回答率がかなり変わります。</div>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">日程調整ツールを使った方法</h2>
    <p className="section-body">よていくんを使った場合の流れです。</p>

    <div className="guide-steps" style={{marginTop:"20px"}}>
      <div className="guide-step" id="step1">
        <div className="gs-num">1</div>
        <div className="gs-body">
          <h3 className="gs-title">イベントURLを発行する</h3>
          <p className="gs-text">イベント名と候補期間を入力するとURLが発行されます。<mark>アカウント登録は不要です。</mark>候補日は少し多めに設定しておくと、全員の都合が合いやすくなります。</p>
        </div>
      </div>

      <div className="guide-step" id="step2">
        <div className="gs-num">2</div>
        <div className="gs-body">
          <h3 className="gs-title">URLとあわせて締め切りを伝える</h3>
          <p className="gs-text">LINEやSlackにURLを貼るとき、「〇日までに回答お願いします」と締め切りを一緒に書いておくと回答が集まりやすいです。参加者はURLを開いて名前を入力し、<mark>都合のいい時間帯をドラッグするだけで回答できます。</mark>登録不要なのでそのままタップして答えてもらえます。</p>
        </div>
      </div>

      <div className="guide-step" id="step3">
        <div className="gs-num">3</div>
        <div className="gs-body">
          <h3 className="gs-title">ヒートマップで結果を確認する</h3>
          <p className="gs-text">回答が集まるとヒートマップに反映されます。<mark>色が濃い時間帯ほど参加できる人が多い、</mark>という見方です。全員の回答を待たなくても途中経過を確認できます。</p>
        </div>
      </div>

      <div className="guide-step" id="step4">
        <div className="gs-num">4</div>
        <div className="gs-body">
          <h3 className="gs-title">日程確定・Googleカレンダーに追加</h3>
          <p className="gs-text">日程が決まったらLINEやSlackで連絡します。よていくんの結果画面から<mark>Googleカレンダーに直接追加することもできます。</mark>イベント名と日時が入力済みの状態で開くので、そのまま保存するだけです。</p>
        </div>
      </div>
    </div>
  </div>

  <hr className="sep" />

  <div className="section">
    <h2 className="section-h2">よくある質問</h2>
    <div className="faq">
      <details className="faq-item">
        <summary className="faq-q">LINEでの日程調整と何が違いますか？</summary>
        <div className="faq-a">LINEで個別に聞く場合は、回答を自分で集計する必要があります。よていくんを使うと回答が自動でヒートマップに集計されるので、まとめる手間がなくなります。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">回答してくれない人がいる場合は？</summary>
        <div className="faq-a">締め切りを伝えていない場合は、URLと一緒に期日を再送してみてください。よていくんは登録不要なので、操作が面倒で回答しないケースは少ないと思います。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">候補日は何日分設定するのがいいですか？</summary>
        <div className="faq-a">5人以下なら1週間分、10人以上なら2〜3週間分あると全員の都合が合いやすいです。多めに設定しておいて損はありません。</div>
      </details>
      <details className="faq-item">
        <summary className="faq-q">スマホでも使えますか？</summary>
        <div className="faq-a">使えます。LINEで受け取ったURLをタップして、そのまま回答できます。作成もスマホから行えます。</div>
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
      <a href="/schedule-adjustment-tool" className="related-card">
        <div className="related-title">日程調整ツールの詳細</div>
        <div className="related-desc">よていくんの機能・使い方・他ツールとの比較を詳しく解説しています。</div>
      </a>
      <a href="/chouseisan-alternative" className="related-card">
        <div className="related-title">調整さんの代わりに使えるツール</div>
        <div className="related-desc">調整さんとよていくんを機能・操作感・広告の有無で比較しています。</div>
      </a>
      <a href="/usecase/event" className="related-card">
        <div className="related-title">飲み会・イベントでの使い方</div>
        <div className="related-desc">幹事が5分で日程調整を終わらせるための具体的な手順を解説しています。</div>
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
