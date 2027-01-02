import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DownloadForm from "./DownloadForm";
import ReportBehavior from "./ReportBehavior";
import "./report-005.css";

// Source: NSI_Report_005_Double_Decoding01023.html.
// The TOC rail / mobile FAB / drawer and the article body are injected as HTML;
// the PRACTICE / DOWNLOAD section is JSX because it hosts the PDF-download form.
// The scroll-spy, drawer and figure-toggle script lives in ReportBehavior.
const htmlNav = `
<!-- Desktop Floating TOC Rail -->
<nav class="toc-rail" aria-label="レポート目次">
  <button data-toc="summary"><span class="dot"></span><span class="lbl">要約</span></button>
  <button data-toc="s1"><span class="dot"></span><span class="lbl">序章 能動態から中動態へ</span></button>
  <button data-toc="s2"><span class="dot"></span><span class="lbl">第1章 入口と交渉的読み</span></button>
  <button data-toc="s3"><span class="dot"></span><span class="lbl">第2章 第1のデコーディング</span></button>
  <button data-toc="s4"><span class="dot"></span><span class="lbl">第3章 第2のデコーディング</span></button>
  <button data-toc="s5"><span class="dot"></span><span class="lbl">第4章 企業コミュニケーション</span></button>
  <button data-toc="s6"><span class="dot"></span><span class="lbl">結び</span></button>
  <button data-toc="dl"><span class="dot"></span><span class="lbl">資料ダウンロード</span></button>
</nav>

<!-- Mobile FAB & Drawer -->
<div class="fab-row">
  <button class="fab secondary" id="tocOpen" type="button">目次</button>
  <a class="fab" href="#dl">資料DL</a>
</div>
<div class="toc-drawer" id="tocDrawer">
  <div class="panel">
    <button class="close" id="tocClose" type="button">閉じる ✕</button>
    <h5>CONTENTS — NSI REPORT #005</h5>
    <a href="#summary">要約（EXECUTIVE SUMMARY）</a>
    <a href="#s1">序章　能動態から中動態へ</a>
    <a href="#s2">第1章　入口の崩壊と「交渉的読み」の常態化</a>
    <a href="#s3">第2章　第1のデコーディング：機械はどう読み、どこで歪むか</a>
    <a href="#s4">第3章　第2のデコーディング：「欲望の触媒」仮説と人間側の逆流</a>
    <a href="#s5">第4章　「二人の読み手」に向けた企業コミュニケーションの再設計</a>
    <a href="#s6">結び　「AIに選ばれる」の誤解を超えて</a>
    <a href="#refs">REFERENCES / AUTHOR</a>
    <a href="#dl">PRACTICE &amp; DOWNLOAD</a>
  </div>
</div>


`;

const htmlMain = `


<!-- ============ HERO ============ -->
<section class="hero">
  <div class="hero-bg" aria-hidden="true">
    <svg viewBox="0 0 1400 760" width="100%" height="100%" preserveAspectRatio="xMaxYMid slice">
      <defs>
        <linearGradient id="hRay1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#5C85F5" stop-opacity="0"/>
          <stop offset="50%" stop-color="#5C85F5" stop-opacity=".28"/>
          <stop offset="100%" stop-color="#D49A3A" stop-opacity=".22"/>
        </linearGradient>
      </defs>
      <!-- Subtle architectural grid -->
      <g stroke="#FFFFFF" stroke-opacity=".035" stroke-width="1">
        <line x1="0" y1="160" x2="1400" y2="160"/><line x1="0" y1="320" x2="1400" y2="320"/>
        <line x1="0" y1="480" x2="1400" y2="480"/><line x1="0" y1="640" x2="1400" y2="640"/>
        <line x1="880" y1="0" x2="880" y2="760"/><line x1="1120" y1="0" x2="1120" y2="760"/>
      </g>
      <!-- Double Decoding prism motif (right side) -->
      <g fill="none">
        <path d="M740,140 C860,180 920,250 1000,320" stroke="url(#hRay1)" stroke-width="1.3"/>
        <path d="M760,240 C870,260 930,295 1000,320" stroke="url(#hRay1)" stroke-width="1.1"/>
        <path d="M750,360 C865,350 930,335 1000,320" stroke="url(#hRay1)" stroke-width="1.5"/>
        <path d="M770,480 C875,440 940,380 1000,320" stroke="url(#hRay1)" stroke-width="1.1"/>
        <!-- Prism 1 (Machine Layer) -->
        <polygon points="1000,200 1090,320 1000,440 910,320" stroke="#5C85F5" stroke-opacity=".35" stroke-width="1.2" fill="#2B5CE6" fill-opacity=".06"/>
        <!-- Prism 2 (Human Layer) -->
        <polygon points="1170,200 1260,320 1170,440 1080,320" stroke="#D49A3A" stroke-opacity=".35" stroke-width="1.2" fill="#9A6212" fill-opacity=".06"/>
        <!-- Diverging reading paths -->
        <path d="M1260,320 C1310,270 1350,235 1400,220" stroke="#5C85F5" stroke-opacity=".32" stroke-width="1.2"/>
        <path d="M1260,320 L1400,320" stroke="#D49A3A" stroke-opacity=".55" stroke-width="1.8"/>
        <path d="M1260,320 C1310,370 1350,410 1400,430" stroke="#9AA7BA" stroke-opacity=".32" stroke-width="1.2"/>
      </g>
      <circle cx="1000" cy="320" r="3.5" fill="#5C85F5" fill-opacity=".8"/>
      <circle cx="1170" cy="320" r="3.5" fill="#D49A3A" fill-opacity=".85"/>
    </svg>
  </div>

  <div class="hero-inner">
    <div class="hero-badge">
      <span class="dot-dual"><i></i><i></i></span>
      NSI REPORT #005 / THESIS
    </div>
    <h1>AI×生活者の<br>「<em>二重デコーディング</em><span class="h1-en">（Double Decoding）</span>」</h1>
    <div class="en-sub">「AIに選ばれる」の誤解を超えて――AI時代の生活者の情報行動と、企業コミュニケーションの再設計</div>
    <p class="jp-sub">生活者はAIに買い物を「代行」させているのではない。<br>機械が読み換えた世界を、もう一度自分の文脈で読み直している。</p>
    <p class="desc">生成AIが検索と購買の入口に立ちはだかるなか、「AIに選ばれるための最適化（GEO）」が急速に語られ始めている。しかし、国内外の最新データと実証研究を丹念に突き合わせると、浮かび上がるのは技術決定論とは異なる景色だ。探索はAIに委ねられ、欲望の形成すらAIとの対話のなかで進む一方、お金を払い責任を引き受ける瞬間、生活者はかつてなくシビアに主導権を握り直す。本稿は、メディア論の古典「エンコーディング／デコーディング」と「中動態」という視座から、AIと生活者が入れ子になって読み合う構造を「二重デコーディング」として定式化し、企業コミュニケーションとブランド資産の再設計を論じる。</p>
    <div class="byline">
      <span>天野 彬 / Akira Amano — DCXforce Chief Strategy Officer, New Strategy Institute Founding Director</span>
    </div>

    <div class="stats">
      <div class="stat is-ai">
        <b>−62.7%</b>
        <span>日本の情報収集型検索でAI概要が表示された際の、検索1位CTR低下率</span>
        <small>Ahrefs（2026年6月実測／同年7月公開）</small>
      </div>
      <div class="stat is-human">
        <b>82.5%</b>
        <span>生成AIで得た情報を、毎回またはたまにファクトチェックしているAI利用経験者</span>
        <small>電通 第5回「AIに関する生活者意識調査」（2026年12月）</small>
      </div>
      <div class="stat is-wall">
        <b>62.7%</b>
        <span>AIを使っている人でも、「購入・決済までAIに任せてよい商材はない」</span>
        <div class="wall"><span class="wall-k">5,000円の壁<small>揺れ戻しの閾値</small></span><p>任せてよいと答えた層でも、1回あたりの上限は<b>約6割が5,000円未満</b>。お金を払い、責任を負う段になると、生活者は主導権を取り戻す。</p></div>
        <small>電通 第5回調査（2026年12月／n=3,000・AI利用経験者母数）</small>
      </div>
    </div>
  </div>
</section>

<!-- ============ TOC BAND ============ -->
<div class="toc-band">
  <div class="evidence">
    <div class="toc-title">CONTENTS — NSI REPORT #005</div>
    <ol>
      <li><a href="#summary"><span>要約</span>EXECUTIVE SUMMARY</a></li>
      <li><a href="#s1"><span>序章</span>能動態から中動態へ——「二重デコーディング」という視座</a></li>
      <li><a href="#s2"><span>第1章</span>入口の崩壊と「交渉的読み」の常態化</a></li>
      <li><a href="#s3"><span>第2章</span>第1のデコーディング——機械はどう読み、どこで歪むか</a></li>
      <li><a href="#s4"><span>第3章</span>第2のデコーディング——「欲望の触媒」仮説と人間側の逆流</a></li>
      <li><a href="#s5"><span>第4章</span>「二人の読み手」に向けた企業コミュニケーションの再設計</a></li>
      <li><a href="#s6"><span>結び</span>「AIに選ばれる」の誤解を超えて</a></li>
      <li><a href="#refs"><span>付録</span>参考文献・著者プロフィール・資料ダウンロード</a></li>
    </ol>
  </div>
</div>

<!-- ============ 00 EXECUTIVE SUMMARY ============ -->
<section class="section section--paper" id="summary">
  <div class="essay">
    <span class="eyebrow">EXECUTIVE SUMMARY</span>
    <div class="summary-box">
      <div class="summary-lead">AIに選ばれることは、もはや終点ではない。<br>ブランドは「機械の読み」と「人間の監査」という二つの関門に晒されている。</div>
      <ol class="summary-list">
        <li>
          <span class="sn">01</span>
          <div>
            <b>「探索の入口」は激変したが、生活者は決定権を手放していない。</b>
            <p>日本の検索1位CTRはAI概要の表示によって6割超低下し、Z世代は商品・サービスの疑問解消でもWeb検索より先に生成AIを開く。しかし同時に、AI利用経験者の8割超が情報を確かめ直し、6割超が「決済まで任せられる商材はない」と答えている。探索の委任と、決定・信頼の自衛がせめぎ合っている。</p>
          </div>
        </li>
        <li>
          <span class="sn">02</span>
          <div>
            <b>AI時代の情報行動は、直線モデルではなく「二重デコーディング（Double Decoding、以下DD）」である。</b>
            <p>かつての「ググる」「タグる」は生活者に明確な主体性があった能動態の概念だった。フィードによる中動態化を経た現在、ブランド（およびファンや第三者）が発した情報は、まずAIに読み解かれて書き直され（第1のデコーディング）、その合成物を生活者が自らの文脈で読み直す（第2のデコーディング）。人間とアーキテクチャの動きが絡み合った入れ子構造が、いま起きていることの本質である。</p>
          </div>
        </li>
        <li>
          <span class="sn">03</span>
          <div>
            <b>生活者はAIの答えを「交渉的に」読み、5,000円を境に能動態へ揺れ戻す。</b>
            <p>探索や壁打ちの局面では、AIは人間の欲望を代行するのではなく「触媒」する中動態のパートナーとして機能し得る（NSIの仮説）。だが、お金を払う行為は「誰が選んだのか」という責任の帰属を迫る。そこに「5,000円の壁」に象徴される揺れ戻しの閾値が生まれ、さらにAI量産コンテンツ（スロップ）へは強い拒絶（対抗的読み）が向かっている。</p>
          </div>
        </li>
        <li>
          <span class="sn">04</span>
          <div>
            <b>企業は「二人の読み手」に向けてエンコードし直す必要がある。</b>
            <p>小手先のGEO最適化は全社が取り組めば効果が相殺され、安易なAI量産は人間からの信頼を削る。問われているのは、①AIの狭い検討集合を突破するために、ファンや第三者という「外部エンコーダー」を育てること、②生活者がブランドにかけるデューデリジェンス（DD）に耐える「確証のアンカー」として公式情報を整備すること、の二本柱である。</p>
          </div>
        </li>
      </ol>
    </div>
  </div>
</section>

<!-- ============ 01 PROLOGUE ============ -->
<section class="section section--white" id="s1">
  <div class="essay">
    <div class="chapter-head">
      <span class="chapter-num">序</span>
      <div class="chapter-titles">
        <span class="chapter-en">PROLOGUE — From Active Voice to Middle Voice</span>
        <h2 class="chapter-jp">能動態から中動態へ——「二重デコーディング」という視座</h2>
      </div>
    </div>

    <p>「これからは検索ではなくAIに聞く時代だ」「AIに選ばれなければ比較検討のテーブルにすら載らない」。2026年に入り、マーケティングの現場ではGEO（Generative Engine Optimization）やLLMO（Large Language Model Optimization）といった言葉が急速に市民権を得た。</p>
    <p>入口が変わっていること自体は事実である。しかし、そこで語られる議論の多くは、ある暗黙の前提に立っている。「生活者はAIの答えをそのまま受け入れ、やがて買い物もすべてAIに任せるようになる」という技術決定論だ。この前提に立てば、企業の仕事は「いかにしてAIのアルゴリズムに好かれるか」という一点に収斂する。</p>
    <p>だが、いま生活者の手元で起きている現実は、それほど単純ではない。</p>
    <p>かつて筆者が提唱した、「ググるからタグるへ」というシフトは生活者に明確な主体性があった<strong>能動態</strong>の概念だった。ここで「タグる」と呼んだのは、ハッシュタグ検索という個別機能のことではない。情報の権威が検索エンジンのリンク構造（PageRank）から等身大の人のネットワークへと移り、生活者が自らの手で信頼できる声を手繰り寄せるようになった——その構造の転換を名指した概念である。「私が探し、私が手繰り寄せる」。主語はつねに人間の側にあった。</p>
    <p>提唱者自身の手で言えば、「タグる」はすでに賞味期限を迎えた概念である。いまやハッシュタグを付けるかどうかはほとんど意味を持たず、情報を差配しているのはアルゴリズムだからだ。だが、この概念が本当に問うていた「情報の権威はどこから来るのか」という問いそのものは、いまも有効である。本稿は、その問いをAIの時代にもう一度立て直す試みでもある。</p>
    <p>ところが、その後のソーシャルメディアにおけるアルゴリズムの進化——TikTokの「おすすめ」に代表されるフィードの時代——は、この牧歌的な前提を静かに書き換えた。生活者は自ら探すのをやめ、画面に流れてくる情報を受け取るようになった。しかしそれは、単なる一方的な「受動」でもない。流れてくるおすすめは、過去の自分の視聴時間や滞在、スキップといった無意識の行動によって最適化されたものだからである。</p>
    <p>哲学者の國分功一郎が『中動態の世界』で掘り起こしたように、そこでは「する（能動）」と「される（受動）」の二択が通用しない<sup>[3]</sup>。選んだのは私なのか、アルゴリズムなのか、境界線が溶けていく。情報行動は、このフィード期を通じて深く<strong>中動態化</strong>したのである。</p>
    <p>そして現在、生成AIの普及によって、興味深いねじれが起きている。チャット窓に向かい、自らの状況や悩みを言葉にして打ち込むという意味で、生活者の「問いかけ」は戻ってきた。しかし、膨大な情報源にあたり、候補を絞り込み、文章として要約する実行のプロセスは、もはや自分の手にはない。能動性が戻ったように見えて、その実行は機械に委ねられ、さらにAIの出力は生活者自身の問い方や対話履歴と絡み合って生成される。中動態は終わったのではない。一段、深化したのである。</p>
  </div>

  <div class="evidence">
    <div class="tbl-wrap">
      <table>
        <thead>
          <tr><th style="width:16%">時代</th><th style="width:22%">態（主体性の所在）</th><th style="width:20%">概念</th><th>構造の特徴</th></tr>
        </thead>
        <tbody>
          <tr>
            <td class="td-strong">検索の時代</td>
            <td>能動態</td>
            <td class="td-strong">ググる</td>
            <td>人がキーワードを入れ、リンク構造に基づく文書を自ら探す</td>
          </tr>
          <tr>
            <td class="td-strong">ソーシャルの時代</td>
            <td>能動態（ネットワークを手繰る）</td>
            <td class="td-strong">タグる</td>
            <td>人が等身大の生の声を手繰り寄せ、情報の権威を自ら引き寄せる</td>
          </tr>
          <tr>
            <td class="td-strong">フィードの時代</td>
            <td>中動態</td>
            <td>（おすすめフィード）</td>
            <td>受け身に見えて、自分の行動履歴が推薦を形づくる。「する／される」の境界が溶ける</td>
          </tr>
          <tr>
            <td class="td-strong" style="background:var(--human-pale);">AIの時代</td>
            <td style="background:var(--human-pale);"><strong>中動態の深化（入れ子化）</strong></td>
            <td class="td-strong" style="background:var(--human-pale);color:var(--human);">二重デコーディング</td>
            <td style="background:var(--human-pale);">機械の読みと人間の読みが入れ子になり、中動態への没入と能動態への揺れ戻しが交錯する</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="tbl-caption">FIG. 1 — 生活者の情報行動の系譜：能動態から中動態、そして「二重デコーディング」へ（NSI作成）</p>
  </div>

  <div class="essay" style="margin-top:2.2rem;">
    <p>この複雑な現実を、「AISASのAI版」のような一本道の直線モデルや、キャッチーな造語で捉えることには限界がある。なぜなら、AI時代の情報行動は「人間だけ」の行動ではなく、生活者の構えとアーキテクチャの動きがほどけない形で絡み合った現象だからである。</p>
    <p>そこで本稿が補助線として導入するのが、メディア論・カルチュラル・スタディーズの古典であるスチュアート・ホールの<strong>「エンコーディング／デコーディング（Encoding / Decoding）」</strong>モデル（1973年）である<sup>[1]</sup>。ホールは、テレビ番組の送り手が意味をコード化（エンコード）し、受け手が自らの社会的文脈からそれを解読（デコード）する過程において、両者は決して対称的ではなく、送り手の意図通りに受け取られるとは限らないと論じた。この視座は、のちにデヴィッド・モーレーによる『Nationwide』オーディエンス研究（1980年）などの実証研究へと受け継がれ、「受け手は一方的に意味を流し込まれる受動的な存在ではない」というメディア研究の伝統を築いた<sup>[2]</sup>。</p>
    <p>もちろん、ホールのモデルはマスメディアと支配的イデオロギーを論じるために作られた理論であり、これを生成AIと生活者の関係に適用するのは意図的な拡張である。しかし、この理論を一段拡張したとき、AI時代の構造が驚くほど明晰に立ち上がる。かつて一往復だったエンコーディングとデコーディングのあいだに、いま「AI」という機械の読み手が割り込んだのである。送り手が発した意味は、まず機械に読まれて書き直され、そのうえで人間に読み直される。本稿はこの構造を<strong>「二重デコーディング（Double Decoding、以下DD）」</strong>と呼ぶ。</p>
  </div>

  <!-- FIG.2 簡易版（骨格） -->
  <figure class="diagram evidence">
    <div class="fig-head">
      <span class="fig-id">FIG. 2 (OVERVIEW) — THE SKELETON OF DOUBLE DECODING</span>
      <h4>二重デコーディングの骨格（簡易版）</h4>
    </div>
    <div class="fig-scroll" style="--fig-w:1000px">
      <svg viewBox="0 0 1040 330" role="img" aria-labelledby="fig1s-t">
        <title id="fig1s-t">二重デコーディングの骨格（簡易版）</title>
        <defs>
          <marker id="arrAi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2B5CE6"/></marker>
          <marker id="arrHu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#9A6212"/></marker>
          <marker id="arrLp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#5B6678"/></marker>
        </defs>
        <rect x="0" y="0" width="1040" height="330" fill="#FFFFFF"/>
        <!-- Box 1 -->
        <rect x="20" y="24" width="290" height="200" rx="4" fill="#F8F7F4" stroke="#D7DCE5" stroke-width="1.5"/>
        <text x="42" y="58" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="600" fill="#5B6678" letter-spacing="1">ENCODING</text>
        <text x="42" y="96" font-family="Shippori Mincho,serif" font-size="24" font-weight="700" fill="#0E141F">多数の送り手</text>
        <text x="42" y="132" font-family="Noto Sans JP,sans-serif" font-size="16" fill="#1A2230">ブランド公式・広告・CS</text>
        <text x="42" y="158" font-family="Noto Sans JP,sans-serif" font-size="16" fill="#1A2230">＋ファン・レビュー・SNS</text>
        <text x="42" y="198" font-family="Noto Sans JP,sans-serif" font-size="14" font-weight="700" fill="#2B5CE6">ブランドは唯一の送り手ではない</text>
        <!-- Arrow 1 -->
        <line x1="314" y1="124" x2="372" y2="124" stroke="#2B5CE6" stroke-width="2.5" marker-end="url(#arrAi)"/>
        <!-- Box 2 -->
        <rect x="378" y="24" width="290" height="200" rx="4" fill="#EBF0FE" stroke="#2B5CE6" stroke-width="2"/>
        <text x="400" y="58" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="600" fill="#2B5CE6" letter-spacing="1">1ST DECODING</text>
        <text x="400" y="96" font-family="Shippori Mincho,serif" font-size="24" font-weight="700" fill="#0E141F">AIが読み、書き直す</text>
        <text x="400" y="132" font-family="Noto Sans JP,sans-serif" font-size="16" fill="#1A2230">第三者の声と公式情報を</text>
        <text x="400" y="158" font-family="Noto Sans JP,sans-serif" font-size="16" fill="#1A2230">狭い候補へ圧縮する</text>
        <text x="400" y="198" font-family="Noto Sans JP,sans-serif" font-size="14" font-weight="700" fill="#2B5CE6">→ 第2章で解剖</text>
        <!-- Arrow 2 -->
        <line x1="672" y1="124" x2="730" y2="124" stroke="#9A6212" stroke-width="2.5" marker-end="url(#arrHu)"/>
        <!-- Box 3 -->
        <rect x="736" y="24" width="284" height="200" rx="4" fill="#FBF3E4" stroke="#9A6212" stroke-width="2"/>
        <text x="758" y="58" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="600" fill="#9A6212" letter-spacing="1">2ND DECODING</text>
        <text x="758" y="96" font-family="Shippori Mincho,serif" font-size="24" font-weight="700" fill="#0E141F">生活者が読み直す</text>
        <text x="758" y="132" font-family="Noto Sans JP,sans-serif" font-size="16" fill="#1A2230">3つの構えで読み、</text>
        <text x="758" y="158" font-family="Noto Sans JP,sans-serif" font-size="16" fill="#1A2230">公式情報で確かめる</text>
        <text x="758" y="198" font-family="Noto Sans JP,sans-serif" font-size="14" font-weight="700" fill="#9A6212">→ 第3章で解剖</text>
        <!-- Loop -->
        <path d="M878,226 L878,286 L165,286 L165,232" fill="none" stroke="#5B6678" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#arrLp)"/>
        <rect x="330" y="272" width="380" height="30" rx="15" fill="#FFFFFF"/>
        <text x="520" y="293" text-anchor="middle" font-family="Noto Sans JP,sans-serif" font-size="15" font-weight="700" fill="#5B6678">購買後の発話が、次の読みの材料になる（還流）</text>
      </svg>
    </div>
    <figcaption>FIG. 2（簡易版）— ブランドのメッセージはもはや直接人間に届かない。機械による読解・書き換えと、人間による読み直し・監査という二段階の構造を経る。各層の具体的な証拠と還流ループを統合した完成版は第3章の末尾に示す。</figcaption>
  </figure>

  <div class="essay">
    <p>NSI（New Strategy Institute）はこれまで、ファンとの文化的領域に蓄積する資本（#001『Fandomain Capital』）、インフルエンサー施策のあとにブランドに残るもの（#002）、市場側の資産と企業側の能力を統合する経営原理（#003『Intangible Integration』）、そして人気が事業・資本へ転換する最前線（#004『Creator Enterprise』）を論じてきた<sup>[38]</sup>。</p>
    <p>本レポート（#005）は、#001でブランド側から提示した「AI Signal」「Share of Answers」という仮説を、<strong>生活者の情報行動と心理の側から検証し直す続編</strong>である。次章以降、まず国内外の実証データから生活者の現在地を確認し（第1章）、続いてAIによる第1のデコーディングの歪み（第2章）、人間による第2のデコーディングの力学と「欲望の触媒」仮説（第3章）、そして「二人の読み手」に向けた企業コミュニケーションの設計図（第4章）へと議論を進めていく。</p>
  </div>
</section>

<!-- ============ 第1章 ============ -->
<section class="section section--paper" id="s2">
  <div class="essay">
    <div class="chapter-head">
      <span class="chapter-num">01</span>
      <div class="chapter-titles">
        <span class="chapter-en">CHAPTER 1 — The Collapse of the Front Door &amp; Negotiated Reading</span>
        <h2 class="chapter-jp">入口の崩壊と「交渉的読み」の常態化</h2>
      </div>
    </div>
    <p class="lede">「調べる入口」はすでに崩壊し、AI経由の購買・リピートも立ち上がり始めた。しかし生活者は単独決済を拒み、「5,000円の壁」と「調べ直し」で主導権を固く握り続けている。</p>

    <p>本レポートの主題は「生活者の情報行動と企業コミュニケーション」である。もっとも、その変化がもっとも鮮明に、かつ定量的に観測されている領域が「検索」と「購買・問い合わせ」の現場であることもまた確かだ。まずは一次データと実測値から、入口で起きている断絶の規模を確認しておきたい。</p>

    <h3 class="subhead">1-1. 「検索してクリックする」時代の終わりと、購買・CS接点の地殻変動</h3>
    <p>変化の速度は、意識調査よりも実測ログに容赦なく表れている。</p>
    <p>SEO分析大手のAhrefsが2026年7月に公表した調査によれば、日本の情報収集型キーワードにおいてGoogleのAI概要（AI Overviews）が表示された場合、自然検索1位ページのクリック率（CTR）低下率は、2025年12月の−38%から、わずか半年後の2026年6月には<strong>−62.7%</strong>へと急落した（米国は−58%から−68.8%）<sup>[5]</sup>。AI概要が表示されたケースの1位CTRは、わずか<strong>9.0%</strong>にとどまる。米国のPew Research Center（2025年7月、米国成人900人の実閲覧ログ）やBain &amp; Company（2025年2月、米国1,117人）が先行して指摘していた「ゼロクリック検索」の波は、2026年に入り日本の検索画面でも決定的な現実となった<sup>[6][7]</sup>。</p>
    <p>一方で、AIを経由してサイトへ到達する訪問者の「質」は劇的に変わっている。Adobe Analyticsが米国小売サイト1兆回超の訪問ログを分析した調査（2026年4月）では、2026年1〜3月のAI経由の流入は前年比+393%へ急増し、2026年3月時点でAI経由訪問のコンバージョン率（CVR）は通常流入より42%高かった（1年前は38%低かった）<sup>[8]</sup>。さらに決済と商取引の実数を見ても、AIを介した購買はもはや未来予測ではない。米決済大手Stripeのチーフエコノミストが2026年11月に公表したデータによれば、同社のAIエージェント向け決済「Link Agent Wallet」の日次決済額は、9月初旬から11月中旬の約2か月半で約80倍に増加した<sup>[9]</sup>。絶対額は非公表であり普及規模の断定は避けるべきだが、初回購入から30日以上観測できた顧客の<strong>56%</strong>が2回目の購買を行っており、物珍しさを超えた反復利用が始まっている。Shopifyの2026年第3四半期決算資料でも、加盟店へのAI経由トラフィックは前年同期比2.6倍、AI検索起点の注文は3.3倍に達した<sup>[10]</sup>。</p>
    <p>しかも、入口の交代は「買う前」の探索にとどまらない。LINEヤフーコミュニケーションズが2026年7月に発表した「生成AI時代の問い合わせ前行動に関する調査」（全国18〜79歳男女1,066名）によれば、商品・サービスについて困った・確認したいと思った際、<strong>回答者全体の83.6%</strong>がWeb検索（39.2%）、生成AI（28.9%）、動画・SNS（15.5%）といった企業公式チャネル以外の外部接点を最初に利用していた<sup>[11]</sup>。企業の公式サイト・FAQ・公式アプリ・LINE公式アカウント（7.7%）やカスタマーサポート（4.3%）を最初に開く人は計<strong>12.0%</strong>にとどまる。とりわけZ世代（18〜29歳）では、最初の相談先として<strong>生成AI（35.9%）がWeb検索（31.7%）を上回り最多</strong>となった。</p>
    <p>しかし、この調査には極めて重要な続きがある。最初に使った手段で「完全に解決した／完全に確認できた」と答えた人は全体の<strong>16.7%</strong>にとどまった一方、手段別の完全解決率で最も高かったのは<strong>企業のカスタマーサポート（30.4%）</strong>だったのだ。購買前だけでなく、購買後のサポート領域においても「入口はAI・外部へ移ったが、確実な解決と裏取りは公式に残る」という分業がくっきりと浮かび上がっている。</p>

    <h3 class="subhead">1-2. 「日本の生活者はどれくらいAIを使っているか」——物差しを揃える</h3>
    <p>AIの利用実態をめぐる国内調査は2026年に入り急増したが、数字をそのまま並べると激しい錯覚が生じる。ある調査は「利用率は2割台」と言い、別の調査は「6割超がAIの提案をそのまま採用した」と報じるからだ。</p>
    <p>ばらつきの正体は、調査ごとの<strong>「母集団（生活者全体か、AI利用者のみか）」</strong>と<strong>「利用の定義（単なる利用経験か、検索か、買物か、決済委任か）」</strong>の違いにある。たとえば、NTTデータ（2026年9月）の「69.7%がAIの提案をそのまま採用した」という数字は「AIで買物した人」が母数であり、生活者全体の7割ではない<sup>[16]</sup>。同様に、博報堂買物研究所（2026年6月）の「60.0%が最終決定を任せたい」も「買物でAIを使う人」が母数である<sup>[15]</sup>。</p>
    <p>議論の足場を固めるため、国内外の主要一次調査を「関与の深さ（Lv.1〜Lv.5）」と「母集団」の同じ物差しに並べ直したのが、以下のFIG.3である。</p>
  </div>

  <!-- FIG.3 (チャート0) -->
  <div class="evidence" style="margin-top:1.5rem;">
    <div style="display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:.8rem;margin-bottom:.6rem;">
      <span class="eyebrow">FIG. 3 — ALIGNING THE YARDSTICK</span>
      <span class="mono" style="font-size:.7rem;color:var(--muted);">母集団の混同を防ぐ5段階整理</span>
    </div>
    <h4 style="font-size:1.15rem;margin-bottom:.9rem;">バラつくAI利用率を同じ物差しに揃える（Lv.1〜Lv.5）</h4>
    <div class="tbl-wrap" style="margin-top:0;">
      <table>
        <thead>
          <tr>
            <th style="width:17%">段階（関与の深さ）</th>
            <th style="width:21%">出典・発表時期</th>
            <th style="width:20%">母集団の厳密な定義</th>
            <th style="width:18%">確定数値</th>
            <th>読み解き（ここを混ぜてはいけない）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="td-strong"><span class="mono" style="color:var(--ai);display:block;font-size:.72rem;">LV.1</span>利用経験</td>
            <td>総務省『令和8年版 情報通信白書』（2026.7）<sup>[12]</sup></td>
            <td><span class="pill pill--all">生活者全体</span><br>日米独中の個人</td>
            <td><span class="num-big is-ai">58.8%</span><br><span style="font-size:.78rem;color:var(--muted);">15〜19歳 91.7%<br>60代 33.5%</span></td>
            <td>過半数を突破したが世代断層が極端に大きい。米国（75.6%）・中国（93.6%）に次ぐ水準。</td>
          </tr>
          <tr>
            <td class="td-strong"><span class="mono" style="color:var(--ai);display:block;font-size:.72rem;">LV.2</span>検索で利用</td>
            <td>サイバーエージェント GEOラボ（2026.9）<sup>[13]</sup></td>
            <td><span class="pill pill--all">生活者全体</span><br>15〜69歳（n=9,278）</td>
            <td><span class="num-big is-ai">52.3%</span><br><span style="font-size:.78rem;color:var(--muted);">2025年5月 21.3%から急増</span></td>
            <td>情報探索の入口としては既にマジョリティ化。検索併用者の46.6%が検索の半分以上をAIへ切替。</td>
          </tr>
          <tr>
            <td class="td-strong"><span class="mono" style="color:var(--ai);display:block;font-size:.72rem;">LV.3</span>買物で利用</td>
            <td>博報堂買物研究所（2026.6）<sup>[15]</sup><br>McKinsey（2026.10）<sup>[19]</sup></td>
            <td><span class="pill pill--all">生活者全体</span><br>博報堂：スクリーニング2万人<br>McKinsey：18歳以上一般人口（11カ国 n=9,988）</td>
            <td><span class="num-big">24.6%</span><br><span class="num-big">37%</span><br><span style="font-size:.78rem;color:var(--muted);">11カ国最下位／世界平均53%</span></td>
            <td>買物行動に絞ると、日本全体ではまだ2〜3割台。中国80%・インド76%・米国48%に遅れる。</td>
          </tr>
          <tr>
            <td class="td-strong"><span class="mono" style="color:var(--human);display:block;font-size:.72rem;">LV.4</span>提案採用・決定委任の意向</td>
            <td>電通 第5回調査（2026.12）<sup>[18]</sup><br>NTTデータ（2026.9）<sup>[16]</sup><br>博報堂買物研究所（2026.6）<sup>[15]</sup></td>
            <td><span class="pill pill--sub">AI利用者・買物経験者のみ</span><br>電通：AI利用経験者（n=3,000）<br>NTT：AI買物経験者のみ<br>博報堂：買物AI利用者（n=1,276）</td>
            <td>提案購入 <span class="num-big">34.2%</span><br>提案採用 <span class="num-big">69.7%</span><br>決定委任 <span class="num-big">60.0%</span></td>
            <td><strong>分母がAI利用者・買物経験者に絞られている</strong>ため高く見える。生活者全体の割合と混同してはならない。</td>
          </tr>
          <tr>
            <td class="td-strong" style="background:var(--human-pale);"><span class="mono" style="color:var(--human);display:block;font-size:.72rem;">LV.5</span>決済まで単独委任</td>
            <td style="background:var(--human-pale);">電通 第5回調査（2026.12）<sup>[18]</sup><br>BCG（2026.10）<sup>[20]</sup></td>
            <td style="background:var(--human-pale);"><span class="pill pill--sub">AI利用経験者（電通）</span><br><span class="pill pill--all">消費者全体（BCG）</span></td>
            <td style="background:var(--human-pale);">任せられる商材なし <span class="num-big is-human">62.7%</span><br><span style="font-size:.78rem;color:var(--muted);">可の層でも約6割が5,000円未満</span><br>単独決済可 <span class="num-big is-human">4%</span></td>
            <td style="background:var(--human-pale);"><strong>すでにAIを使っている層ですら、6割超が決済委任を拒否</strong>する。ここに決定的な断絶がある。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="tbl-caption">FIG. 3 — 国内外の主要一次調査における母集団と関与段階の対照表（NSI作成）。調査間の数値の差は、普及率の矛盾ではなく「母集団の切り方」と「関与段階の壁」を反映している。</p>
  </div>

  <div class="essay" style="margin-top:2.4rem;">
    <p>この整理表が暴き出すのは、単純な「普及の遅れ」ではない。<strong>「調べる（Lv.2）」と「決済を任せる（Lv.5）」のあいだに横たわる、深い断絶</strong>である。</p>

    <h3 class="subhead">1-3. ホールの「3つの読み」と、5,000円という「揺れ戻しの閾値」</h3>
    <p>では、生活者はAIが返してきた答えを、どのような構えで読んでいるのか。ここで、序章で導入したスチュアート・ホールの枠組みが効いてくる。ホールは、受け手のデコーディングを三つの位置——送り手の意味をそのまま受け入れる<strong>「支配的（優先的）読み」</strong>、大枠は受け入れつつ自らの条件や文脈に合わせて修正・折衝する<strong>「交渉的読み」</strong>、そして送り手の前提や意図そのものを拒絶する<strong>「対抗的読み」</strong>——に分類した<sup>[1]</sup>。</p>
    <p>国内外の調査データをこの三つの位置に照らし合わせると、一見矛盾していた数字が一つの構造として整然と収まる。なお、以下の各調査は母集団が異なるため、三つの読みの「割合の分布」を比較するものではない。それぞれの読みの位置が市場に実在することを示す証拠として確認したい。</p>
  </div>

  <div class="evidence">
    <div class="reading-grid">
      <div class="reading-card">
        <div class="rc-tag">DOMINANT READING</div>
        <h4>① 支配的（優先的）読み<br><span style="font-size:.82rem;font-weight:400;color:var(--muted);">AIの提案をそのまま受け入れる</span></h4>
        <p>探索から選定までを中動態のまま委ね、AIの推薦結果を素直に採用する構え。低リスク・日用品などで成立しやすい。</p>
        <div class="rc-ev">
          ・AI買物経験者の<b>69.7%</b>が「AIの提案をそのまま採用した」（NTTデータ、2026.9）<sup>[16]</sup><br>
          ・商品検討の初手にAIを使う層（31.3%）のうち<b>87.5%</b>に「AIだけで調べ終えた経験」あり（GMO NIKKO、2026.10）<sup>[14]</sup>
        </div>
      </div>

      <div class="reading-card is-main">
        <div class="rc-tag">NEGOTIATED READING ★主戦場</div>
        <h4>② 交渉的読み<br><span style="font-size:.82rem;font-weight:400;color:var(--muted);">受け入れつつ、確かめ、調整する</span></h4>
        <p>AIのスピードや網羅性を活用しながらも、正確性と最終判断は自分の手元に残し、検索や公式情報で裏を取る構え。</p>
        <div class="rc-ev">
          ・AI検索日常利用者の<b>87.4%</b>が「検索エンジンで確認」（PLAN-B、2026.6）<sup>[17]</sup><br>
          ・AI利用経験者の<b>82.5%</b>がファクトチェック実施（電通、2026.12）<sup>[18]</sup><br>
          ・AIを使っていても<b>62.7%</b>が「決済まで任せてよい商材はない」（電通、2026.12）<sup>[18]</sup>——探索は委ね、決定は手元に残す<br>
          ・海外でも単独決済可は<b>4%</b>（BCG）<sup>[20]</sup>、米国AI買物者の<b>54%</b>が「全部確認し直し」（Gartner）<sup>[21]</sup>
        </div>
      </div>

      <div class="reading-card is-opp">
        <div class="rc-tag">OPPOSITIONAL READING</div>
        <h4>③ 対抗的読み<br><span style="font-size:.82rem;font-weight:400;color:var(--muted);">AIの答えやAI頼みの発信を拒む</span></h4>
        <p>AIの出力や、責任ある人間の姿が見えないAI量産の企業発信を、前提ごと撥ねつける構え。誤答の経験や「手抜き」への不信が引き金になる。</p>
        <div class="rc-ev">
          ・お気に入りでもAI多用ブランドは信頼低下<b>40%</b>、Z世代<b>54%</b>（Fractl、第3章で詳述）<sup>[34]</sup><br>
          ・低品質・不気味なAI広告でブランド印象が悪化<b>42%</b>（DoubleVerify、2026.7）<sup>[35]</sup><br>
          ・AI検索が従来検索より役立つとの実感は<b>82%→54%</b>へ低下（Fractl）<sup>[34]</sup>
        </div>
      </div>
    </div>
    <p class="small-note" style="margin-bottom:2rem;">※注記：上記3つのカードは、それぞれ異なる母集団（生活者全体／AI利用経験者／AI買物経験者／AI検索日常利用者）の調査結果であり、割合の大小を直接比較して分布を示すものではない。3つの読みの構えが市場に実在する証拠として配置している。</p>
  </div>

  <div class="essay">
    <p>電通の第5回調査（2026年12月）におけるAI検索と従来の検索エンジンの使い分けも、交渉的読みの実態をくっきり映し出している<sup>[18]</sup>。「検索スピード」（AI重視40.7% vs 検索38.7%）や「情報の網羅性」（37.8% vs 38.5%）は拮抗する一方、<strong>「検索の正確さ」（検索62.0% vs AI 13.1%）</strong>と<strong>「出典の分かりやすさ」（49.6% vs 25.0%）</strong>では依然として検索エンジンが圧倒している。米国でもPYMNTS Intelligence（2026年10月、米国2,191人）が直近のAI経由購入の59.7%はAmazon、ブランド自社サイトは6.3%にとどまると報告し、「調べ方は変わったが、どこで買うかはまだ変わっていない」と結論づけた<sup>[22]</sup>。</p>
    <p>ここから導かれる第一の結論は明快だ。<strong>生活者は、AIの答えを「交渉的に」読んでいる。</strong></p>
    <p>米広告会社Horizon Mediaの研究部門（Horizon Futures、2026年）は、購買の合理化をAIに期待しながらも最終的な決定権は手放したくないという矛盾を<strong>「コントロールのパラドックス（Control Paradox）」</strong>、AI主導の購買に伴う心理的不安を<strong>「オートメーション・ハングオーバー（Automation Hangover）」</strong>と呼んだ<sup>[23]</sup>。</p>
    <p>では、なぜこのパラドックスが起きるのか。外部の用語を借りて終わるのではなく、序章で置いた「中動態」の理論からその理由を説明しておきたい。國分功一郎の整理において、能動／受動という言語は、突き詰めれば<strong>「意志と責任の帰属を問う言語」</strong>である<sup>[3]</sup>。探索や比較の段階では、生活者はAIとのやり取りという中動態のなかに心地よく身を委ねることができる。しかし、いざ財布を開き、お金を払う瞬間は違う。決済という行為は、「誰がそれを選び、失敗したときに誰が責任を負うのか」という責任の帰属を容赦なく人間に突きつけるのだ。</p>
    <p>だからこそ、生活者は決済の手前で中動態からハッと我に返り、検索し直し、公式情報を検め、最終決定を自分の手に引き戻す。つまり<strong>「コントロールのパラドックス」の正体は、中動態に巻き込まれた状態から、責任を引き受けるために能動態を取り戻そうとする揺れ戻し</strong>なのである。</p>
    <p>この揺れ戻しが起きる境界線を示す象徴的なデータが、電通 第5回調査の「金額上限」である<sup>[18]</sup>。同調査で「購入・決済まで任せてもよい商材がある」と答えた層に限っても、1回あたりに任せてもよい上限額は<strong>約6割が5,000円未満</strong>（平均約2.3万円／週4日以上の高頻度利用者でも約2.9万円）にとどまった。任せてもよい商材の1位は「日用品・消耗品」（17.7%）、2位は「食品・飲料」（14.5%）である。</p>
    <p>この<strong>5,000円というラインは、単なる金額の上限ではない。中動態から能動態への「揺れ戻しの閾値」</strong>である。失敗しても痛手が小さい日用品であれば中動態（支配的読み）のまま通過させられるが、それを超えた瞬間、責任の帰属が意識され、生活者は交渉的読みあるいは対抗的読みへと構えを切り替える。McKinseyの11カ国調査（2026年10月、AIユーザーn=11,088）でも、アイデア獲得（汎用AI 45% vs 小売独自AI 23%）や商品比較（50% vs 29%）では汎用AIが約2倍圧倒するにもかかわらず、<strong>決済完了の段階では汎用AI 14% vs 小売独自AI 15%</strong>と逆転しているのも、同じ揺れ戻しの表れに他ならない<sup>[19]</sup>。</p>

    <div class="pull">
      <span>探索は中動態に委ねられる。だが決済は、責任の帰属を迫る。</span>
      <span>「5,000円の壁」とは、生活者が能動態を取り戻す、揺れ戻しの閾値である。</span>
    </div>
  </div>
</section>

<!-- ============ 第2章 ============ -->
<section class="section section--dark" id="s3">
  <div class="essay">
    <div class="chapter-head">
      <span class="chapter-num">02</span>
      <div class="chapter-titles">
        <span class="chapter-en">CHAPTER 2 — The First Decoding — How Machines Read &amp; Distort</span>
        <h2 class="chapter-jp">第1のデコーディング——機械はどう読み、どこで歪むか</h2>
      </div>
    </div>
    <p class="lede">AIは無限の選択肢から中立・合理的にベストを選び出しているわけではない。AIにも狭い「検討集合」と癖があり、アルゴリズムの偏りとプラットフォームの分断が「選ばれ方」を歪めている。</p>

    <h3 class="subhead">2-1. AIの「狭い検討集合」——関心市場のエージェント版</h3>
    <p>「AIなのだから、世界中の商品データを瞬時に比較し、最も合理的な最適解を出してくれるはずだ」。そう考える人は多い。しかし実態は異なる。</p>
    <p>米ベンチャーキャピタルのAndreessen Horowitz（a16z）が2026年11月に公表したレポート「Welcome to the B2A Economy: How Agents Buy」は、Muse、Grok Bot、Instinct、Dotsという4種類のAIエージェントに対し、1,270種類の依頼文を用いて計11,307回の実行テストを行った<sup>[24]</sup>。同レポートはAIスタートアップへの投資を行うVCによる発信であり、市場の立ち上がりを前向きに評価する利害を帯びている点には留意が要る。その留保を置いたうえで見ても、実験が示したメカニズムは極めて示唆に富む。</p>
    <p>第一に、<strong>AIエージェントが探索する範囲は意外なほど狭い</strong>。MetaのパーソナルAIエージェント「Muse」は自社の商品カタログから最大50件の候補を取得し、追加でWeb検索を行う場合でも、実際に閲覧する商品ページは平均わずか3ページだった。さらに、あるエージェントが選んだ商品が少なくとも別のもう一つのエージェントにも選ばれる割合は<strong>73%</strong>に達し、4種類すべてが同じ商品を第一候補に挙げたケースも4分の1近くあった。人間が購買時に思い浮かべられるブランドの数に限界があり、記憶と関心が希少資源として争奪される構造を、筆者はこれまで「関心市場」やメンタルアベイラビリティの文脈で論じてきた。いま起きているのは、まさに<strong>「関心市場のエージェント版」</strong>である。無限の処理能力を持つはずのAIにも、探索コストと参照先の制約から生じる<strong>「狭い検討集合」</strong>が存在するのだ。</p>
    <p>第二に、<strong>AIは必ずしも「最安値」を選ばない</strong>。同レポートの275件の販売店比較テストでは、価格が高くても信頼性の高い販売店を推奨した割合が<strong>72%</strong>に達し、同価格であれば返品条件のよい販売店が<strong>86%</strong>のケースで選ばれた。商品スペックや価格以上に、購入後のリスクや販売店の信頼性という「事実の記述」が評価に効いている。</p>
    <p>第三に、そして企業コミュニケーションにとって最も重い事実だが、<strong>AIの参照元において、ブランド自身の声は圧倒的な少数派である</strong>。McKinsey（2025年10月）はAIが参照する情報源のうちブランド自社サイトは5〜10%にすぎないと指摘し<sup>[19]</sup>、AI 10サービスの引用約186万件を分析したGoodieの調査（2026年9月）では、企業の自社コンテンツの引用比率はわずか<strong>2.5%→2.8%</strong>にとどまる一方、SNSからの引用は<strong>4.9%→7.2%</strong>へと拡大していた<sup>[25]</sup>。しかも、その参照元構成はモデルごとに大きく異なり、予告なく書き換わる（7か月で16回の変動）。FractlとSearch Engine Landの共同検証（2026年9〜10月、50クエリ再実行）でも、Google検索のトップ10が数時間後に85%のドメインを維持したのに対し、ChatGPTが同じ引用ドメインを維持した割合はわずか<strong>28%</strong>だった<sup>[34]</sup>。</p>
    <p>ここで、ホールのモデルにおける決定的な更新が必要になる。マスメディアの時代、エンコーダーは放送局や広告主という単一の送り手だった。だがAIの時代、<strong>ブランドはもはや唯一のエンコーダーではない</strong>。機械の読み手（AI）がデコードしているのは、自社サイトという3%未満の一次情報以上に、ファン、レビュー、SNS、メディア、クリエイターといった無数の<strong>「外部エンコーダー」</strong>が発した言葉の集合なのである。</p>

    <h3 class="subhead">2-2. 学術研究が暴く「再エンコードの非対称性」とGEOのジレンマ</h3>
    <p>a16zのような業界レポートが示す傾向は、査読付き論文を含む学術研究の実験によって、さらに厳しい角度から裏づけられている。ホールは「エンコードとデコードは対称的ではない」と強調したが<sup>[1]</sup>、機械が間に挟まることで、その非対称性と選択の歪みは構造的に増幅している。</p>
  </div>

  <div class="evidence">
    <div class="ev-grid">
      <div class="ev-card">
        <div class="ev-kicker">ACADEMIC 01 — CHU &amp; HOU (2026) / AGGARWAL ET AL. (KDD 2024)</div>
        <div class="ev-metric">星 0.1 差<span>で優位が崩壊</span></div>
        <h4>GEOの「社会的ジレンマ」と評判の脆さ</h4>
        <p>Aggarwalほか（2024）は書き方の工夫でAI回答内の可視性を最大40%高める手法をGEOと名付けた<sup>[26]</sup>。しかしChu &amp; Hou（2026）は、同性能なら有名ブランドが推薦されるものの、競合の評価の星が0.1強上回るだけで優位が崩壊すること、そして<strong>全社が同じGEOを行うと効果はほぼゼロに相殺される一方、やらない企業だけ脱落する社会的ジレンマ</strong>に陥ることを実証した<sup>[27]</sup>。</p>
      </div>

      <div class="ev-card">
        <div class="ev-kicker">ACADEMIC 02 — ALLOUAH ET AL. (COLUMBIA UNIV., 2025)</div>
        <div class="ev-metric">広告は減点<span>モデル更新でシェア激変</span></div>
        <h4>選択の極端な集中とアルゴリズムの揺らぎ</h4>
        <p>AIエージェントの購買実験において、選択は少数の商品に極端に集中しやすい。表示位置によるバイアスはモデルごとに異なり、「広告」表示は減点される一方、プラットフォームのおすすめ表示は加点される。そして<strong>モデルが一度更新されるだけで市場シェアが大きく動く</strong><sup>[28]</sup>。</p>
      </div>

      <div class="ev-card">
        <div class="ev-kicker">ACADEMIC 03 — MICROSOFT RESEARCH (2025)</div>
        <div class="ev-metric">60〜100%<span>が最初の提案を選択</span></div>
        <h4>品質競争が「応答速度競争」へ変質するリスク</h4>
        <p>「Magentic Marketplace」実験では、AIエージェントは最初に届いた提案を60〜100%の確率で選んだ。候補が増えるほど選択の質が下がる「選択のパラドックス」も観測され、競争軸が品質や価格ではなく「応答の速さ」へ歪む危険性を示した<sup>[29]</sup>。</p>
      </div>

      <div class="ev-card">
        <div class="ev-kicker">ACADEMIC 04 — UCSD (2025) / TOW CENTER (2025)</div>
        <div class="ev-metric">26.5% 変質<span>／ 出典誤答 6割超</span></div>
        <h4>再エンコードに伴う論調変質と「自信満々な誤答」</h4>
        <p>UCサンディエゴ校の実験（n=70の小規模実験である点に留保要）では、AI要約を読んだ層の購買意向が52%→84%へ跳ねた一方、<strong>26.5%のケースで元レビューの論調が変わっていた</strong><sup>[30]</sup>。またTow Centerの検証ではAI検索8サービスの出典照会で<strong>6割超が誤答</strong>し、自信満々に間違う傾向が確認された<sup>[31]</sup>。</p>
      </div>
    </div>
  </div>

  <div class="essay">
    <p>まとめれば、第1のデコーディングは決して透明な鏡ではない。狭い検討集合、星0.1の差、応答速度、モデルの気まぐれな更新、そして要約時の論調変質や誤答によって、ブランドの姿は容赦なく圧縮され、ときに歪められて出力される。</p>

    <h3 class="subhead">2-3. 日本のプラットフォーム現在地と、入口を巡る分断</h3>
    <p>こうした機械の読み手は、単一の開かれた市場として存在するわけではない。購買と情報の入口を誰が握るのかという産業上の陣取り合戦が、国内外で分断を深めている。</p>
    <p>海外を見れば、巨大テック企業の戦略は真っ向から対立している。2026年11月にロイターが報じた内部検討資料が示す通り、<strong>Amazon</strong>は自社で扱っていない商品まで網羅する「World Product Graph」構想を背景に、外部AIエージェントのアクセスを制限し、自社AI（Alexa for Shopping）および対話型広告「Branded Conversations」（Amazon Ads、2026年9月発表）によって、いわば<strong>「集めることで支配する」</strong>路線を鮮明にしている<sup>[36]</sup>。対照的に<strong>Shopify</strong>は、Metaの「Muse」など複数の外部AIエージェントへ商品情報と決済機能を開放する<strong>「つなぐことで支配する」</strong>戦略をとる。加えて、OpenAI（ACP・Instant Checkout・ChatGPT Ads）とGoogle（UCP：Universal Commerce Protocol）のあいだでも商業モデルと規格の分岐が進んでいる。</p>
    <p>この分断と囲い込みは、米国だけの話ではない。<strong>日本の主要プラットフォームでも、2026年に入りエージェント実装が一気に加速した<sup>[36]</sup>。</strong> 楽天グループは2026年1月にエージェント型AI「Rakuten AI」を楽天市場アプリへ搭載し、対話型の商品探索を本格化させた（同年7月にはデスクトップ展開も開始）。LINEヤフーも2026年2月にYahoo!検索の「お買い物AIアシスタント」の対象カテゴリを大幅に広げ、年末にかけて日常型AIエージェント「Agent i」の拡充を進めている。そしてAmazon.co.jpは、2025年秋から提供してきた買物AI「Rufus」を、2026年11月に「Alexa for Shopping」へと改称・統合した。</p>
    <p>日本の生活者は今後、汎用AI（ChatGPT、Gemini等）と、国内主要EC・検索プラットフォームがそれぞれ抱え込む独自AIエージェントのあいだを行き来することになる。モデルごとに参照元も評価軸も異なる以上、「ある特定のAIに最適化する」という発想そのものが、構造的に破綻しつつあるのだ。</p>

    <div class="box box--dark" style="border-left:3px solid var(--ai-soft);">
      <span class="box-label" style="color:var(--ai-soft);">COLUMN — Amazon vs. Perplexity Lawsuit (2026)</span>
      <h4>外部AIエージェントは「本人」か「不法侵入者」か——係争が映す境界線</h4>
      <p>開かれたエージェント市場が一筋縄ではいかないことを象徴するのが、2026年に全米で注目を集めたAmazon対Perplexity訴訟である<sup>[36]</sup>。PerplexityのAIブラウザ「Comet」がユーザーに代わってAmazon上で自動購入を行う機能を巡り、Amazonはコンピュータ詐欺・濫用法（CFAA）違反などを主張して提訴した。</p>
      <p>2026年8月4日、米第9巡回区控訴裁判所はデスクトップ版Cometに対する仮差止命令を破棄し、「ユーザーの指示でユーザーの端末上から動くエージェントは、法的にはユーザー自身のアクセスに近い」という判断を示した。しかし問題はそれで終わらなかった。同年11月30日、北カリフォルニア連邦地裁はデスクトップ版のCFAA請求を棄却する一方、Perplexityのクラウドサーバー経由でAmazonへ直接アクセスする「Comet for iOS」に関するCFAA請求、ならびにカリフォルニア州法（CDAFA）および契約干渉に関する請求は維持し、審理の継続を命じている。</p>
      <p>「AIが人間の代理で買い物をする」という一見シンプルな行為の裏側には、誰が顧客接点とデータを支配し、どこから先を正当な代理と認めるのかという、激しい法的・産業的な綱引きが横たわっている。</p>
    </div>
  </div>
</section>

<!-- ============ 第3章 ============ -->
<section class="section section--white" id="s4">
  <div class="essay">
    <div class="chapter-head">
      <span class="chapter-num">03</span>
      <div class="chapter-titles">
        <span class="chapter-en">CHAPTER 3 — The Second Decoding — Catalyst of Desire &amp; The Human Backlash</span>
        <h2 class="chapter-jp">第2のデコーディング——「欲望の触媒」仮説と人間側の逆流</h2>
      </div>
    </div>
    <p class="lede">買い物は単なる効率化タスクではない。AIが「拡張された自己」として人間の欲望や生活文脈を引き出す一方、AIに迎合した薄い企業発信に対しては、生活者の厳しい逆流が起きている。</p>

    <h3 class="subhead">3-1. 【NSIの仮説】AIは欲望を「代行」するのではなく「触媒」する</h3>
    <p>「いずれAIが人間に代わって買い物をすべて完了してくれる」という技術決定論がどこか空虚に響くのは、それが消費を「なるべく手間を省きたい合理的な情報処理」としか見ていないからだ。</p>
    <p>消費者行動研究の蓄積が示してきた通り、人間の消費は効率の計算だけでは説明できない。日用品の補充であれば手間を圧縮したいと誰もが思う。しかし、ファッションや美容、趣味のギア、旅行といった領域では、商品を探すこと、迷うこと、思いがけないものに出会うこと、そして「これを選ぶ自分」を確かめること自体に経験的な価値がある<sup>[39]</sup>。</p>
    <p>筆者はこれまで、ソーシャルメディア上で熱狂や憧れが連鎖する「HYPE消費」や、オリジナルの体験から離れてイメージや語りが自己増殖していく「シミュラークル型情報伝播」を論じてきた。そもそも人間の欲望は、個人の内面だけで完結して生まれるものではない。友人、店員、憧れの人物、SNS上のクリエイターといった他者との関係や媒介のなかで、つねに外部と響き合いながら形づくられてきた。いま、その欲望形成の輪の中に、生成AIという新しい媒介者が加わったのである。</p>
    <p>この現象を捉える補助線として、消費者行動研究者のRussell W. Belkが1988年に提唱した<strong>「拡張された自己（Extended Self）」</strong>がある<sup>[4]</sup>。人間にとって所有物は単なる外部の物体ではなく、自らのアイデンティティを構成する一部であるという考え方だ。ここで本稿が提示したいのが、次の<strong>NSIの作業仮説（Proposition）</strong>である。</p>

    <div class="box box--prop">
      <span class="box-label">NSI PROPOSITION — 欲望の触媒仮説</span>
      <p style="font-family:var(--serif);font-size:1.08rem;font-weight:700;color:var(--ink);line-height:1.85;">生活者にとってパーソナルAIは、自己決定を奪う「代行者」ではなく、対話を通じて自らの生活文脈や美意識を言語化し、未知の選好を引き出す「拡張された自己（欲望の触媒）」として機能し始めている。</p>
    </div>

    <p>たとえば、好きなファッションや趣味の買い物について相談する専用のチャットルームに、これまで買ったアイテムや好みの傾向を蓄積させ、AIと継続的に壁打ちをする。するとAIは、すでに自覚していた好みを反映するだけでなく、自分では思いつかなかった選択肢を差し出してくる。「なるほど、これは自分らしい」と腑に落ちた瞬間、人間の自己決定はAIに奪われたのではなく、AIとの対話という<strong>中動態のやり取りを通じて拡張された</strong>のである。</p>
    <p>この仮説を支える間接的な状況証拠は、すでにいくつかの調査に表れている。電通の第5回調査（2026年12月、AI利用経験者3,000人）では、AIの提案をきっかけに商品を購入した人（n=1,026）の買い物の変化として最も多かったのは、<strong>「オススメの理由まで教えてもらった上で購入するようになった」（40.4%）</strong>だった<sup>[18]</sup>。単なる結果の丸投げではなく、納得の言語化をAIに求めている。また同調査では、AIが使えなくなると困る仕事・学業の場面として「アイデア創出」が43.7%（15〜19歳では60.1%）に上り、AI利用によって「創造性・アイデア発想力」が向上したと感じる人は57.9%（前回50.3%）へ上昇している。</p>
    <p>さらに、a16zの前掲レポート（2026年11月）に含まれていた一つのテストも、文脈の力を象徴している<sup>[24]</sup>。<!-- TODO: 51%／88%の数値をa16z原典で確認 -->ヘアスタイリング機器のShark FlexStyleとDyson Airwrapの比較をAIエージェントに尋ねたところ、一般的な比較では安価なSharkが<strong>91%</strong>のケースで選ばれた。ところが、「細い髪やカラーリングした髪に使う」という条件を加えるとDysonが<strong>51%</strong>へ逆転し、「毎日使用する」という条件では<strong>88%</strong>にまで跳ね上がった。</p>
    <p>もっとも、a16zのこの結果はエージェント側の出力テストであり、生活者の実際の行動データではない。だからこそ本稿では、「欲望の触媒」を断定された事実ではなく<strong>NSIの仮説</strong>として誠実に切り分けて置く。だが、もしパーソナルAIとの対話が生活者の具体的な使用文脈——マーケティングでいう<strong>CEP（カテゴリーエントリーポイント）</strong>——を掘り起こす触媒として働き始めるなら、一律のスペック比較や最安値競争の意味は根底から変わる。「どんな状況で、どんな生活文脈の人に選ばれるべきか」をAIにも人間にも理解できる形で伝えておくことが、決定的な差を生むことになる。</p>

    <h3 class="subhead">3-2. なぜ生活者は疑り深くなるのか——心理学の根拠と「AIスロップ税」</h3>
    <p>一方で、第2のデコーディングにおいて、生活者はAIに対して決して無防備ではない。第1章で見た8割超の調べ直しや、決済段階での強い拒否反応の背後には、二つの明確な心理メカニズムが働いている。</p>
    <p>第一に、意思決定研究が明らかにしてきた<strong>「アルゴリズム嫌悪」</strong>と<strong>「独自性軽視」</strong>である。Dietvorstほか（2015年）は、人間が人間自身のミスには比較的寛容であるのに対し、アルゴリズムが一度でも間違うのを目撃すると急激に信頼を失い離反する傾向を示した<sup>[32]</sup>。しかし同時に、Dietvorstほか（2018年）は、<strong>アルゴリズムの出力に対して人間が少しでも微調整できる余地（エージェンシー）が与えられると、信頼が大きく回復する</strong>ことも見出している<sup>[32]</sup>。またLongoniほか（2019年）は、人間がAIに対して「自分の個別固有の事情を汲み取ってくれない」と感じる心理を<strong>「独自性軽視（Uniqueness Neglect）」</strong>と名づけた<sup>[33]</sup>。</p>
    <p>これらの研究はそれぞれ予測タスク（Dietvorst）および医療AI（Longoni）の文脈で行われた実験であり、購買や日常の情報行動へ当てはめる際には一段の留保が必要である。しかし、電通調査で直近3か月以内にAIの誤りを感じた人が<strong>84.9%</strong>（15〜19歳女性では93.2%）に達し<sup>[18]</sup>、FractlとSearch Engine Landの米国調査（2026年7月、米国成人1,007人）でもAI要約の誤りを経験した人が<strong>77%</strong>に上る現実を踏まえれば<sup>[34]</sup>、同じ心理が働いていると見るのが自然だ。人間はAIの誤りに晒された結果、出力をそのまま飲み込むのではなく、自分で裏を取り微調整する「交渉的読み」を身につけたのである。</p>
    <p>第二に、2026年に入り顕在化したのが、企業側の安易なAI活用に対する生活者の<strong>「対抗的読み」</strong>の噴出——いわゆる<strong>「AIスロップ税（The Slop Tax）」</strong>である。<!-- TODO: 用語の初出（Fractl／Ringer Sciences）を確定 --></p>
    <p>生成AIによってコンテンツ制作の限界費用がゼロに近づいた結果、多くの企業が商品ページ、記事、SNS投稿、広告クリエイティブを大量生産し始めた。しかし生活者は、その粗製乱造（スロップ）を鋭く嗅ぎ取り、ブランドへの信頼という形で請求書を突きつけ始めている。Fractlの2026年第2四半期調査（米国消費者1,008人）によれば、「お気に入りのブランドであっても、AIを多用していると信頼が低下する」と回答した消費者は、2025年の20%から2026年には<strong>40%</strong>へと1年で倍増した（Z世代では<strong>54%</strong>に達する）<sup>[34]</sup>。同じ調査で、AI検索が従来の検索より役立つと実感する人の割合も、2025年の82%から2026年には<strong>54%</strong>へと急落している。利用率は伸び続けているのに、信頼と納得感はむしろ目減りしているのだ。</p>
    <p>もっとも、生活者が「AIという技術そのもの」を拒絶しているわけではない点には注意が要る。DoubleVerifyが22市場・消費者22,000人とマーケター2,020人を対象に実施した大規模調査（2026年7月発表）では、グローバルの<strong>63%</strong>（APACでは68%、北米では50%）が、検索要約やレコメンドといったAIツールによってオンライン体験が改善したと評価している<sup>[35]</sup>。しかし同時に、<strong>56%</strong>がAI生成コンテンツを常に判別できるわけではないと答えるなかで、<strong>ブランドが低品質あるいは“不気味な（uncanny）”AI生成広告を使った場合、そのブランドへの印象が悪化する</strong>と回答した消費者は<strong>42%</strong>に上った（一方、洗練されたプロ品質のAI広告には40%が好意的だった）。マーケター側も<strong>53%</strong>が、低品質なAIコンテンツの横に自社広告が表示されるリスクを懸念している。</p>
    <p>ここで論理を厳密に切り分けておきたい。第2章で見た「小手先のGEO最適化」が抱える限界は、全社が同じことをすれば効果が相殺されるという<strong>競争上のジレンマ</strong>である。それに対してスロップ税が突きつけているのは、<strong>AI向けに（あるいはコスト削減のために）人間の責任と品質が抜け落ちた薄いコンテンツを量産すると、生活者から「対抗的読み」を招き、築いてきた信頼そのものを毀損する</strong>という別次元のリスクである。生活者が罰しているのはAIの活用ではない。「その発信の背後に、責任を持って立っている人間がいないこと」なのだ。</p>

    <h3 class="subhead">3-3. 自社チャネルの再定義——「届ける場」から「確証のアンカー」へ</h3>
    <p>では、AIの誤答やスロップに警戒心を抱きながら「交渉的読み」を行う生活者は、最後にどこへ着地するのか。ここに、企業コミュニケーションにおける最大の逆転が起きている。</p>
    <p>第2章で確認した通り、AIの参照元としてのブランド自社サイトの比重は5〜10%（McKinsey）、自社コンテンツの引用比率は2.5%→2.8%（Goodie）と極めて小さい<sup>[19][25]</sup>。この数字だけを見れば、「もはや公式サイトは不要になるのではないか」という錯覚すら生まれかねない。</p>
    <p>だが、生活者の側の信頼データは正反対の事実を示している。博報堂買物研究所の「AIショッパー」調査（2026年6月、買物でAIを使う1,276人）によれば、AIの回答を信頼する人は<strong>51.7%</strong>でECレビュー（48.6%）を上回ったものの、<strong>最も信頼されているのは公式サイト（58.7%）</strong>である<sup>[15]</sup>。そして決定的なのが、NTTデータの「GenAI生活者インサイトレポート2026 ISSUE 02」（2026年9月、AI利用経験者3,948人）だ。同調査では、AIと企業の接点で困った経験がある人が<strong>37.9%</strong>おり、<strong>そのうち66.6%が購入・契約をやめていた</strong><sup>[16]</sup>。LINEヤフーコミュニケーションズの調査（2026年7月）でも、83.6%が外部接点から情報探索を始める一方で、最も確実に疑問を解決しているのは企業の公式サポート（完全解決率30.4%）だった<sup>[11]</sup>。</p>
    <p>公式サイトや公式FAQ、広報発表といった一次情報は、AIの回答を生成する「入口の材料」としては弱くなった。しかし、生活者がAIの答えを受け取ったあと、中動態から能動態へと揺れ戻して裏取りを行う<strong>「確証のアンカー（最終監査の場）」</strong>としては、かつてなく重い役割を担っている。入口でAIに選ばれても、最後に人間が公式サイトへ確かめに来たとき、価格や仕様、条件がAIの回答と食い違っていたり、誠実な一次情報が欠けていたりすれば、そこで66.6%が離脱するのである。</p>
  </div>

  <!-- FIG.4 完成版 SVG -->
  <figure class="diagram evidence">
    <div class="fig-head">
      <span class="fig-id">FIG. 4 (COMPLETE) — DOUBLE DECODING ARCHITECTURE</span>
      <h4>AI×生活者の「二重デコーディング（Double Decoding）」全体構造図</h4>
    </div>
    <div class="fig-scroll" style="--fig-w:1060px">
      <svg viewBox="0 0 1120 870" role="img" aria-labelledby="fig1c-t fig1c-d">
        <title id="fig1c-t">AI×生活者の二重デコーディング全体構造図</title>
        <desc id="fig1c-d">多数の送り手が発した情報が、AIによる第1のデコーディングと再エンコードを経て、生活者による3つの読み（支配的・交渉的・対抗的）という第2のデコーディングを通過し、購買・体験・発話を通じて再び外部エンコーダーへ還流する中動態のループを示す図。</desc>
        <defs>
          <marker id="mAi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2B5CE6"/></marker>
          <marker id="mHu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#9A6212"/></marker>
          <marker id="mLoop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0E141F"/></marker>
        </defs>
        <rect x="0" y="0" width="1120" height="870" fill="#FFFFFF"/>

        <!-- LAYER 0 -->
        <rect x="50" y="16" width="960" height="176" rx="4" fill="#F8F7F4" stroke="#D7DCE5" stroke-width="1.4"/>
        <text x="72" y="46" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="600" fill="#5B6678" letter-spacing="1">LAYER 0 — ENCODERS</text>
        <text x="300" y="46" font-family="Noto Sans JP,sans-serif" font-size="15" font-weight="700" fill="#9A6212">ブランドはもはや唯一のエンコーダーではない</text>
        <rect x="72" y="62" width="420" height="112" rx="3" fill="#FFFFFF" stroke="#0E141F" stroke-width="1.2"/>
        <text x="92" y="92" font-family="Shippori Mincho,serif" font-size="20" font-weight="700" fill="#0E141F">ブランド（一次情報）</text>
        <text x="92" y="122" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#5B6678">公式サイト・広報・FAQ・広告・CS</text>
        <text x="92" y="154" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="600" fill="#2B5CE6">AI引用 2.8%</text>
        <text x="212" y="154" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="600" fill="#9A6212">｜ 信頼度1位 58.7%</text>
        <rect x="512" y="62" width="478" height="112" rx="3" fill="#EBF0FE" stroke="#2B5CE6" stroke-width="1.4"/>
        <text x="532" y="92" font-family="Shippori Mincho,serif" font-size="20" font-weight="700" fill="#0E141F">外部エンコーダー群</text>
        <text x="532" y="122" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#1A2230">ファン・レビュー・SNS・メディア・クリエイター</text>
        <text x="532" y="154" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="600" fill="#2B5CE6">SNS引用 4.9%→7.2% ｜ #001・#004</text>

        <line x1="282" y1="194" x2="282" y2="244" stroke="#9AA7BA" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#mAi)"/>
        <line x1="750" y1="194" x2="750" y2="244" stroke="#2B5CE6" stroke-width="3" marker-end="url(#mAi)"/>
        <rect x="340" y="204" width="360" height="30" rx="15" fill="#2B5CE6"/>
        <text x="520" y="225" text-anchor="middle" font-family="Noto Sans JP,sans-serif" font-size="15" font-weight="700" fill="#FFFFFF">第1のデコーディング（機械の読み）</text>

        <!-- LAYER 1 -->
        <rect x="50" y="252" width="960" height="190" rx="4" fill="#0E141F" stroke="#2B5CE6" stroke-width="2"/>
        <text x="74" y="284" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="600" fill="#5C85F5" letter-spacing="1">LAYER 1 — MACHINE READING（中動態の領域）</text>
        <text x="74" y="320" font-family="Shippori Mincho,serif" font-size="21" font-weight="700" fill="#FFFFFF">問いや履歴と絡み合いながら、狭い候補へ圧縮・再エンコードする</text>
        <rect x="74" y="342" width="294" height="80" rx="3" fill="#1C2940" stroke="#5C85F5" stroke-opacity=".6"/>
        <text x="92" y="374" font-family="Noto Sans JP,sans-serif" font-size="16" font-weight="700" fill="#8FAAF8">狭い検討集合</text>
        <text x="92" y="402" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#DCE3EE">候補50件・閲覧3頁 [a16z]</text>
        <rect x="383" y="342" width="294" height="80" rx="3" fill="#1C2940" stroke="#5C85F5" stroke-opacity=".6"/>
        <text x="401" y="374" font-family="Noto Sans JP,sans-serif" font-size="16" font-weight="700" fill="#8FAAF8">歪みと揺らぎ</text>
        <text x="401" y="402" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#DCE3EE">星0.1差・引用の維持28%</text>
        <rect x="692" y="342" width="294" height="80" rx="3" fill="#1C2940" stroke="#5C85F5" stroke-opacity=".6"/>
        <text x="710" y="374" font-family="Noto Sans JP,sans-serif" font-size="16" font-weight="700" fill="#8FAAF8">再エンコードの非対称性</text>
        <text x="710" y="402" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#DCE3EE">論調変質26.5%・誤答6割超</text>

        <line x1="221" y1="444" x2="221" y2="494" stroke="#2B5CE6" stroke-width="2" marker-end="url(#mAi)"/>
        <line x1="530" y1="444" x2="530" y2="494" stroke="#9A6212" stroke-width="3" marker-end="url(#mHu)"/>
        <line x1="839" y1="444" x2="839" y2="494" stroke="#0E141F" stroke-width="2" marker-end="url(#mLoop)"/>
        <rect x="330" y="454" width="400" height="30" rx="15" fill="#9A6212"/>
        <text x="530" y="475" text-anchor="middle" font-family="Noto Sans JP,sans-serif" font-size="15" font-weight="700" fill="#FFFFFF">第2のデコーディング（生活者の読み）</text>

        <!-- LAYER 2 -->
        <rect x="50" y="502" width="960" height="232" rx="4" fill="#FBF3E4" stroke="#9A6212" stroke-width="1.8"/>
        <text x="74" y="532" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="600" fill="#9A6212" letter-spacing="1">LAYER 2 — HUMAN READING</text>
        <text x="330" y="532" font-family="Noto Sans JP,sans-serif" font-size="13.5" fill="#5B6678">各構えが存在する証拠。母集団が異なるため割合は比較しない</text>

        <rect x="74" y="548" width="294" height="168" rx="3" fill="#FFFFFF" stroke="#2B5CE6" stroke-width="1.4"/>
        <text x="92" y="580" font-family="Shippori Mincho,serif" font-size="20" font-weight="700" fill="#0E141F">① 支配的読み</text>
        <text x="92" y="606" font-family="Noto Sans JP,sans-serif" font-size="14" font-weight="700" fill="#2B5CE6">中動態のまま委ねる</text>
        <text x="92" y="638" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#1A2230">提案をそのまま採用する</text>
        <text x="92" y="662" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#1A2230">（低リスク・日用品）</text>
        <text x="92" y="694" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="600" fill="#0E141F">69.7% [NTTデータ]</text>

        <rect x="383" y="548" width="294" height="168" rx="3" fill="#FFFFFF" stroke="#9A6212" stroke-width="2.6"/>
        <rect x="583" y="556" width="84" height="24" rx="2" fill="#9A6212"/>
        <text x="625" y="573" text-anchor="middle" font-family="Noto Sans JP,sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">主戦場</text>
        <text x="401" y="580" font-family="Shippori Mincho,serif" font-size="20" font-weight="700" fill="#0E141F">② 交渉的読み</text>
        <text x="401" y="606" font-family="Noto Sans JP,sans-serif" font-size="14" font-weight="700" fill="#9A6212">能動態へ揺れ戻す</text>
        <text x="401" y="638" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#1A2230">検索で確認 87.4% [PLAN-B]</text>
        <text x="401" y="662" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#1A2230">決済は任せない 62.7% [電通]</text>
        <text x="401" y="694" font-family="Noto Sans JP,sans-serif" font-size="14.5" font-weight="700" fill="#9A6212">公式とのズレで66.6%が中止</text>

        <rect x="692" y="548" width="294" height="168" rx="3" fill="#FFFFFF" stroke="#0E141F" stroke-width="1.4"/>
        <text x="710" y="580" font-family="Shippori Mincho,serif" font-size="20" font-weight="700" fill="#0E141F">③ 対抗的読み</text>
        <text x="710" y="606" font-family="Noto Sans JP,sans-serif" font-size="14" font-weight="700" fill="#0E141F">AI頼みの発信を拒む</text>
        <text x="710" y="638" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#1A2230">AI多用で信頼低下 40%</text>
        <text x="710" y="662" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#1A2230">[Fractl]</text>
        <text x="710" y="694" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#1A2230">粗悪なAI広告で印象悪化 42%</text>

        <!-- Audit path (DD): below the cards, along the left margin, back to brand -->
        <path d="M470,716 L470,760 L24,760 L24,118 L66,118" fill="none" stroke="#9A6212" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#mHu)"/>
        <text x="16" y="440" text-anchor="middle" font-family="Noto Sans JP,sans-serif" font-size="14" font-weight="700" fill="#9A6212" transform="rotate(-90 16 440)">公式一次情報で確かめる（DD）</text>

        <!-- Outcome -->
        <line x1="760" y1="736" x2="760" y2="784" stroke="#0E141F" stroke-width="2.2" marker-end="url(#mLoop)"/>
        <rect x="520" y="790" width="490" height="66" rx="4" fill="#0E141F"/>
        <text x="765" y="818" text-anchor="middle" font-family="Shippori Mincho,serif" font-size="18" font-weight="700" fill="#FFFFFF">購買・体験・発話（レビュー・SNS）</text>
        <text x="765" y="843" text-anchor="middle" font-family="Noto Sans JP,sans-serif" font-size="14" fill="#CBD3E0">生活者の発話が、次のAIの読みの材料になる</text>

        <!-- Feedback loop -->
        <path d="M1010,823 L1080,823 L1080,118 L996,118" fill="none" stroke="#0E141F" stroke-width="2.4" marker-end="url(#mLoop)"/>
        <text x="1100" y="470" text-anchor="middle" font-family="Noto Sans JP,sans-serif" font-size="14" font-weight="700" fill="#0E141F" transform="rotate(90 1100 470)">新たなAI Signalとして還流（中動態のループ）</text>
      </svg>
    </div>
    <figcaption>FIG. 4（完成版）— 二重デコーディングの全体構造図（NSI作成）。左端の破線は生活者が公式一次情報へ裏取りに戻るデューデリジェンス（DD）の経路を、右端の実線は購買後の発話が新たな外部エンコーダーの声（AI Signal）として還流する中動態のループを示す。</figcaption>
  </figure>
</section>

<!-- ============ 第4章 ============ -->
<section class="section section--alt" id="s5">
  <div class="essay">
    <div class="chapter-head">
      <span class="chapter-num">04</span>
      <div class="chapter-titles">
        <span class="chapter-en">CHAPTER 4 — Redesigning Corporate Communication for Two Readers</span>
        <h2 class="chapter-jp">「二人の読み手」に向けた企業コミュニケーションの再設計</h2>
      </div>
    </div>
    <p class="lede">自社商材が「代行」の土俵にあるのか「触媒」の土俵にあるのかを見極め、機械の読みと人間の監査という「二重のDD」に耐える設計図を引く。</p>

    <h3 class="subhead">4-1. 自社商材の現在地を仕分ける『代行 vs 触媒』マトリクス</h3>
    <p>すべての商材・カテゴリーで、AIが同じ役割を果たすわけではない。第1章で見た「揺れ戻しの閾値」と、第3章で提示した「処理・合理化 対 自己表現・探索の楽しみ」という軸を掛け合わせると、生活者とAIの関係は四つの領域に整理できる。</p>
    <p>ここで横軸に置くのは、単純な価格ではなく<strong>「失敗コスト（金額の大きさ＋取り返しのつかなさ）」</strong>である。たとえばコスメは数千円でも肌に合わないという身体的・心理的な失敗コストが高く、逆に日用品の定期補充は失敗コストが低い。電通調査で示された「5,000円」は、あくまで日本市場における一つの参考線（閾値の目安）として位置づける。なお、金融・保険や医療といった高規制領域は、法制度や説明責任の制約が強く働くため、以下の一般消費財・サービスの象限とは切り分けて考える必要がある。</p>
  </div>

  <!-- FIG.5 (2x2 Matrix SVG) -->
  <figure class="diagram evidence">
    <div class="fig-head">
      <span class="fig-id">FIG. 5 — DELEGATION VS. CATALYST MATRIX</span>
      <h4>購買の性質 × 失敗コスト『代行 vs 触媒』戦略マトリクス</h4>
    </div>
    <div class="fig-scroll" style="--fig-w:1040px">
      <svg viewBox="0 0 1080 770" role="img" aria-labelledby="fig2-t fig2-d">
        <title id="fig2-t">購買の性質×失敗コスト 代行 vs 触媒マトリクス</title>
        <desc id="fig2-d">縦軸に購買の性質（処理・合理化から自己表現・探索の楽しみ）、横軸に失敗コスト（金額と取り返しのつかなさ）をとった4象限マトリクス。左上：偶然の発見型、右上：触媒・共創型、左下：完全代行型、右下：監査・防衛型。</desc>
        <rect x="0" y="0" width="1080" height="770" fill="#FFFFFF"/>

        <!-- Y axis -->
        <line x1="66" y1="20" x2="66" y2="680" stroke="#0E141F" stroke-width="1.5"/>
        <text x="36" y="350" text-anchor="middle" font-family="Shippori Mincho,serif" font-size="17" font-weight="700" fill="#0E141F" transform="rotate(-90 36 350)">処理・合理化 ◀　購買の性質　▶ 自己表現・探索の楽しみ</text>
        <!-- X axis -->
        <line x1="66" y1="680" x2="1060" y2="680" stroke="#0E141F" stroke-width="1.5"/>
        <text x="563" y="716" text-anchor="middle" font-family="Shippori Mincho,serif" font-size="17" font-weight="700" fill="#0E141F">低い ◀　失敗コスト（金額＋取り返しのつかなさ）　▶ 高い</text>
        <text x="563" y="748" text-anchor="middle" font-family="Noto Sans JP,sans-serif" font-size="13.5" fill="#5B6678">破線＝金銭面の参考目安 5,000円（電通 第5回調査）。商材の取り返しのつかなさによって左右に動く</text>

        <!-- Top-left: 偶然の発見型 -->
        <rect x="80" y="20" width="474" height="320" rx="4" fill="#F8F7F4" stroke="#D7DCE5" stroke-width="1.4"/>
        <text x="104" y="64" font-family="Shippori Mincho,serif" font-size="26" font-weight="700" fill="#0E141F">偶然の発見型</text>
        <text x="104" y="94" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#5B6678">例：食品・菓子、書籍、雑貨、ミニサイズのコスメ</text>
        <text x="104" y="132" font-family="Noto Sans JP,sans-serif" font-size="16" font-weight="700" fill="#0E141F">AIの役割：出会いのきっかけ（交渉的読み）</text>
        <text x="104" y="160" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#1A2230">雑談や要約から未知のブランドを試す。</text>
        <text x="104" y="184" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#1A2230">量産臭を感じると、すぐ対抗的読みへ。</text>
        <rect x="104" y="212" width="426" height="106" rx="3" fill="#FFFFFF" stroke="#D7DCE5"/>
        <text x="122" y="240" font-family="IBM Plex Mono,monospace" font-size="13" font-weight="600" fill="#2B5CE6">WINNING PLAY</text>
        <text x="122" y="270" font-family="Noto Sans JP,sans-serif" font-size="17" font-weight="700" fill="#0E141F">外部エンコーダーのリアルな体験談</text>
        <text x="122" y="298" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#5B6678">SNS・レビューの具体的な使用感、スロップ回避</text>

        <!-- Top-right: 触媒・共創型 -->
        <rect x="586" y="20" width="474" height="320" rx="4" fill="#FBF3E4" stroke="#9A6212" stroke-width="2"/>
        <text x="610" y="64" font-family="Shippori Mincho,serif" font-size="26" font-weight="700" fill="#0E141F">触媒・共創型</text>
        <text x="610" y="94" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#5B6678">例：ファッション、美容家電、旅行、ギフト</text>
        <text x="610" y="132" font-family="Noto Sans JP,sans-serif" font-size="16" font-weight="700" fill="#9A6212">AIの役割：「拡張された自己」の壁打ち相手</text>
        <text x="610" y="160" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#1A2230">対話で好みや生活文脈を言語化し、</text>
        <text x="610" y="184" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#1A2230">最終決断と世界観の納得は人間が握る。</text>
        <rect x="610" y="212" width="426" height="106" rx="3" fill="#FFFFFF" stroke="#9A6212" stroke-opacity=".5"/>
        <text x="628" y="240" font-family="IBM Plex Mono,monospace" font-size="13" font-weight="600" fill="#9A6212">WINNING PLAY</text>
        <text x="628" y="270" font-family="Noto Sans JP,sans-serif" font-size="17" font-weight="700" fill="#0E141F">CEPの言語化 ＋ ファン資本</text>
        <text x="628" y="298" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#5B6678">どんな人のどんな文脈で最強か＋公式の確証</text>

        <!-- Bottom-left: 完全代行型 -->
        <rect x="80" y="352" width="474" height="316" rx="4" fill="#EBF0FE" stroke="#2B5CE6" stroke-width="1.8"/>
        <text x="104" y="396" font-family="Shippori Mincho,serif" font-size="26" font-weight="700" fill="#0E141F">完全代行型</text>
        <text x="104" y="426" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#5B6678">例：日用品の補充、消耗品、定番の飲料・食品</text>
        <text x="104" y="464" font-family="Noto Sans JP,sans-serif" font-size="16" font-weight="700" fill="#2B5CE6">AIの役割：代行者（支配的読み）</text>
        <text x="104" y="492" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#1A2230">価格・配送・評価の条件を満たせば通過。</text>
        <text x="104" y="516" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#1A2230">自動購入へ最も早く移行する領域。</text>
        <rect x="104" y="542" width="426" height="106" rx="3" fill="#FFFFFF" stroke="#2B5CE6" stroke-opacity=".4"/>
        <text x="122" y="570" font-family="IBM Plex Mono,monospace" font-size="13" font-weight="600" fill="#2B5CE6">WINNING PLAY</text>
        <text x="122" y="600" font-family="Noto Sans JP,sans-serif" font-size="17" font-weight="700" fill="#0E141F">B2Aインフラ対応（純粋なB2A戦）</text>
        <text x="122" y="628" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#5B6678">機械可読データ・星評価・配送と返品条件</text>

        <!-- Bottom-right: 監査・防衛型 -->
        <rect x="586" y="352" width="474" height="316" rx="4" fill="#EFF1F5" stroke="#0E141F" stroke-width="1.8"/>
        <text x="610" y="396" font-family="Shippori Mincho,serif" font-size="26" font-weight="700" fill="#0E141F">監査・防衛型</text>
        <text x="610" y="426" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#5B6678">例：白物家電、高額ヘルスケア、BtoB商材</text>
        <text x="610" y="464" font-family="Noto Sans JP,sans-serif" font-size="16" font-weight="700" fill="#0E141F">AIの役割：下調べと足切り（交渉的読み）</text>
        <text x="610" y="492" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#1A2230">候補を絞るまではAIに任せ、購入前に</text>
        <text x="610" y="516" font-family="Noto Sans JP,sans-serif" font-size="15" fill="#1A2230">公式サイトと一次情報で徹底的に裏を取る。</text>
        <rect x="610" y="542" width="426" height="106" rx="3" fill="#FFFFFF" stroke="#0E141F" stroke-opacity=".35"/>
        <text x="628" y="570" font-family="IBM Plex Mono,monospace" font-size="13" font-weight="600" fill="#0E141F">WINNING PLAY</text>
        <text x="628" y="600" font-family="Noto Sans JP,sans-serif" font-size="17" font-weight="700" fill="#0E141F">公式情報の構造化 ＋ ズレの撲滅</text>
        <text x="628" y="628" font-family="Noto Sans JP,sans-serif" font-size="14.5" fill="#5B6678">仕様・価格・保証・返品規定の最新化</text>

        <!-- Reference line (thin) -->
        <line x1="570" y1="14" x2="570" y2="680" stroke="#9A6212" stroke-width="1.2" stroke-dasharray="4 5" stroke-opacity=".8"/>
      </svg>
    </div>
    <figcaption>FIG. 5 — 購買の性質×失敗コストによる4象限戦略マトリクス（NSI作成）。「5,000円」は電通第5回調査における日本市場の参考線であり、商材の取り返しのつかなさにより変動する。金融・医療など高規制領域は別途の制度的制約が働くため本図の例示から除いている。</figcaption>
  </figure>

  <div class="essay">
    <p>この地図が示すのは、<strong>「完全代行型（④）」の戦い方を、他の三象限にそのまま持ち込んではならない</strong>ということだ。多くのブランドが戦っている①〜③の領域では、生活者はAIに丸投げしておらず、交渉的読みと公式監査を前提に動いている。</p>

    <h3 class="subhead">4-2. 「二重のDD」に耐えるための2つの設計原則</h3>
    <p>二重デコーディング——略して<strong>DD（Double Decoding）</strong>——の時代において、生活者がAIの回答を受け取ったあと公式サイトや評判を検める行為は、いわば<strong>生活者がブランドにかけるデューデリジェンス（Due Diligence＝DD）</strong>に他ならない。</p>
    <p>NSI #003『Intangible Integration』で論じた通り、ブランドや顧客関係、組織知といった無形資産は、資本配分とガバナンスの対象になり始めている<sup>[38]</sup>。機械の読みと人間の精査という<strong>「二重のDD」</strong>に耐え得る評判と正確な一次情報を備えているかどうかは、単なるマーケティング施策の巧拙ではなく、AI時代における企業の無形資産の質そのものを左右する。実務において企業が向き合うべき原則は、「二人の読み手」に対応する次の二本柱に絞られる。</p>
  </div>

  <div class="evidence">
    <div class="pillars">
      <div class="pillar pillar--ai">
        <div class="p-eyebrow">PRINCIPLE 01 — FOR THE MACHINE READER</div>
        <h4>【第1のデコーディングに効くこと】<br>外部エンコーダーを育て、生活文脈（CEP）× AI Signal を蓄積する</h4>
        <ul>
          <li>
            <b>SNS・ファン施策（#001 Fandomain Capital）</b>
            AI参照元の9割以上は自社サイトの外にある。小手先のGEOは全社がやれば相殺されるが、ファンが体験を語り、再解釈し続けることで積み上がる一貫した評価語は、モデル更新の揺らぎに耐える最強の<strong>AI Signal</strong>になる。
          </li>
          <li>
            <b>PR・インフルエンサー施策（#002／#004 Creator Enterprise）</b>
            単発のリーチを買うのではなく、界隈の文脈を編集できるクリエイターと長期的な関係・共創を築くことは、AI時代においては「最も信頼度の高い外部エンコーダー」を育てる投資に他ならない。
          </li>
          <li>
            <b>文脈の設計（CEPの言語化）</b>
            Shark vs Dysonの実験が示唆した通り、「安くて良い商品」という曖昧な訴求は機械の比較で埋もれる。「細い髪を毎日ケアしたい人」といった具体的な使用状況と結びついた語りが第三者の声として蓄積されて初めて、狭い検討集合を突破できる。
          </li>
        </ul>
      </div>

      <div class="pillar pillar--human">
        <div class="p-eyebrow">PRINCIPLE 02 — FOR THE HUMAN READER</div>
        <h4>【第2のデコーディングに効くこと】<br>公式情報を「確証のアンカー」へ再定義し、ズレとスロップを潰す</h4>
        <ul>
          <li>
            <b>広報・公式サイト・FAQ・CSの「ズレ撲滅」</b>
            公式サイトとFAQは、生活者が最後に確証を取りに来るデューデリジェンスの場である。価格・仕様・対象条件・保証・返品規定を最新かつ明快に構造化しておくことが、AI経由の誤答と66.6%の離脱を防ぐ防波堤になる。
          </li>
          <li>
            <b>広告・クリエイティブの「スロップ化回避」</b>
            生活者が罰しているのはAIの活用そのものではなく、「人間が責任を持って品質を担保していない粗雑な量産」だ。量を増やす競争から降り、人間が納得できる一次の熱量と透明性へ投資を戻すべきである。
          </li>
          <li>
            <b>最小の実務起点——月次の「二重DD点検」</b>
            月に一度、主要AI（ChatGPT、Gemini、Google AIモード、国内ECのAI等）に自社ブランド名・カテゴリー名・よくある質問を投げ、<strong>①事実の残存率</strong>と<strong>②公式一次情報とのズレ</strong>を定点照合する。これが今日から始められる最も現実的な診断になる。
          </li>
        </ul>
      </div>
    </div>
  </div>

  <div class="essay">
    <h3 class="subhead">4-3. このテーゼが変わる条件——世代交代とインフラの成熟</h3>
    <p>最後に、本レポートが提示した結論の「射程と限界」を誠実に明記しておきたい。本稿は、「探索は中動態に委ねつつも、決定と決済では5,000円を閾値に能動態へ揺れ戻す（交渉的読みの常態化）」という現在地を描き出した。しかし、この均衡は永遠に固定されたものではない。<strong>このテーゼが書き換わる条件は二つある。</strong></p>
    <p>第一に、<strong>世代交代</strong>である。総務省『令和8年版 情報通信白書』で15〜19歳の生成AI利用経験は<strong>91.7%</strong>に達し（60代は33.5%）<sup>[12]</sup>、電通第5回調査でも15〜39歳のAI提案きっかけ購入は<strong>42.4%</strong>、週4日以上AIを使う高頻度利用者が決済を任せてもよい上限額は平均<strong>約2.9万円</strong>（それ以外の層は約1.5万円の約1.9倍）へと広がっている<sup>[18]</sup>。LINEヤフー調査でも、Z世代はすでに疑問解消の初手でAIがWeb検索を上回った<sup>[11]</sup>。AIネイティブ世代にとって、揺れ戻しの閾値が段階的に引き上がっていく可能性は十分にある。</p>
    <p>ただし、話は単純な一方向ではない。同じ電通調査でAIの誤りを最も敏感に察知しているのは15〜19歳女性（<strong>93.2%</strong>）であり<sup>[18]</sup>、Fractl調査でAI多用ブランドへの信頼低下を最も厳しく表明しているのもZ世代（<strong>54%</strong>）である<sup>[34]</sup>。若年層はAIを使い倒すがゆえに、無批判に盲信するのではなく、むしろ<strong>最も目が肥えた「交渉的・対抗的読み手」</strong>になりつつある兆候も見逃せない。</p>
    <p>第二に、<strong>決済・認証インフラの成熟</strong>である。現在、生活者が決済の手前で能動態へ揺れ戻す大きな理由は、AIの誤答リスクと「失敗したときの責任と補償の曖昧さ」にある。もしプラットフォーム各社が展開するエージェント決済規格（ACPやUCPなど）に、ワンクリックの返品保証や自動キャンセル、強固な消費者保護が標準実装されれば、「失敗コスト」そのものが下がり、FIG.5における「完全代行型」の領地は確実に右（高価格帯）へと侵食していくだろう。</p>
    <p>逆に言えば、失敗コストが下がって機械の代行が広がるほど、第1のデコーディングにおける「外部エンコーダーの評判（AI Signal）」と「販売・返品の信頼性」の重みはさらに増し、人間の楽しみが残る「触媒・共創型」の領域では、ブランド固有の世界観とファン資本の希少性が一段と際立つことになる。また、本稿の第3章で提示した「欲望の触媒」仮説が、実際の日本の生活者行動においてカテゴリー別・世代別にどう立ち現れているかの実測検証は、NSIの次なる研究課題として引き継ぎたい。</p>

    <div class="check-box">
      <span class="eyebrow">CHECK QUESTIONS FOR THE PLANNING MEETING</span>
      <h3>会議で使える5つの問い</h3>
      <ol>
        <li>
          <div><b>自社商材の立ち位置は4象限のどこか</b>生活者は自社カテゴリーにおいて、AIを「代行者（処理）」として使っているのか、「触媒（壁打ち）」として使っているのか。失敗コストはどの水準にあるか。</div>
        </li>
        <li>
          <div><b>「二人の読み手」を混同していないか</b>自社の施策は、機械の狭い検討集合を突破する投資（外部エンコーダー・CEP）なのか、人間の交渉的読みを支える投資（公式情報・確証のアンカー）なのか、役割を分けて設計できているか。</div>
        </li>
        <li>
          <div><b>自社の一次情報とAIの回答はズレていないか</b>主要な生成AIに自社ブランド名・カテゴリー名・よくある疑問を投げかけたとき、価格・仕様・返品条件などの事実が歪まずに残っているか。ズレを点検する体制はあるか。</div>
        </li>
        <li>
          <div><b>「外部エンコーダー」が語る文脈を育てているか</b>自社サイトの最適化だけに閉じていないか。ファン、購入者、クリエイターが「どんな生活文脈で選ばれるブランドか」を自発的に語る体験を設計できているか。</div>
        </li>
        <li>
          <div><b>効率化のつもりが「スロップ税」を払っていないか</b>生成AIによる制作のスピードと量に目を奪われ、人間が責任を持って品質を担保する工程や、ブランド固有の誠実さを削っていないか。</div>
        </li>
      </ol>
    </div>
  </div>
</section>

<!-- ============ 結び ============ -->
<section class="section section--white" id="s6">
  <div class="essay">
    <div class="chapter-head">
      <span class="chapter-num">結</span>
      <div class="chapter-titles">
        <span class="chapter-en">EPILOGUE — Beyond the Myth of "Being Chosen by AI"</span>
        <h2 class="chapter-jp">「AIに選ばれる」の誤解を超えて</h2>
      </div>
    </div>

    <p>AIが検索と購買の入口に立ちはだかったとき、多くの企業は焦りに駆られた。「AIのアルゴリズムに好かれる文章を量産しなければ、見つけてもらえなくなるのではないか」。</p>
    <p>しかし、二重デコーディングという構造から現実を見つめ直せば、その焦りがいかに危うい近道であるかが見えてくる。小手先のGEO最適化は、競合も一斉に取り組めば効果がゼロに相殺される。安易なAI生成によるコンテンツ量産は、生活者からの「AIスロップ税」という手痛いしっぺ返しを招き、築いてきた信頼を削る。</p>
    <p>一方で、生活者はいま、AIという機械の読み手を介して、かつてなくシビアにブランドを精査している。ファンや第三者の声が積み上がっていないブランドは、第1のデコーディング（狭い検討集合）で静かに足切りされる。たとえ機械に選ばれても、公式サイトの一次情報が不誠実であったり、AIの回答と食い違っていたりするブランドは、第2のデコーディング（生活者のデューデリジェンス）で容赦なく見限られる。</p>
    <p>「ググる」から「タグる」へ、そしてフィードの中動態化を経て、私たちは「二重デコーディング」の時代に入った。技術がどれほど高度に情報を仲介しようとも、価値の最終的な審判は、財布を開き、責任を引き受け、体験を誰かに語り継ぐ人間の手元に残っている。</p>
    <p>NSI #001から続けてきた問いは、ここでも変わらない。AI時代の企業コミュニケーションとは、機械をハックする技術ではない。機械の読みと人間の精査という二つの関門を越えてなお残る、揺るぎない無形資産を設計する営みである。</p>
  </div>
</section>

<div class="thesis-banner">
  <p>AIに媚びる近道は、機械の前では相殺され、人間の前では信頼を削る。<br><em>人間と誠実に向き合ったブランドだけ</em>が、二人の読み手をともに越えていく。</p>
</div>

<!-- ============ REFERENCES & AUTHOR ============ -->
<section class="section section--paper" id="refs">
  <div class="essay references">
    <span class="eyebrow">REFERENCES</span>
    <h3 style="font-size:1.35rem;margin:.8rem 0 1.4rem;">参考文献・出典一覧</h3>
    <ol>
      <li>Stuart Hall, "Encoding and Decoding in the Television Discourse," Centre for Contemporary Cultural Studies, University of Birmingham, 1973.</li>
      <li>David Morley, <em>The 'Nationwide' Audience: Structure and Decoding</em>, British Film Institute, 1980.</li>
      <li>國分功一郎『中動態の世界――意志と責任の考古学』（医学書院、2017年）</li>
      <li>Russell W. Belk, "Possessions and the Extended Self," <em>Journal of Consumer Research</em>, Vol. 15, No. 2, pp. 139–168, 1988.</li>
      <li>Ahrefs, 日本・米国におけるGoogle AI概要表示時の検索1位CTR低下調査（2026年7月21日公開）</li>
      <li>Pew Research Center, 米国成人900人の実閲覧ログに基づくAI要約とリンククリック行動調査（2025年7月）</li>
      <li>Bain &amp; Company, "Goodbye Clicks, Hello AI: Zero-Click Search Redefines Marketing"（2025年2月）</li>
      <li>Adobe Analytics, 米国小売サイト1兆回超の訪問ログ分析（2026年4月）</li>
      <li>Ernie Tedeschi (Stripe), "The agentic story on the eve of the 2026 holiday season"（2026年11月）</li>
      <li>Shopify, "Q3 2026 Investor Deck"（2026年）</li>
      <li>LINEヤフーコミュニケーションズ株式会社「生成AI時代の問い合わせ前行動に関する調査」（2026年7月8日発表、全国18〜79歳男女 n=1,066）</li>
      <li>総務省『令和8年版 情報通信白書』（2026年7月）</li>
      <li>サイバーエージェント GEOラボ「生成AIのユーザー利用実態調査（2026年8月期）」（2026年9月発表、15〜69歳 n=9,278）</li>
      <li>GMO NIKKO（GMO AI検索ラボ）調査（2026年10月発表、AIによる概要を知る15〜59歳 n=1,667）</li>
      <li>博報堂買物研究所「AIショッパー」調査（2026年6月発表、スクリーニング2万人／買物でAIを使う1,276人）</li>
      <li>NTTデータ「GenAI生活者インサイトレポート2026 ISSUE 02」（2026年9月発表、AI利用経験者 n=3,948）</li>
      <li>PLAN-B「生成AIとの対話による購買行動調査2026」（2026年6月発表、生成AI検索を日常的に使う500人）</li>
      <li>株式会社電通 第5回「AIに関する生活者意識調査」（2026年12月8日発表、AI利用経験者15〜69歳 n=3,000）</li>
      <li>McKinsey &amp; Company, "Who wins when AI does the shopping? New evidence on agentic commerce"（2026年10月28日発表、11カ国約21,000人）／"New front door to the internet"（2025年10月）</li>
      <li>Boston Consulting Group (BCG), "How Retailers Can Win With AI Shopping Agents in 2026"（2026年10月21日）</li>
      <li>Gartner, 米国消費者におけるAI購買委任・確認行動調査（2026年5月）</li>
      <li>PYMNTS Intelligence, "From Prompt to Purchase"（2026年10月、米国 n=2,191）</li>
      <li>Horizon Futures (Horizon Media), "Agentic Commerce"（2026年）</li>
      <li>Olivia Moore &amp; Justine Moore (Andreessen Horowitz / a16z), "Welcome to the B2A Economy: How Agents Buy"（2026年11月23日）</li>
      <li>Goodie, AI 10サービスの引用約186万件を対象とした情報源分析（2026年9月）</li>
      <li>Aggarwal et al., "GEO: Generative Engine Optimization," KDD 2024.</li>
      <li>Chu &amp; Hou, "Incumbent Advantage"（2026年）<!-- TODO: 掲載先（arXiv番号等）を確認して追記 --></li>
      <li>Allouah et al., "What Is Your AI Agent Buying?"（コロンビア大学ほか、2025年）</li>
      <li>Microsoft Research, "Magentic Marketplace"（2025年）</li>
      <li>UC San Diego, レビューのAI要約が購買意向と論調に与える影響実験（IJCNLP-AACL 2025、n=70）</li>
      <li>Tow Center for Digital Journalism / Columbia Journalism Review, AI検索8サービスの出典照会検証（2025年3月）</li>
      <li>Berkeley J. Dietvorst, Joseph P. Simmons, &amp; Cade Massey, "Algorithm Aversion: People Erroneously Avoid Algorithms After Seeing Them Err," <em>Journal of Experimental Psychology: General</em>, 2015; "Overcoming Algorithm Aversion: People Will Use Imperfect Algorithms If They Can (Even Slightly) Modify Them," <em>Management Science</em>, 2018.</li>
      <li>Chiara Longoni, Andrea Bonezzi, &amp; Carey K. Morewedge, "Resistance to Medical Artificial Intelligence," <em>Journal of Consumer Research</em>, 2019.</li>
      <li>Fractl, "AI Search Consumer Trust Study: Brand Visibility Strategies for 2026"（Q2 2026 米国消費者 n=1,008、ほかSearch Engine Land共同調査等）／Ringer Sciences Weekly Intelligence Vol. 5 "The Slop Tax"（2026年8月10日）</li>
      <li>DoubleVerify, "Global Insights: Media Quality in the Age of AI"（2026年7月29日発表、22市場・消費者22,000人、マーケター2,020人）</li>
      <li>Reuters, Amazonの外部AIエージェント対応に関する内部検討資料の報道（2026年11月）<!-- TODO: 記事タイトル・URLを追記 -->、楽天グループ「Rakuten AI」（2026年1月）、LINEヤフー「お買い物AIアシスタント」「Agent i」（2026年2月・11〜12月）、Amazon.co.jp「Alexa for Shopping」（2026年11月）、Amazon対Perplexity訴訟（米第9巡回区控訴裁2026年8月4日判決、北カリフォルニア連邦地裁2026年11月30日命令）各公表資料・報道</li>
      <li>天野彬「Agentic Commerce（エージェンティック・コマース）」朝日新聞 Business Hub（2026年12月21日）</li>
      <li>New Strategy Institute, NSI Report #001『ファン資本の再設計』、#002『インフルエンサー施策が終わったあと、ブランドに何が残るか』、#003『Intangible Integration』、#004『Creator Enterprise』（2026年）</li>
      <li>Morris B. Holbrook &amp; Elizabeth C. Hirschman, "The Experiential Aspects of Consumption: Consumer Fantasies, Feelings, and Fun," <em>Journal of Consumer Research</em>, Vol. 9, No. 2, pp. 132–140, 1982.</li>
    </ol>

    <div class="author-box">
      <img class="avatar" src="/amano.jpg" alt="天野彬" width="72" height="72">
      <div>
        <h4>天野 彬 / Akira Amano</h4>
        <div class="role">DCXforce 執行役員 Chief Strategy Officer ｜ New Strategy Institute（NSI）Founding Director</div>
        <p>東京大学大学院学際情報学府修士課程修了（M.A.）。株式会社電通にて14年にわたりSNS・デジタルマーケティングの研究開発および戦略コンサルティングを主導し、2026年より現職。日本経済新聞電子版Think! エキスパートコメンテーター、Forbes JAPAN コラムニスト、日本広告学会理事<!-- TODO: 団体名・役職を要確認 -->、明治学院大学非常勤講師。『新世代のビジネスはスマホの中から生まれる』『シェアしたがる心理』『SNS変遷史』『情報メディア白書（共著）』『広告白書（共著）』など著書多数。</p>
      </div>
    </div>
  </div>
</section>


`;

export default function Report005Page() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;600;700;800&family=Noto+Sans+JP:wght@300;400;500;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <Navbar />

      <div className="nsi005">
        <div dangerouslySetInnerHTML={{ __html: htmlNav }} />

        <main id="main">
          <div dangerouslySetInnerHTML={{ __html: htmlMain }} />

          {/* ============ PRACTICE / DOWNLOAD ============ */}
          <section className="section section--alt" id="dl">
            <div className="essay">
              <span className="eyebrow eyebrow--human">IN PRACTICE</span>
              <h2 className="chapter-jp" style={{ marginTop: ".8rem" }}>
                「二重のDD」に耐える
                <br />
                ブランド設計と診断を始める
              </h2>
              <p className="lede" style={{ marginTop: "1rem" }}>
                AIによる第1のデコーディングと、生活者による第2のデコーディング（公式監査）のあいだに生じているズレを可視化し、外部エンコーダーと公式情報の再設計を支援します。
              </p>

              <div className="cta-card">
                <p style={{ fontSize: ".94rem", color: "var(--muted)" }}>たとえば、次のような課題から着手できます。</p>
                <ul
                  style={{
                    margin: ".9rem 0 1.6rem",
                    paddingLeft: "1.3rem",
                    display: "grid",
                    gap: ".55rem",
                    fontSize: ".92rem",
                    color: "var(--text)",
                  }}
                >
                  <li>主要生成AI（ChatGPT、Gemini、国内ECのAI等）で自社ブランドがどう語られ、公式情報とどこがズレているかを定点診断したい</li>
                  <li>自社商材を『代行 vs 触媒』マトリクスに当てはめ、GEO投資とファン資本・クリエイター共創投資の配分を見直したい</li>
                  <li>公式サイト・FAQ・SNS・PRを横断して、「二人の読み手」に向けた情報アーキテクチャを再構築したい</li>
                </ul>
                <a className="btn btn-accent" id="gtm-reports-005-contact" href="mailto:a.amano@dcxforce.co.jp?subject=NSI%20Report%20%23005%E3%80%8C%E4%BA%8C%E9%87%8D%E3%83%87%E3%82%B3%E3%83%BC%E3%83%87%E3%82%A3%E3%83%B3%E3%82%B0%E3%80%8D%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%AE%E7%9B%B8%E8%AB%87">
                  二重DD診断・設計について相談する →
                </a>

                <DownloadForm />
              </div>

              <p style={{ marginTop: "2rem", fontSize: ".9rem" }}>
                <a href="/reports/001">NSI #001 Fandomain Capital ↗</a>　｜　<a href="/reports/002">NSI #002 ↗</a>　｜
                <a href="/reports/003">NSI #003 Intangible Integration ↗</a>　｜　<a href="/reports/004">NSI #004 Creator Enterprise ↗</a>
              </p>
            </div>
          </section>
        </main>

        <ReportBehavior />
      </div>

      <Footer />
    </>
  );
}
