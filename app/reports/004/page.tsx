import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DownloadForm from "./DownloadForm";
import "./report-004.css";

// Source: NSI_Report_004_Creator_Enterprise2.html (final draft).
// Everything up to (not including) the closing CTA; the CTA is JSX below
// because it hosts the PDF-download form. Images live in /public/reports/004/.
const html = `
<header class="hero"><div class="wide">
  <div class="eyebrow">— NSI REPORT #004 / THESIS</div>
  <h1>Creator<br>Enterprise</h1>
  <div class="subt">From Influencer Marketing to Creator-Led Business</div>
  <p class="jp-title">クリエイターは企業になる<span>人気が事業を生み、資本として値付けされる回路</span></p>
  <p class="lede">人の人気は、<br><em>誰の、どんな資産として</em>残るのか。</p>
  <p class="intro">クリエイターは、商品を紹介する「配信先」から、商品をつくり、販路を持ち、企業として買収される存在になった。その周りには、彼らの事業をつくり、育て、保有し、買い取るプレイヤーが集まり始めている。本稿は、インフルエンサー活用がPromotionから4P全体へ広がる構図と、人気が事業になり資本として値付けされる市場の現在を描き、その統合の担い手は誰かを問う。</p>
  <div class="by">天野 彬 / Akira Amano — DCXforce Chief Strategy Officer, New Strategy Institute Founding Director</div>
  <div class="stats">
    <div class="stat"><b>15%</b><span>Samsoniteによる買収後、Béisの共同創業者に残った持分</span></div>
    <div class="stat"><b>$250M</b><span>CAAとTPG系のIMCが設立した、クリエイター企業を買収する持株会社の規模</span></div>
    <div class="stat"><b>25人</b><span>Salesforceの上級副社長が特定し、関係を築くべき「最も影響力のある人々」</span></div>
  </div>
</div></header>

<div class="toc"><div class="wide">
  <h2>CONTENTS</h2>
  <ol>
    <li><a href="#summary"><span>00</span>概要</a></li>
    <li><a href="#s01"><span>§01</span>プロローグ：なぜ今「Creator Enterprise」なのか</a></li>
    <li><a href="#s02"><span>§02</span>広告主側の変化：「配信先として買う」から「関係として持つ」へ</a></li>
    <li><a href="#s03"><span>§03</span>Promotionから4P全体へ</a></li>
    <li><a href="#s04"><span>§04</span>クリエイター側の変化：タレントから事業主体へ</a></li>
    <li><a href="#s05"><span>§05</span>資本・運営側：つくる・育てる・持つ・買う</a></li>
    <li><a href="#s06"><span>§06</span>統合の担い手：三つの円の重なりに立つのは誰か</a></li>
    <li><a href="#s07"><span>§07</span>エピローグ：人気が残すもの</a></li>
  </ol>
</div></div>

<main>

<!-- 概要 -->
<section id="summary"><div class="wrap">
  <div class="sec-label">00 / SUMMARY</div>
  <h2 class="sec">概要</h2>
  <div class="summary"><ol>
    <li><b>インフルエンサー活用は、Promotionから4P全体へ広がった。</b>クリエイターはもはや、商品を紹介する「配信先」ではない。商品を共同で開発し（Product）、ブランドの価格決定力を支え（Price）、自前の顧客接点や店舗という販路を持つ（Place）。企業が向き合う相手は、宣伝の協力者から事業のパートナーへ変わりつつある。</li>
    <li><b>「人気を生む人」と「事業価値を持つ人」が、ずれ始めている。</b>クリエイターの名前で生まれたブランドが大型の買収に至っても、本人の手元に残る持分は一部にとどまることがある。人気は個人から生まれる。しかし、それを商品・販路・組織に実装し、資本として値付けする機能は、別のプレイヤーが担っている。</li>
    <li><b>つくる・育てる・持つ・買うプレイヤーが揃い、資本市場が値付けを始めた。</b>商品開発から投資部門までを一社で持つエージェンシー、ブランドIPを保有してライセンスで稼ぐ会社、クリエイター企業を取得する持株会社が、相次いで登場している。クリエイターエコノミーは、広告市場の一部から、無形資産の取引市場へと姿を変えつつある。</li>
    <li><b>問われているのは、関係を資産として持てるか、そして統合の担い手に誰が立つかである。</b>広告主には、単発の起用ではなく、関係と知見を蓄積する仕組みが求められる。支援会社には、広告・事業開発・投資の重なりに踏み出せるかが問われる。本稿では、その見取り図を示す。</li>
  </ol></div>
</div></section>

<!-- 01 -->
<section id="s01"><div class="wrap">
  <div class="sec-label">§01 / PROLOGUE</div>
  <h2 class="sec">なぜ今「Creator Enterprise」なのか</h2>
  <p class="lead">2026年10月、Samsoniteは旅行用品ブランドBéisの買収を完了した。持分85%を1億7,850万ドルで取得し、企業価値は2億1,000万ドルと評価された。</p>
  <p>Béisは、俳優でありクリエイターでもあるShay Mitchellが、2018年に共同創業したブランドである。注目したいのは、その持分の構成だ。売却前、Béisの株式の70%は、消費者ブランドのインキュベーターであるBeach House Groupが保有していた。初期資金、経営陣、事業の基盤を提供してきたのは同社である。買収後、Mitchellの持分は15%となった。彼女は引き続き、クリエイティブとデザインを率いている。</p>

  <figure class="photo"><img src="/reports/004/beis.webp" alt="Béisの商品とShay Mitchell" loading="lazy">
    <figcaption><b>PHOTO</b>　Béisのトラベルライン。2018年にShay Mitchellが共同創業した。画像：Béis</figcaption></figure>

  <figure>
    <div class="ftitle">Béisの持分構成：インキュベーターが育て、事業会社が買った</div>
    <div class="eq"><div class="lbl">BEFORE — 売却前</div>
      <div class="bar"><div class="b-navy" style="width:70%">Beach House Group 70%</div><div class="b-gray" style="width:30%">その他（創業者など）30%</div></div></div>
    <div class="eq"><div class="lbl">AFTER — 2026年10月、買収完了後</div>
      <div class="bar"><div class="b-navy" style="width:85%">Samsonite Group 85%</div><div class="b-em" style="width:15%;padding:0 8px;justify-content:center">本人 15%</div></div></div>
    <figcaption><b>FIG.1</b>　企業価値2億1,000万ドル。Beach House Groupは70%の持分をすべて売却した。同社の背後には、消費者領域のPEであるMonogram Capital Partnersがいる。売却前の「その他」の内訳は非公表。出典：Samsonite発表、Los Angeles Times（2026年9月1日）ほか</figcaption>
  </figure>

  <p>この数字は、成功物語の裏側にある問いを浮かび上がらせる。ブランドの出発点にあったのは、間違いなく彼女の人気と信頼だった。それでも、買収時点の持分を見ると、事業として育ち値付けされた価値の相当部分は、それを商品・組織・資本に実装した側が保有していたように見える。ただし、Mitchellの売却前の持分や売却代金、契約条件は公表されておらず、この数字だけで本人の取り分の多寡を断じることはできない。良し悪しの話でもない。<strong>人気を事業にするには、人気以外の機能が要る。</strong>そして、その機能を担った者は、価値の配分を受けやすい。</p>
  <p>「インフルエンサーに投稿を頼む」という理解では、もう現実を捉えきれない。クリエイターは商品をつくり、販路を持ち、企業として買収される存在になった。その周囲には、彼らの事業をつくり、育て、保有し、買い取るプレイヤーが集まり始めている。</p>
  <blockquote>本レポートの問いは一つである。<br>人の人気は、誰の、どんな資産として残るのか。</blockquote>
  <p>NSIはこれまで、ファンとの間に蓄積する価値（#001 Fandomain Capital）、インフルエンサー施策のあとにブランドに残るもの（#002）、そしてその価値を企業の資産や能力につなぐ考え方（#003 Intangible Integration）を論じてきた。本稿では、その価値が「誰によって事業化され、誰の手元に残るのか」という、担い手と取引の側面に光を当てる。</p>
  <p>この問いは、日本の経営にとっても他人事ではない。2026年、コーポレートガバナンス・コードの改訂と、知財・無形資産の投資・活用に関するガイダンスにより、ブランドを含む無形資産への投資は、取締役会が説明すべきものとして扱われ始めた。人気という最も揺らぎやすい資産を、どう関係と事業に変えて残すのか。その実務の前線を、本稿は描く。</p>
  <p>以下、§02では広告主側の変化を、§03ではインフルエンサー活用が4P全体へ広がる構図を見る。§04ではクリエイター自身の事業化を、§05ではその周りに形成されつつある資本と運営の市場を扱う。そして§06で、この統合を担うのは誰かを考える。</p>
</div></section>

<!-- §02 -->
<section id="s02"><div class="wrap">
  <div class="sec-label">§02 / ADVERTISERS</div>
  <h2 class="sec">広告主側の変化：<br>「配信先として買う」から「関係として持つ」へ</h2>
  <p>インフルエンサーマーケティングの現場で、繰り返し聞かれる悩みがある。適切な人が見つからない。投稿が届くかどうか読めない。ブランドが言いたいことと、本人の表現が噛み合わない。これらは、人選・配信・制作という別々の問題に見える。しかし構造を分解すると、根は一つである。<strong>クリエイターを「配信先」として買うモデルでは、その価値も不確実性も、扱いきれなくなった。</strong></p>

  <figure>
    <div class="ftitle">三つの悩みは、同じ根から生えている</div>
    <table>
      <thead><tr><th>表面に出ている課題</th><th>背後で起きている変化</th><th>必要になる仕事</th></tr></thead>
      <tbody>
        <tr><td>適切な人が見つからない</td><td>候補者が増え、フォロワー数だけでは適合性を判断できない</td><td>カテゴリーへの理解、表現力、視聴者との関係、実績を見極める</td></tr>
        <tr><td>投稿が届くか読めない</td><td>アカウントの規模と、個々の投稿の配信量が直結しにくい</td><td>複数案の検証、継続的な起用、有料配信との組み合わせ</td></tr>
        <tr><td>ブランドと本人の表現が合わない</td><td>企業が伝えたいメッセージと、視聴者が見たいコンテンツが異なる</td><td>両者を成立させる共同企画・編集・承認の設計</td></tr>
      </tbody>
    </table>
    <figcaption><b>TABLE 1</b>　NSI作成</figcaption>
  </figure>

  <p>企業がクリエイターから買っているのは、既存のファンへのアクセスだけではない。「その界隈では何が面白く、どう話せば受け入れられるか」という、文化的・編集的な能力でもある。だから、フォロワー数の価値が相対的に下がっても、クリエイターの価値が同じように下がるとは限らない。起きているのは価値の低下ではなく、<strong>価値の置き場所の移動</strong>である。</p>
  <p>この移動は、「全部本人に任せればいい」という結論も意味しない。クリエイターは自分の視聴者を深く理解していても、ブランドの事業課題や、今回変えたい購買行動までを把握しているとは限らないからだ。実務では、企業が明確にすること（誰に何を覚えてほしいか、商品の事実、守るべき表現）、共同で考えること（視聴者にとって、その商品を取り上げる意味）、本人に委ねること（言葉遣い、構成、演出）を分けるのが筋である。問題はブリーフが詳しいこと自体ではない。目的が曖昧なまま、台詞や見せ方だけを細かく指定することにある。</p>

  <h3>Salesforceが置いた「影響力の上級副社長」</h3>
  <p>この変化を象徴するのが、Salesforceが出した一件の求人である。ポジションは「インフルエンサー戦略＆マーケティング担当・上級副社長」。基本給は年37.3万〜46.5万ドルで、ボーナスや株式報酬は別である。最高マーケティング責任者（CMO）の直下に置かれる。</p>
  <div class="deal">
    <div><small>BASE SALARY</small><b>$465K</b><span>基本給の上限。1ドル150円で約7,000万円</span></div>
    <div><small>KEY LIST</small><b>25人</b><span>特定し、維持すべき「最も影響力のある人々」</span></div>
    <div><small>REPORTING</small><b>CMO</b><span>最高マーケティング責任者の直下</span></div>
  </div>
  <p>求人票の最初に書かれた仕事は、「Salesforceにとって最も影響力のある25人を特定し、そのリストを維持すること」だ。この25人には、SNSのインフルエンサーだけでなく、メディア、アナリスト、ポッドキャスター、クリエイター、顧客、パートナー、社員、経営者も含まれる。ここでいうインフルエンサーとは、フォロワーの多い人ではない。<strong>人々が情報を知り、意見を形成し、意思決定するときに影響を与える人</strong>である。</p>
  <p>そのうえで、この25人と、個別の情報提供、先行情報、イベントへの招待、助言組織への参加、アンバサダープログラム、コンテンツでの協業を通じて、継続的な関係をつくる。求人票には、単発のキャンペーン型施策を超えて、長期的な関係と支持を構築することが明記されている。商品、マーケティング、広報、営業に加え、CEOのコミュニケーションチームとも協働する。「SNSで誰に宣伝してもらうか」を決める仕事ではなく、<strong>社会の中で影響力を持つ誰と、長期的な関係を築いておくか</strong>を、経営に近い場所で考える仕事である。</p>

  <h3>単発の手配から、継続的な運用へ</h3>
  <p>同じ方向は、データにも表れている。Northwestern大学とLTKが、クリエイターマーケティングに投資する意思決定者209人を対象に行った調査では、91%が継続的な活動を含むプログラムを運用し、92%がクリエイターのコンテンツをソーシャル広告にも使っていた。一方で、45%はスプレッドシートやメールなどの手作業に依存しており、90%が現在よりシンプルな技術環境を望んでいる。既に投資している企業を対象とした調査であり、全企業の普及率ではない点には注意が要る。</p>
  <p>示唆は明確だ。仕事の中心は、単発の投稿の手配から、継続的な制作・配信・管理へと移っている。そして、誰と組み、何が伝わり、どのコンテンツが再利用でき、どう承認すれば速く回るのかという知見は、施策のたびに企業側に蓄積されうる。#002で論じたとおり、それは施策の「あと」に残る資産であり、組織資本そのものである。<strong>関係として持つとは、この蓄積を意図して設計することに他ならない。</strong></p>
</div></section>

<!-- §03 -->
<section id="s03"><div class="wrap">
  <div class="sec-label">§03 / FROM PROMOTION TO 4P</div>
  <h2 class="sec">Promotionから4P全体へ</h2>
  <p>マーケティング・ミックスの4P（Product、Price、Place、Promotion）に照らすと、従来のインフルエンサー活用は、Promotionの、さらにその一部に位置づけられてきた。商品は企業がつくり、価格も販路も企業が決める。クリエイターは、完成した商品を「紹介する」役割を担う。</p>
  <p>いま起きているのは、この役割が4Pのすべてに広がる変化である。クリエイターは商品を共同で開発し、ブランドの価格を支え、自前の販路を持つ。そして宣伝も、単発の投稿から継続的な関係へと変わる。</p>

  <figure>
    <div class="ftitle">インフルエンサー活用は、4P全体に広がった</div>
    <table>
      <thead><tr><th></th><th>従来</th><th>いま</th><th>事例</th></tr></thead>
      <tbody>
        <tr><th>Product</th><td>完成した商品を紹介する</td><td class="hl">共同で開発し、本人のブランドを持つ</td><td>Gap×JYT、Béis、Nami Matcha</td></tr>
        <tr><th>Price</th><td>価格には関与しない</td><td class="hl">信頼が価格決定力を支え、権利にライセンス料という価格がつく</td><td>ABG</td></tr>
        <tr><th>Place</th><td>ECサイトへ送客する</td><td class="hl">メール・SMSの直接接点、店舗体験、AIを介した購買</td><td>Nami Matcha、Gap、Glance</td></tr>
        <tr><th>Promotion</th><td>投稿を依頼する</td><td class="hl">長期的な関係を築き、コンテンツを広告にも転用する</td><td>Salesforce、LTK調査</td></tr>
      </tbody>
    </table>
    <figcaption><b>FIG.2</b>　4P×クリエイターの関与。NSI作成</figcaption>
  </figure>

  <h3>Product：紹介する人から、つくる人へ</h3>
  <p>抹茶について長年発信してきたクリエイターが立ち上げたNami Matchaは、その典型である。視聴者をメールやSMSの直接接点へと移し、Whalar Group傘下のMoby Venturesがブランド戦略、市場投入、運営の基盤を構築した。2024年7月の発売では24時間で完売し、累計売上は600万ドルを超え、139か国に届いている。創業者自身が、ファン層の外にも広がるブランドを目指したことも重要だ。</p>
  <p>ここで生まれているのは「クリエイターが紹介した商品」ではなく、「クリエイターの関心と信頼から生まれた商品」である。商品の意味そのものに、本人の文脈が織り込まれている。</p>
  <figure class="photo small pad"><img src="/reports/004/nami-matcha.webp" alt="Nami Matcha" loading="lazy"><figcaption><b>PHOTO</b>　Nami Matcha。発売24時間で完売した。画像：Nami Matcha</figcaption></figure>

  <h3>Price：信頼は、価格を支える</h3>
  <p>Priceへの関与は、目立たないが本質的である。信頼する発信者が選び、つくった商品は、値引きに頼らずとも選ばれる可能性がある。ブランド価値の中核の一つが価格決定力であるなら、クリエイターの信頼はその源泉になりうる。</p>
  <p>さらに先では、人の名前や評判そのものに価格がつく。§05で見るAuthentic Brands Group（ABG）は、ブランドIPを保有し、その使用を許諾することでライセンス収益を得る。人気が権利として切り出され、取引の対象になるとき、Priceは商品の値札を超えて、<strong>無形資産の値付け</strong>へと広がる。</p>

  <h3>Place：販路と顧客接点を持つ</h3>
  <p>Nami Matchaがメール・SMSの直接接点を築いたように、クリエイターの事業は、プラットフォームのフィードの外に自前の顧客接点を持とうとする。一方で、販路の地図そのものも書き換わりつつある。</p>
  <p>2026年10月、消費者ブランドへの投資で知られるL Cattertonは、AIによる個人向け買い物エージェントを展開するGlanceへの戦略投資を発表した。GlanceはPayPalと組んで米国でアプリ内の決済を可能にし、Googleとも対応するAndroid TV上の買い物体験で提携している。生活者がまだ検索語にしていない好みを捉え、提案から購入までをAIが運ぶ経路である。</p>
  <p>この経路が広がるほど、問いは鋭くなる。<strong>クリエイターが生んだ欲求は、誰の販路で、誰の顧客データとして刈り取られるのか。</strong>生活者のための買い物助手は、同時に新しい広告・流通の門番にもなりうる。Placeへの関与とは、単に売り場を増やすことではなく、顧客との関係がどこに残るかを設計することである。</p>

  <div class="case">
    <div class="tag">CASE 1 — GAP INC.</div>
    <h4>Gapは、エンターテインメントをCEO直下の仕事にした</h4>
    <figure class="photo" style="margin:10px 0 28px"><img src="/reports/004/gap-jyt.webp" alt="JYTとPam Kaufman" loading="lazy"><figcaption><b>PHOTO</b>　左：ボーイズグループJYT。右：Pam Kaufman（Gap Inc. Chief Entertainment Officer）。画像：Gap Inc.</figcaption></figure>
    <ul class="timeline">
      <li><span>2026年1月</span>Chief Entertainment Officerを新設。Paramount出身のPam Kaufmanが、CEO Richard Dicksonの直属に就任</li>
      <li><span>2026年5月</span>Kaufmanの下にライセンス責任者を置き、ライセンスを成長の柱の一つに位置づけた</li>
      <li><span>2026年9月</span>ボーイズグループJYTと複数年契約。メンバーとのアパレル共同開発、ドキュメンタリーの共同制作、モールツアーと店舗体験を一つの取り組みにした</li>
    </ul>
    <p>JYTとの契約は、4Pのすべてにまたがっている。共同開発する商品（Product）、店舗体験とモールツアー（Place）、ドキュメンタリー（Promotion）、そしてそれらを束ねるライセンスという権利の取引（Price）。<strong>4P全体に関わるなら、それはもう宣伝部の仕事ではない。</strong>商品・店舗・コンテンツ・権利をまたいで意思決定できる経営機能が要る。Gapが、この機能をCEOの直下に置いたことの意味はそこにある。</p>
  </div>

  <h3>ファンとつくることと、外で売れ続けることは別である</h3>
  <p>ただし、4Pへの拡張は自動的に成功を約束しない。サッポロビールの「HOPPIN' GARAGE」の前身である「百人ビール・ラボ」は、約1万2000人の声を集めて商品化した。しかし一般流通では、話題による採用が時間とともに減り、コミュニティを維持する費用も課題になった。そこで一人の「主人公」と商品をつくる方法と、D2C・定期便の販路へと転換し、事業化から2年で売上は約2.5倍になったと報告されている。</p>
  <figure class="photo small pad"><img src="/reports/004/hoppin-garage.webp" alt="HOPPIN' GARAGE" loading="lazy"><figcaption><b>LOGO</b>　HOPPIN’ GARAGE（サッポロビール）。画像：サッポロビール</figcaption></figure>
  <p>Nami Matchaの成功と、百人ビール・ラボの教訓は、同じことを語っている。<strong>熱量のある人とつくることと、参加していない人に売れ続けることは、別の課題である。</strong>前者はクリエイターとファンの力で進む。後者には、販路、採算、そして広く思い出される仕組みが要る。4Pへの拡張とは、この二つを一続きに設計することである。</p>
</div></section>

<!-- §04 -->
<section id="s04"><div class="wrap">
  <div class="sec-label">§04 / CREATORS</div>
  <h2 class="sec">クリエイター側の変化：<br>タレントから事業主体へ</h2>
  <p>広告主の側から見た変化を、クリエイターの側から見直してみる。自分の商品を持つ。自分のIPを持つ。自分のメディアを持つ。クリエイターは、依頼を受けて表現するタレントから、自ら事業を営む主体へと変わりつつある。</p>
  <p>この変化は、段階として整理できる。注目を集めるだけの段階から、関係を育て、収益を生み、本人の時間から独立した組織になり、最後には資本として値付けされる段階へ。私たちはこれを、Creator Enterpriseの発展段階と呼ぶ。</p>

  <figure>
    <div class="ftitle">Creator Enterpriseの発展段階</div>
    <div class="stages">
      <div class="stage"><i>STAGE 1</i><b>Content</b><span>投稿で注目を集める。価値は到達と話題</span></div>
      <div class="stage"><i>STAGE 2</i><b>Relationship</b><span>ファンとの関係を育てる。価値は信頼と継続</span></div>
      <div class="stage"><i>STAGE 3</i><b>Revenue</b><span>商品・サービスで収益を生む。価値は売上と採算</span></div>
      <div class="stage"><i>STAGE 4</i><b>Organization</b><span>本人の時間から独立して回る。価値は再現性</span></div>
      <div class="stage cap"><i>STAGE 5</i><b>Capital</b><span>事業と権利が値付けされ、取引される。価値は持分とIP</span></div>
    </div>
    <figcaption><b>FIG.3</b>　段階は厳密な順序ではなく、重なりながら進む。NSI作成</figcaption>
  </figure>

  <p>段階が進むごとに、問いが変わる。Contentの段階では「どうすれば見られるか」が問われ、Revenueの段階では「何を、いくらで、どこで売るか」が問われる。多くのクリエイターがつまずくのは、RevenueからOrganizationへの壁である。商品が売れても、企画も発信も顧客対応も本人に依存している限り、事業は本人の時間と体力を超えて大きくならない。</p>

  <h3>事業化の三つの型</h3>
  <p>この壁をどう越えるかで、事業化の型が分かれる。</p>
  <div class="split">
    <div><b>自走型</b>本人と自前のチームで、商品・販路・組織を育てる。主導権と持分は残るが、運営の負荷と資金の制約をすべて背負う。</div>
    <div><b>インキュベート型</b>運営と資本を外部が担う。Béis×Beach House Group、Nami Matcha×Moby Ventures。立ち上がりは速いが、持分の多くは外部に渡る。</div>
    <div><b>共同保有型</b>IPを分け合い、運営は専門の事業者に委ねる。ABG×David Beckham。本人は名前と創造への関与を保ちながら、事業を拡張する。</div>
  </div>
  <p>Béisでは、Beach House Groupが初期資金として1,250万ドルを投じ、経営陣と事業の基盤を提供した。だから立ち上がりは速く、最終的には大型の買収に至った。その代わり、持分の多くは同社が持った。どの型が正しいということはない。<strong>どの型を選ぶかは、何を自分で持ち、何を誰に委ね、その対価として何を渡すかの選択である。</strong></p>

  <h3>本人の時間の限界と、AI</h3>
  <p>Organizationへの壁の根にあるのは、「本人の体は一つしかない」という制約である。MetaのMark Zuckerbergは以前から、クリエイターの時間は有限だが、ファンにはもっと対話したい需要がある、という構想を語ってきた。本人が承認した発言や作品情報をもとに、AIがファンの質問に応じ、イベントや商品へ案内し、本人に届けるべき声を拾い上げる。そうなれば、投稿が流れて終わる関係から、作品を深く知り、参加し、また戻ってくる関係へと進められる。</p>
  <p>ただし、構想と製品の現状は分けて見る必要がある。そして、増やすべきものは「本人から返事が来たように見えるメッセージ」ではない。AIが本人を装えば、対話の量は増えても信頼を失う。AIは、本人との直接の対話を薄める代用品ではなく、そこへ至るファン体験を豊かにする案内役であるべきだ。そう設計できたとき、AIはOrganizationの段階を支える、運営能力の一部になる。</p>
</div></section>

<!-- §05 -->
<section id="s05"><div class="wrap">
  <div class="sec-label">§05 / CAPITAL &amp; OPERATORS</div>
  <h2 class="sec">資本・運営側：<br>つくる・育てる・持つ・買う</h2>
  <p>クリエイターの事業化が進むにつれ、その周りに新しい市場が形成されつつある。人気を事業にし、育て、権利として保有し、企業として買い取る。それぞれの機能を担うプレイヤーが、いま相次いで登場している。</p>

  <figure style="max-width:none">
    <div class="ftitle">Creator Enterpriseをめぐるプレイヤー地図</div>
    <div class="pmap">
      <div class="pcol"><h5><small>CREATE</small>つくる</h5><ul>
        <li><b>Beach House Group</b>消費者ブランドのインキュベーター。Béisを共同創業</li>
        <li><b>Moby Ventures</b>Whalar Group傘下。Nami Matchaの事業基盤を構築</li></ul></div>
      <div class="pcol"><h5><small>GROW</small>育てる</h5><ul>
        <li><b>Night / Night Capital</b>MrBeastと歩んだエージェンシー。商品開発から投資部門まで一社で持つ</li></ul></div>
      <div class="pcol"><h5><small>HOLD</small>持つ</h5><ul>
        <li><b>Authentic Brands Group</b>ブランドIPを保有し、ライセンスで収益化</li>
        <li><b>OBSN</b>ABG×Steven Bartlett。Creator Enterpriseを育てる事業</li></ul></div>
      <div class="pcol"><h5><small>ACQUIRE</small>買う</h5><ul>
        <li><b>Compound Creative Holdings</b>CAA×TPG系IMC。2.5億ドル規模の持株会社</li>
        <li><b>Samsonite Group</b>事業会社としてBéisを買収</li></ul></div>
    </div>
    <figcaption><b>FIG.4</b>　各社は複数の機能にまたがる。主な役割で分類した。NSI作成</figcaption>
  </figure>

  <div class="case">
    <div class="tag">CASE 2 — NIGHT</div>
    <h4>エージェンシーが、商品開発と資本まで持つ</h4>
    <figure class="photo small pad" style="margin:10px auto 28px"><img src="/reports/004/feastables.webp" alt="Feastables" loading="lazy"><figcaption><b>PHOTO</b>　MrBeastのチョコレートブランドFeastables。クリエイター発の商品の例。画像：Feastables</figcaption></figure>
    <p>Nightは、MrBeastとともに歩んだクリエイター・エージェンシーとして知られる。注目すべきは、その守備範囲だ。タレントのマネジメントにとどまらず、クリエイターとの商品開発、そして流通の壁を越えるための投資を担うCapital部門（Night Capital）まで、一社の中に持っていた。消費者向け企業を創り、買い、運営することも掲げている。</p>
    <p>クリエイターの事業化で最も重い課題は、商品を思いつくことではなく、在庫、販路、資金を手当てし、店頭に並べ続けることにある。Nightはそこまで踏み込んだ。<strong>エージェンシーの仕事を「人を代理する」から「人と事業をつくる」へ拡張した、先端的な例</strong>である。</p>
  </div>

  <div class="case">
    <div class="tag">CASE 3 — AUTHENTIC BRANDS GROUP</div>
    <h4>ブランドという無形資産を買い集め、パートナー網で収益化する</h4>
    <figure class="photo" style="margin:10px 0 28px"><div class="logos"><img src="/reports/004/ovo.webp" alt="OVO" loading="lazy"><img src="/reports/004/abg.webp" alt="Authentic Brands Group" loading="lazy"></div><figcaption><b>LOGO</b>　左：OVO（October’s Very Own）。右：Authentic Brands Group。画像：各社</figcaption></figure>
    <p>ABGは、ReebokやChampionなどのブランドIPを保有し、商品開発・製造・販売は地域やカテゴリーごとのパートナーと組む。自社の仕事は、ブランドの方向を管理し、適切な事業者につなぎ、ライセンス収益を得ることだ。公式サイトによれば、ポートフォリオは50超のブランド、提携先は1,700社超に及ぶ。公表される年間小売売上高380億ドル超は、提携先も含む商品の売上であり、ABG自身の売上高ではない。</p>
    <p>ABGが扱うのは、服飾ブランドだけではない。人の名前や評判を事業化する権利も扱う。David Beckhamとはブランドを共同保有・運営し、Drakeが共同創業したOVOでは、IPの過半持分を取得した。そのときの分業がよくできている。</p>
    <div class="split">
      <div><b>権利</b>ABGがIPの過半持分を取得</div>
      <div><b>創造</b>Drakeは持分と創造面への関与を維持</div>
      <div><b>実装</b>デザイン・商品開発・店舗運営の事業はVince Holdingが取得</div>
    </div>
    <p>ABGは「良い広告を考える」会社ではない。<strong>誰が権利を持ち、誰が商品をつくり、誰が売るとブランドが育つか</strong>を設計する会社である。そして2026年9月、ABGはSteven Bartlettの会社と組み、Creator Enterpriseを育てる事業「OBSN」を立ち上げた。Bartlett側がメディア、データ、オーディエンスの形成を、ABG側が商品、ライセンス、提携、世界的な流通を担う構想である。発表段階であり成果はこれからだが、人気を企業に変える仕組みを、そのまま事業にした例と言える。</p>
  </div>

  <figure>
    <div class="ftitle">何を持ち、どう稼ぐか：三つのモデルの比較</div>
    <table>
      <thead><tr><th></th><th>典型的なPE</th><th>ABG型</th><th>タレント・エージェンシー</th></tr></thead>
      <tbody>
        <tr><th>保有するもの</th><td>企業の株式・事業</td><td class="hl">ブランドを中心とするIPやその持分</td><td>原則として持たない（代理する）</td></tr>
        <tr><th>価値の上げ方</th><td>経営改善、成長投資、事業再編</td><td class="hl">ブランド管理、商品分野・地域の拡張、運営パートナーの組成</td><td>仕事の獲得、条件交渉、キャリア設計</td></tr>
        <tr><th>主な収益</th><td>価値を高めた後の売却益</td><td class="hl">継続的なライセンス収益</td><td>取引額に応じた手数料</td></tr>
      </tbody>
    </table>
    <figcaption><b>TABLE 2</b>　典型像による比較。実際の各社は複数の要素を組み合わせる。NSI作成</figcaption>
  </figure>

  <div class="case">
    <div class="tag">CASE 4 — COMPOUND CREATIVE HOLDINGS</div>
    <h4>タレント・エージェンシーとPEが、クリエイター企業を買いに来た</h4>
    <p>世界最大級のタレント・エージェンシーであるCAAと、PE大手TPG傘下のIntegrated Media Company（IMC）は、Compound Creative Holdingsを設立した。2億5,000万ドル規模の持株会社で、クリエイターエコノミーをリードする企業のポートフォリオを取得、運営、成長させることを目的に掲げる。率いるのは、CAA Evolutionで15年以上にわたりエンターテインメント・メディア企業に助言し、YouTubeクリエイター集団Dude Perfectへの1億ドル超の成長投資を仲介した人物である。</p>
    <p>両社の声明が示す認識は明快だ。クリエイターは、視聴者との直接のつながりと、自らのIPの所有権を備えたメディア企業を築きつつある。そしてこの分野では、資本だけでは足りず、運営の支援が要る。300人以上のトップクリエイターを抱えるCAAの既存のクリエイター事業とは独立して運営される点も、<strong>「代理」と「保有」を別の事業として切り分けた</strong>ことを示している。</p>
  </div>

  <div class="deal">
    <div><small>COMPOUND</small><b>$250M</b><span>クリエイター企業を取得・運営する持株会社の規模</span></div>
    <div><small>BÉIS</small><b>$210M</b><span>Samsoniteによる買収時の企業価値</span></div>
    <div><small>ABG</small><b>1,700+</b><span>ブランドIPを実装する提携先の数</span></div>
  </div>

  <h3>価値の3層：どの層を持つかで、取り分が決まる</h3>
  <p>ここまでの事例を貫くのは、Creator Enterpriseの価値が三つの層に分かれるという構造である。</p>
  <figure>
    <div class="ftitle">Creator Enterpriseの価値の3層</div>
    <div class="layers">
      <div class="layer"><div class="ln"><small>LAYER 1</small>意味・評判</div><div><span class="lh">どこに宿るか</span>人々の頭の中。クリエイターへの信頼、世界観、ファンとの関係</div><div><span class="lh">主な担い手</span>クリエイター本人、ファン</div></div>
      <div class="layer em"><div class="ln"><small>LAYER 2</small>権利・IP</div><div><span class="lh">どこに宿るか</span>契約。商標、肖像、コンテンツ、持分として保有・取引できる</div><div><span class="lh">主な担い手</span>ABG、Compound、インキュベーター、本人</div></div>
      <div class="layer"><div class="ln"><small>LAYER 3</small>実装</div><div><span class="lh">どこに宿るか</span>商品、販路、運営、組織。価値を売上に変える仕組み</div><div><span class="lh">主な担い手</span>Vince、Moby Ventures、事業会社、運営パートナー</div></div>
    </div>
    <figcaption><b>FIG.5</b>　NSI作成</figcaption>
  </figure>
  <p>重要なのは、第1層と第2層が別物だということだ。<strong>消費者の頭の中にあるブランドと、契約で保有・取引できる権利は一致しない。</strong>権利は買えても、意味は放っておけば衰える。だからABGも、マーケティング、コンテンツ、商品品質の統制を続けなければならない。逆に、意味と評判だけを持っていても、権利と実装を他者が握れば、価値の多くはそちらへ流れる。Béisの持分構成は、その一例として読める。</p>
  <p>クリエイターにとって、この構造は交渉の地図になる。自分はどの層を持ち、どの層を誰に委ね、その対価として何を渡すのか。企業にとっては、関与の仕方を選ぶ地図になる。起用するのか、共同で開発するのか、権利を共同で保有するのか、事業ごと買うのか。<strong>「インフルエンサー施策」という一つの言葉の下に、実はまったく異なる取引が並んでいる。</strong></p>

  <h3>個人に依存する価値と、個人から独立する価値</h3>
  <p>ただし、この構造にはもう一つ、見落とせない側面がある。第1層の価値は、本人の名前と評判に強く結びついている。それは立ち上がりの原動力であると同時に、最大のリスクでもある。本人の炎上やスキャンダル、あるいは単純な飽きによって、事業の土台が揺らぐ可能性があるからだ（いわゆるキーマンリスクである）。</p>
  <p>だから、人気で立ち上げた事業にとっての課題は、<strong>いかに個人の人気から独立した価値へ移行するか</strong>に移っていく。Béisでは、買収後も創業者がクリエイティブとデザインを率い続けている。Nami Matchaの創業者は、ファン層の外にも広がるブランドを目指した。これらは、人気を失わずに独立性を高める、という両立の難しい課題への向き合い方として読める。投資する側にとっては、キーマンへの依存度とその緩和策が、評価の重要な項目になる。クリエイター自身にとっても、独立性の高い事業ほど高く値付けされうる、ということである。</p>
</div></section>

<!-- §06 -->
<section id="s06"><div class="wrap">
  <div class="sec-label">§06 / INTEGRATORS</div>
  <h2 class="sec">統合の担い手：<br>三つの円の重なりに立つのは誰か</h2>
  <p>価値の3層を束ね、人気を持続する事業にするには、異なる三つの能力が要る。生活者の気持ちを動かし、意味をつくる力。商品をつくり、採算を合わせ、販路を回す力。そして、投資し、保有し、提携し、時に売却する資本の力である。</p>

  <figure>
    <div class="ftitle">三つの円：需要をつくり、事業を動かし、価値を育てる</div>
    <svg class="triad" viewBox="0 0 620 520" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans JP, sans-serif">
      <circle cx="220" cy="190" r="150" fill="#14213d" fill-opacity=".08" stroke="#14213d" stroke-width="2"/>
      <circle cx="400" cy="190" r="150" fill="#14213d" fill-opacity=".08" stroke="#14213d" stroke-width="2"/>
      <circle cx="310" cy="345" r="150" fill="#3FBF9B" fill-opacity=".16" stroke="#23876b" stroke-width="2.5"/>
      <text x="160" y="140" text-anchor="middle" font-size="22" font-weight="700" fill="#14213d">広告・</text>
      <text x="160" y="170" text-anchor="middle" font-size="22" font-weight="700" fill="#14213d">クリエイティブ</text>
      <text x="160" y="198" text-anchor="middle" font-size="16" fill="#4a5568">需要をつくる</text>
      <text x="460" y="140" text-anchor="middle" font-size="22" font-weight="700" fill="#14213d">事業開発・</text>
      <text x="460" y="170" text-anchor="middle" font-size="22" font-weight="700" fill="#14213d">運営</text>
      <text x="460" y="198" text-anchor="middle" font-size="16" fill="#4a5568">事業を動かす</text>
      <text x="310" y="430" text-anchor="middle" font-size="22" font-weight="700" fill="#23876b">投資・資本</text>
      <text x="310" y="458" text-anchor="middle" font-size="16" fill="#4a5568">価値を育て、活用する</text>
      <text x="310" y="252" text-anchor="middle" font-size="17" font-weight="700" fill="#14213d">Creator</text>
      <text x="310" y="275" text-anchor="middle" font-size="17" font-weight="700" fill="#14213d">Enterprise</text>
    </svg>
    <figcaption><b>FIG.6</b>　NSI作成</figcaption>
  </figure>

  <p>§05で見たプレイヤーは、いずれもこの重なりのどこかに立っている。ABGは資本と事業開発の重なりに立ち、広告の専門能力は外部と組む。実際、リテールメディアや広告運用では、Omnicom傘下のFlywheelと提携している。ここでは、<strong>広告会社はABGの競合ではなく、ABGが組み合わせる専門家の一つ</strong>という配置になっている。</p>

  <h3>広告会社は、どこまで踏み出すか</h3>
  <p>では、意味をつくる力を本業とする広告会社やクリエイティブ・エージェンシーは、この重なりに立てるのか。海外では、その先例が少しずつ現れている。</p>
  <figure>
    <div class="ftitle">広告会社が、事業と資本に参加し始めている</div>
    <table>
    <thead><tr><th>形</th><th>会社</th><th>何をしているか</th></tr></thead>
    <tbody>
      <tr><td>投資部門をつくる</td><td>R/GA Ventures</td><td>10年あまりで約200社に投資。資金に加え、エージェンシーのサービスと事業連携を提供</td></tr>
      <tr><td>持分と引き換えに担う</td><td>Anomaly</td><td>リップバームEOSの商品戦略と工業デザインを、持分と引き換えに担った</td></tr>
      <tr><td>資本と創造を兼ねる</td><td>Bullish</td><td>初期投資とクリエイティブを兼ねる会社として出発し、消費者ブランドの成長を支援</td></tr>
      <tr><td>育てた事業の価値に参加する</td><td>W Creative Capital</td><td>PR支援を起点に、Pizza Pilgrimsの事業価値に持分で参加</td></tr>
    </tbody>
    </table>
    <figcaption><b>TABLE 3</b>　広告会社による事業・資本への参加例。各社公表資料、CMO Insider（2026年10月）ほかよりNSI作成</figcaption>
  </figure>
  <p>背景には、報酬モデルの変化がある。WFAとAgency Mania Solutionsの調査では、多国籍企業69社が「標準」とする広告会社への報酬モデルのうち、工数ベースは2011年の54%から2026年には19%へと減り、成果物や成果に連動するモデルが増えている。時間を売る仕事から、成果を売る仕事へ。その先で、選んだ案件では、育てた事業の価値そのものに参加する形が始まっている。</p>
  <p>ただし、これはまだ一般的な手法ではない。広告と投資は別の技能であり、担い手の人と専門性に依存する、という業界アナリストの指摘もある。だから現実的な道筋は、すべてを自前で抱えることではない。<strong>意味をつくる力を核に、事業の運営者や投資の専門家とチームを組み、三つの円の重なりを案件ごとにつくること</strong>である。</p>

  <h3>すべての企業が、M&amp;Aをする必要はない</h3>
  <p>ここまで見てきたBéisやABGの事例は、巨大なディールに見えるかもしれない。しかし、Creator Enterpriseへの関わり方は、段階的なグラデーションである。<strong>自社がどこまで踏み込むかは、選べる。</strong></p>
  <figure>
    <div class="ftitle">関わり方のグラデーション：自社の立ち位置を選ぶ</div>
    <div class="stages three">
      <div class="stage"><i>STEP 1 — §02</i><b>関係資産</b><span>クリエイターとの関係、選定知識、再利用できるコンテンツを蓄積する。単発の起用から、継続的な関係へ。</span></div>
      <div class="stage"><i>STEP 2 — §03</i><b>共同開発</b><span>商品・体験・コンテンツをクリエイターと共同でつくる。4Pのうち、Promotion以外にも関わる。</span></div>
      <div class="stage cap"><i>STEP 3 — §05</i><b>IP・資本参加</b><span>権利や持分を共同で保有し、事業として運営・投資する。専門家やパートナーと組む。</span></div>
    </div>
    <figcaption><b>FIG.7</b>　段階が進むほど、関与は深くなり、必要な専門能力と負うリスクも増える。NSI作成</figcaption>
  </figure>

  <h3>立場ごとの問い</h3>
  <figure>
    <table>
      <thead><tr><th>立場</th><th>問われていること</th></tr></thead>
      <tbody>
        <tr><th>広告主</th><td>クリエイターとの関係を、単発の起用ではなく、蓄積する資産として持てているか。4Pのどこまでを共同でつくるのか</td></tr>
        <tr><th>クリエイター・事務所</th><td>価値の3層のうち、どれを自分で持ち、どれを誰に委ねるのか。その対価として何を渡すのか</td></tr>
        <tr><th>支援会社</th><td>伝える仕事にとどまるのか。事業の設計・運営・資本まで、どの範囲に踏み出すのか。誰と組むのか</td></tr>
      </tbody>
    </table>
    <figcaption><b>TABLE 4</b>　NSI作成</figcaption>
  </figure>

  <div class="check">
    <h4>会議で使える6つの問い</h4>
    <ol>
      <li>私たちがクリエイターから買っているのは、到達か、編集の能力か、信頼か。それぞれをどう評価しているか。</li>
      <li>直近の施策で、誰と組み、何が伝わり、どのコンテンツを再利用できるかという知見は、社内に残っているか。</li>
      <li>クリエイターとの取り組みは、4Pのどこに関わっているか。Promotion以外に広げる余地はあるか。</li>
      <li>クリエイターと共同でつくった価値について、権利・顧客データ・収益の配分は事前に設計されているか。</li>
      <li>ファンとつくった商品を、参加していない人にも売れ続けるようにする販路と採算の計画はあるか。</li>
      <li>広告・事業開発・投資のうち、自社に欠けている能力はどれか。それを誰と組んで補うか。</li>
    </ol>
  </div>
</div></section>

<!-- §07 -->
<section id="s07"><div class="wrap">
  <div class="sec-label">§07 / EPILOGUE</div>
  <h2 class="sec">人気が残すもの</h2>
  <p>NSIのレポートは、一つの問いを角度を変えて追いかけてきた。#001では、ファンとの間に何が蓄積するかを。#002では、インフルエンサー施策が終わったあと、ブランドに何が残るかを。#003では、その価値を企業の資産と能力につなぐ統合の考え方を。そして本稿では、その価値が誰によって事業化され、誰の手元に残るのかを見た。</p>
  <p>S&amp;P 500の時価総額のうち、無形の価値は約9割を占めると推計されている。日本でも、無形資産への投資を取締役会が説明すべきものとして扱う流れが強まっている（§01参照）。人の気持ちを動かす仕事は、企業価値の言葉で語られるべき時代に入っている。</p>
  <p>Creator Enterpriseの台頭は、その最前線である。人気は、個人から生まれる。しかし、人気が何として残るかは、設計次第で変わる。一回の話題で消えることもあれば、関係として蓄積されることもある。商品として売れ続けることもあれば、権利として値付けされ、取引されることもある。</p>
  <blockquote>人気を生むことは、もはや終点ではない。<br>問われているのは、その人気を、誰とどんな資産に変えるかである。</blockquote>
  <p>広告とコミュニケーションの産業は、人の気持ちを動かし、意味をつくる力を磨いてきた。その力を、事業が残る力へと引き継げるか。三つの円の重なりに立つ担い手は、まだ決まっていない。</p>
</div></section>

<!-- refs -->
<section class="refs"><div class="wrap">
  <div class="sec-label">REFERENCES</div>
  <h2 class="sec">参考文献</h2>
  <ol>
    <li>Samsonite Group「Samsonite to Acquire Majority Stake in Travel Brand Béis for US$178.5 Million」（2026年8月）／同社による買収完了の発表（2026年10月）</li>
    <li>Los Angeles Times「Samsonite, Béis $210M valuation deal」（2026年9月1日）</li>
    <li>Salesforce 求人票「SVP, Influencer Strategy &amp; Marketing」（2026年）</li>
    <li>Spiegel Research Center, Medill School, Northwestern University × LTK「クリエイターマーケティングに関する意思決定者調査」</li>
    <li>Gap Inc.「Chief Entertainment Officer新設」（2026年1月）、「Head of Licensing就任」（2026年5月）、「JYTとの複数年契約」（2026年9月）</li>
    <li>Shopify「Nami Matcha」事例（2026年3月）</li>
    <li>米満良平・西川英彦「企業の共創の進化 ― HOPPIN’ GARAGEの挑戦」『マーケティングジャーナル』43(2), 2023</li>
    <li>Glance／L Catterton 戦略投資に関する発表（2026年10月26日）、PayPal・Googleとの提携に関する発表</li>
    <li>Authentic Brands Group 公式サイト、OVOに関する発表、OBSN設立に関する発表（2026年9月）、Flywheelとの提携に関する発表</li>
    <li>CAA × Integrated Media Company「Compound Creative Holdings設立」プレスリリース</li>
    <li>Night 公式サイト／Night Capitalに関する資料</li>
    <li>WFA × Agency Mania Solutions「How Brands Define, Scope and Reward Agency Work」（2026年9月）</li>
    <li>CMO Insider「広告会社による持分モデルに関する記事」（2026年10月）</li>
    <li>R/GA Ventures、Anomaly（Intellectual Property）、Bullish、W Creative Capital 各社公式資料</li>
    <li>Ocean Tomo「Intangible Asset Market Value Study」2025年版</li>
    <li>金融庁・東京証券取引所「コーポレートガバナンス・コード（2026年改訂版）」／内閣官房「価値創造を加速する知財・無形資産投資・活用のガイダンス」（2026年8月3日）</li>
    <li>New Strategy Institute「NSI Report #001 Fandomain Capital」「#002」「#003 Intangible Integration」（2026年）</li>
  </ol>
  <div class="author">
    <img class="avatar" src="/amano.jpg" alt="天野彬" width="120" height="120">
    <div><h4>天野 彬　Akira Amano</h4>
    <p>株式会社DCXforce 執行役員 Chief Strategy Officer／New Strategy Institute Founding Director。電通で14年にわたりSNS・ソーシャルメディアの研究開発と戦略コンサルティングに携わり、2026年4月より現職。日経電子版Think!エキスパート、Forbes JAPANコラムニスト、明治学院大学非常勤講師。著書多数。SNSの現象を、ブランド価値と無形資産の形成につなぐ研究を続けている。</p></div>
  </div>
</div></section>

</main>
`;

export default function Report004Page() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;700;900&family=JetBrains+Mono:wght@400;500;700&display=swap"
        rel="stylesheet"
      />

      <Navbar />

      <div className="nsi004">
        <div dangerouslySetInnerHTML={{ __html: html }} />

        <div className="cta">
          <div className="wide">
            <div className="eyebrow">— PRACTICE</div>
            <h2>
              クリエイターとの関係を、
              <br />
              事業と資産に変えるために。
            </h2>
            <p>
              NSIとDCXforceは、クリエイターやファンとの共創を、商品・事業・無形資産の設計までつなぐご相談を承っています。本レポートのPDF版もご用意しています。
            </p>
            <a
              className="btn"
              id="gtm-reports-004-contact"
              href="mailto:a.amano@dcxforce.co.jp?subject=Creator%20Enterprise%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E3%81%94%E7%9B%B8%E8%AB%87"
            >
              相談する
            </a>

            <DownloadForm />

            <p className="back">
              <a href="/reports/003">NSI REPORT #003 を読む ↗</a>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
