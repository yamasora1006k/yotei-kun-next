'use client';

import Script from 'next/script';
import { useEffect } from 'react';

export default function Page() {
  useEffect(() => {
    // Service Worker登録
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }
  }, []);

  return (
    <>
      <div className="hamburger-overlay" id="hamburger-overlay"></div>
      <nav className="hamburger-menu" id="hamburger-menu" aria-hidden="true">
        <div className="hamburger-menu-inner">
          <div className="hamburger-menu-top">
            <span className="hamburger-menu-title">メニュー</span>
            <button className="hamburger-close" aria-label="メニューを閉じる">✕</button>
          </div>
          <ul className="hamburger-nav">
            <li><a href="/" className="hamburger-nav-link">ホーム</a></li>
            <li><a href="/about" className="hamburger-nav-link">よていくんとは</a></li>
            <li><a href="/schedule-adjustment-tool" className="hamburger-nav-link">日程調整ツール</a></li>
            <li><a href="/guide/how-to-schedule" className="hamburger-nav-link">使い方ガイド</a></li>
            <li><a href="/usecase" className="hamburger-nav-link">ユースケース一覧</a></li>
            <li><a href="/blog" className="hamburger-nav-link">ブログ一覧</a></li>
            <li className="hamburger-nav-divider"></li>
            <li><a href="/privacy" className="hamburger-nav-link hamburger-nav-muted">プライバシーポリシー</a></li>
          </ul>
        </div>
      </nav>

      <div id="app">

        {/* HOME */}
        <div className="view" id="view-home">

          <div id="home-events-header" style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"24px",flexWrap:"wrap",gap:"12px"}}>
            <div className="section-head" style={{marginBottom:"0"}}><div className="section-label">マイイベント</div></div>
            <div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>
              <button className="btn btn-secondary" id="toggle-hidden-btn" style={{width:"auto",padding:"10px 18px",fontSize:"0.82rem",display:"none"}}>非表示を表示</button>
              <button className="btn btn-primary" style={{width:"auto",padding:"10px 18px",fontSize:"0.82rem"}}>＋ 新規作成</button>
            </div>
          </div>
          <div id="event-list"></div>
        </div>

        {/* LOADING */}
        <div className="view" id="view-loading">
          <div className="loading"><div className="spinner"></div>読み込み中…</div>
        </div>

        {/* DELETED */}
        <div className="view" id="view-deleted">
          <div className="deleted-screen">
            <div className="deleted-icon">✕</div>
            <div className="deleted-text">この投稿は削除されました</div>
            <div className="deleted-sub">お探しのイベントは存在しません</div>
            <button className="deleted-home-btn">ホームへ戻る</button>
          </div>
        </div>

        {/* CREATE */}
        <div className="view" id="view-create">
          <div className="section-head"><img className="section-icon" src="assets/icon.png" alt="アイコン" /><div className="section-label">新しいイベントを作る</div></div>
          <div id="firebase-notice" className="config-notice" style={{display:"none"}}>
            <strong>⚠ Firebase未設定</strong><br />
            このデモはブラウザ内のみで動作します。本番公開には下部のFirebase設定をしてください。
          </div>
          <div className="card">
            <div className="field">
              <label>イベント名</label>
              <input type="text" id="event-name" placeholder="例：6月お疲れ様会" />
            </div>
            <div className="field">
              <label>日程の入力方法</label>
              <div className="toggle-group">
                <button className="toggle-btn active" id="mode-time">時間帯で選ぶ</button>
                <button className="toggle-btn" id="mode-day">日単位で選ぶ</button>
              </div>
            </div>
            <div className="field">
              <label>候補期間</label>
              <div className="input-row">
                <div><span className="sub-label">開始日</span><input type="date" id="start-date" /></div>
                <div><span className="sub-label">終了日</span><input type="date" id="end-date" /></div>
              </div>
            </div>
            <div id="time-range-field" className="field">
              <label>時間帯</label>
              <div className="input-row">
                <div><span className="sub-label">開始</span><input type="time" id="time-start" defaultValue="09:00" /></div>
                <div><span className="sub-label">終了</span><input type="time" id="time-end" defaultValue="21:00" /></div>
              </div>
            </div>
            <div id="slot-step-field" className="field">
              <label>時間の単位</label>
              <div className="toggle-group">
                <button className="toggle-btn active" id="step-60">1時間</button>
                <button className="toggle-btn" id="step-30">30分</button>
                <button className="toggle-btn" id="step-15">15分</button>
                <button className="toggle-btn" id="step-custom">カスタム</button>
              </div>
              <div id="step-custom-field" style={{display:"none",marginTop:"10px"}}>
                <span className="sub-label">分単位</span>
                <input type="number" id="step-custom-value" defaultValue={30} min={5} max={120} step={5} style={{width:"80px",display:"inline-block",marginLeft:"8px"}} />
              </div>
            </div>
            <button className="btn btn-primary" id="create-btn">URLを発行する</button>
          </div>
        </div>

        {/* SHARE */}
        <div className="view" id="view-share">
          <div className="section-head"><img className="section-icon" src="assets/icon.png" alt="アイコン" /><div className="section-label">URLをシェアする</div></div>
          <div className="card">
            <p className="hint">下のURLをLINEやSlackでシェアしてください。登録不要・名前だけで回答できます。</p>
            <div className="url-box">
              <span id="share-url-text"></span>
              <span style={{fontSize:"0.72rem",color:"var(--k60)",flexShrink:0}}>コピー</span>
            </div>
            <div className="copy-hint" id="copy-hint">タップでコピー</div>
            <hr />
            <div style={{display:"flex",gap:"8px"}}>
              <button className="btn btn-secondary" style={{flex:1}}>自分も回答する</button>
              <button className="btn btn-secondary" style={{flex:1}}>結果を見る</button>
            </div>
          </div>
        </div>

        {/* ANSWER */}
        <div className="view" id="view-answer">
          {/* 締め切り済みバナー */}
          <div id="event-closed-banner" className="voted-box" style={{display:"none"}}>
            <div className="v-title">受付終了</div>
            <p>このイベントの回答受付は締め切られました。<br />結果を確認してみましょう。</p>
            <br />
            <button className="btn btn-primary">結果を見る</button>
          </div>
          <div className="steps">
            <div className="step" id="step1">1. 名前入力</div>
            <div className="step" id="step2">2. 日程選択</div>
            <div className="step" id="step3">3. 送信</div>
          </div>
          <div id="already-voted" style={{display:"none"}}>
            <div className="voted-box">
              <div className="v-title">回答済みです</div>
              <p>このイベントへの回答はすでに受け付けました。</p>
            </div>
            <div style={{display:"flex",gap:"8px",marginTop:"12px"}}>
              <button className="btn btn-primary" style={{flex:1}}>回答を編集する</button>
              <button className="btn btn-secondary" style={{flex:1}}>結果を見る</button>
            </div>
          </div>
          <div id="name-step">
            <div className="card">
              <div style={{fontSize:"1rem",fontWeight:700,marginBottom:"4px"}} id="answer-event-title"></div>
              <div style={{fontSize:"0.8rem",color:"var(--k60)",marginBottom:"16px"}} id="answer-event-period"></div>
              <label>名前を入力してください</label>
              <div className="field"><input type="text" id="answer-name" placeholder="例：田中" /></div>
              <button className="btn btn-primary">次へ</button>
              <button className="btn btn-ghost" style={{marginTop:"8px",width:"100%"}}>結果だけ見る</button>
            </div>
          </div>
          <div id="grid-step" style={{display:"none"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"18px",flexWrap:"wrap",gap:"8px"}}>
              <div>
                <div style={{fontSize:"0.65rem",color:"var(--k60)",fontWeight:700,letterSpacing:"0.1em",marginBottom:"2px"}}>回答者</div>
                <div style={{fontSize:"1.1rem",fontWeight:900}} id="name-display"></div>
              </div>
              <button className="btn btn-sm">← 名前を変える</button>
            </div>
            <div className="card">
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"10px",marginBottom:"14px"}}>
                <p className="hint" style={{marginBottom:0}}>都合のいい日時を<strong style={{color:"var(--black)"}}>タップ・ドラッグ</strong>で選んでください</p>
                <button className="btn btn-sm" style={{flexShrink:0,whiteSpace:"nowrap"}}>ヒートマップ</button>
              </div>
              <div className="grid-wrap"><div className="sched-grid" id="answer-grid"></div></div>
            </div>
            <div className="card">
              <label>コメント <span style={{fontWeight:400,color:"var(--k60)"}}>（任意）</span></label>
              <textarea id="answer-comment" placeholder="例：火曜は午後のみOKです。"></textarea>
            </div>
            <button className="btn btn-primary" id="submit-btn">回答を送信する</button>
          </div>
        </div>

        {/* RESULT */}
        <div className="view" id="view-result">
          <div className="ev-title-row">
            <div className="ev-title" id="r-event-name"></div>
            <div style={{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"}}>
              <div className="ev-count" id="r-count"></div>
              <span id="closed-badge" className="closed-badge" style={{display:"none"}}>締め切り済み</span>
            </div>
          </div>
          <div className="nav-tabs">
            <button className="nav-tab active">ヒートマップ</button>
            <button className="nav-tab">コメント<span className="comment-badge" id="comment-badge" style={{display:"none"}}></span></button>
          </div>
          <div id="tab-heatmap">
            <div className="best-banner" id="best-banner" style={{display:"none"}}>
              <div className="best-icon">◎</div>
              <div><div className="best-label">全員OK</div><div className="best-text" id="best-text"></div></div>
            </div>
            <div className="card" style={{marginBottom:"14px"}}>
              <div style={{fontSize:"0.65rem",fontWeight:700,color:"var(--k60)",letterSpacing:"0.1em",marginBottom:"10px"}}>参加者</div>
              <div className="participants" id="p-list"></div>
            </div>
            <div className="card">
              <div className="legend">
                <div className="legend-item"><div className="legend-sw" style={{background:"var(--k10)"}}></div>0人</div>
                <div className="legend-item"><div className="legend-sw" style={{background:"#cce0d4",borderColor:"#b0ccbc"}}></div>少ない</div>
                <div className="legend-item"><div className="legend-sw" style={{background:"#4a9a74",borderColor:"#3a845f"}}></div>多い</div>
                <div className="legend-item"><div className="legend-sw" style={{background:"#c47c1a",borderColor:"#a86515"}}></div>全員</div>
              </div>
              <div className="grid-wrap"><div className="sched-grid" id="result-grid"></div></div>
            </div>
            <br />
            <button className="btn btn-secondary">＋ 自分も回答する</button>
            {/* 作成者のみ表示 */}
            <div id="creator-actions" style={{display:"none",marginTop:"10px"}}>
              <button className="btn btn-secondary" id="close-event-btn" style={{color:"var(--k60)"}}>回答を締め切る</button>
            </div>
          </div>
          <div id="tab-comments" style={{display:"none"}}>
            <div className="card">
              <div style={{fontSize:"0.65rem",fontWeight:700,color:"var(--k60)",letterSpacing:"0.1em",marginBottom:"14px"}}>コメント一覧</div>
              <div id="c-list"></div>
            </div>
          </div>
        </div>

      </div>{/* /app */}

      {/* Heatmap Preview Modal */}
      <div className="modal" id="heatmap-modal" aria-hidden="true">
        <div className="modal-backdrop"></div>
        <div className="modal-card heatmap-modal-card" role="dialog" aria-modal={true} aria-labelledby="heatmap-modal-title">
          <div className="modal-title" id="heatmap-modal-title">現在のヒートマップ</div>
          <div className="modal-body">
            <div style={{fontSize:"0.75rem",color:"var(--k60)",marginBottom:"8px"}} id="heatmap-modal-count"></div>
            <div className="participants" id="heatmap-modal-participants" style={{marginBottom:"12px"}}></div>
            <div className="legend" style={{marginBottom:"10px"}}>
              <div className="legend-item"><div className="legend-sw" style={{background:"var(--k10)"}}></div>0人</div>
              <div className="legend-item"><div className="legend-sw" style={{background:"#cce0d4",borderColor:"#b0ccbc"}}></div>少ない</div>
              <div className="legend-item"><div className="legend-sw" style={{background:"#4a9a74",borderColor:"#3a845f"}}></div>多い</div>
              <div className="legend-item"><div className="legend-sw" style={{background:"#c47c1a",borderColor:"#a86515"}}></div>全員</div>
            </div>
            <div className="grid-wrap"><div className="sched-grid" id="heatmap-preview-grid"></div></div>
          </div>
          <div className="modal-actions">
            <button className="btn btn-secondary">閉じる</button>
          </div>
        </div>
      </div>

      {/* Google Calendar Confirm Modal */}
      <div className="modal" id="gcal-modal" aria-hidden="true">
        <div className="modal-backdrop"></div>
        <div className="modal-card" role="dialog" aria-modal={true} aria-labelledby="gcal-title">
          <div className="modal-title" id="gcal-title">Googleカレンダーに移動します</div>
          <div className="modal-body">
            <div className="modal-event" id="gcal-event"></div>
            <div className="modal-time" id="gcal-time"></div>
            <p className="modal-note">新しいタブで開きます。</p>
          </div>
          <div className="modal-actions">
            <button className="btn btn-secondary">キャンセル</button>
            <button className="btn btn-primary" id="gcal-go-btn">Googleカレンダーへ</button>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      <div className="modal" id="share-modal" aria-hidden="true">
        <div className="modal-backdrop"></div>
        <div className="modal-card" role="dialog" aria-modal={true} aria-labelledby="share-title">
          <div className="modal-title" id="share-title">このURLをシェアして回答を集めましょう</div>
          <div className="modal-body">
            <div className="url-box" id="share-modal-url"></div>
            <div className="copy-hint" id="share-modal-hint">タップでコピー</div>
            <div className="share-btns">
              <button className="share-btn share-btn--line">
                <svg width="20" height="20" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="8" fill="#06C755" /><path d="M33 18.6C33 12.8 27.1 8 20 8S7 12.8 7 18.6c0 5.2 4.6 9.5 10.8 10.3.4.1 1 .3 1.1.7.1.3 0 .9 0 .9l-.2 1.1c-.1.4-.3 1.6 1.4.9 1.7-.7 9.1-5.4 12.4-9.2C32.3 21.8 33 20.3 33 18.6z" fill="white" /></svg>
                LINEで送る
              </button>
              <button className="share-btn share-btn--slack">
                <svg width="20" height="20" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="8" fill="#4A154B" /><path d="M16 11a2.5 2.5 0 1 0 0 5h2.5V11H16zm0 7H11a2.5 2.5 0 0 0 0 5h5v-5zm7-7a2.5 2.5 0 0 0-2.5 2.5V16h5a2.5 2.5 0 0 0 0-5H23zm0 12h-2.5v2.5a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0-2.5-2.5zm-7 0H11a2.5 2.5 0 0 0 0 5 2.5 2.5 0 0 0 2.5-2.5V23zm9.5-5H23v2.5A2.5 2.5 0 0 0 29 18a2.5 2.5 0 0 0-2.5-2.5V18z" fill="white" /></svg>
                Slackで送る
              </button>
            </div>
          </div>
          <div className="modal-actions">
            <button className="btn btn-secondary">閉じる</button>
            <button className="btn btn-primary">コピー</button>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div className="toast" id="toast"></div>

      {/* SEO補完テキスト（スクリーンリーダー・クローラー向け） */}
      <div style={{position:"absolute",width:"1px",height:"1px",overflow:"hidden",clip:"rect(0,0,0,0)",whiteSpace:"nowrap"}} aria-hidden="true">
        よていくんは無料・登録不要の日程調整ツールです。
        URLをシェアするだけでグループの日程調整が完結します。
        飲み会・懇親会・合コン・サークル・部活・社内MTG・打ち合わせ・勉強会・オンラインイベントなど、あらゆる場面の日程決めに活用できます。
        調整さんと同様に複数人の予定を収集でき、ヒートマップ表示で最適な日時が一目でわかります。
        スケジュール調整・日程候補収集・出欠確認・参加確認・予定合わせ・日時投票にも対応しています。
        LINEグループ・Slack・メール・SNSでURLをシェアするだけで回答を集められます。
        スマホ・PCどちらからでも快適に使えます。
        15分・30分・1時間単位の細かい時間スロット設定が可能です。
      </div>

      <Script src="/app.js" type="module" strategy="afterInteractive" />
    </>
  );
}
