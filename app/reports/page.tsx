import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ReportsPage() {
  return (
    <main>
      <Navbar />

      {/* ── Hero ── */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="font-inter text-xs font-semibold tracking-[0.2em] text-gold uppercase mb-8">
            Reports / New Strategy Institute
          </p>
          <h1 className="font-playfair text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
            戦略の知を、形にする。
          </h1>
          <p className="font-inter text-base text-white/55 max-w-2xl leading-relaxed">
            NSIはリサーチレポートやニュースレターを通じて、ソーシャル・ファイナンス・ナラティブの交差点から、事業価値を蓄積するためのマーケティング戦略を提示します。
          </p>
        </div>
      </section>

      {/* ── Featured Report ── */}
      <section style={{ backgroundColor: "#f9f8f5" }} className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="font-inter text-xs font-semibold tracking-[0.2em] text-gold uppercase mb-12">
            Featured Report
          </p>

          <div className="max-w-3xl flex flex-col gap-10">
            {/* Report info */}
            <div>
              <p className="font-inter text-xs font-semibold text-navy/40 tracking-widest uppercase mb-4">
                AI & Consumers · #005
              </p>
              <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-navy leading-snug mb-6">
                AI×生活者の「二重デコーディング（Double Decoding）」
              </h2>
              <div className="w-10 h-0.5 bg-gold mb-6" />
              <p className="font-inter text-base text-navy/65 leading-relaxed">
                生活者はAIに買い物を「代行」させているのではない。機械が読み換えた世界を、もう一度自分の文脈で読み直している。AIと生活者が入れ子になって読み合う構造を「二重デコーディング」として定式化し、企業コミュニケーションとブランド資産の再設計を論じる。
              </p>
            </div>

            {/* Metadata */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="font-inter text-xs text-navy/40 uppercase tracking-widest w-20">
                  著者
                </span>
                <a href="/profile" className="font-inter text-sm font-semibold text-navy hover:text-gold transition-colors">
                  天野 彬
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-inter text-xs text-navy/40 uppercase tracking-widest w-20">
                  形式
                </span>
                <span className="font-inter text-sm font-semibold text-navy">
                  Webレポート、希望者にPDF版を配布
                </span>
              </div>
            </div>

            {/* CTA */}
            <div>
              <a
                href="/reports/005"
                className="inline-block font-inter text-sm font-semibold bg-navy text-gold px-8 py-4 rounded tracking-widest uppercase hover:bg-navy/85 transition-colors"
              >
                レポートを読む →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Past Reports ── */}
      <section className="bg-white py-16 lg:py-20 border-t border-navy/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="font-inter text-xs font-semibold tracking-[0.2em] text-gold uppercase mb-10">
            Past Reports
          </p>

          <div className="max-w-3xl flex flex-col gap-6">
            <p className="font-inter text-xs font-semibold text-navy/40 tracking-widest uppercase mb-1">
              Creator Economy · #004
            </p>
            <h3 className="font-playfair text-xl lg:text-2xl font-bold text-navy leading-snug">
              クリエイターは企業になる ―― 人気が事業を生み、資本として値付けされる回路
            </h3>
            <p className="font-inter text-base text-navy/65 leading-relaxed">
              クリエイターは、商品をつくり、販路を持ち、企業として買収される存在になった。インフルエンサー活用が4P全体へ広がる構図と、人気が事業になり資本として値付けされる市場の現在を描き、その統合の担い手は誰かを問う。
            </p>
            <a
              href="/reports/004"
              className="font-inter text-sm font-semibold text-navy hover:text-gold transition-colors"
            >
              レポートを読む →
            </a>
          </div>

          <div className="max-w-3xl flex flex-col gap-6 mt-14 pt-14 border-t border-navy/10">
            <p className="font-inter text-xs font-semibold text-navy/40 tracking-widest uppercase mb-1">
              Intangible Assets · #003
            </p>
            <h3 className="font-playfair text-xl lg:text-2xl font-bold text-navy leading-snug">
              Intangible Integration ―― 「伝え方の統合」から「無形資産の統合」へ
            </h3>
            <p className="font-inter text-base text-navy/65 leading-relaxed">
              広告産業のインテグレーション史から、Intangible IntegrationとMultiplier Deploymentという新しい経営実践を構想する。広告は、企業に何を残せるか——その問いに挑む、NSI第一期三部作の完結編。
            </p>
            <a
              href="/reports/003"
              className="font-inter text-sm font-semibold text-navy hover:text-gold transition-colors"
            >
              レポートを読む →
            </a>
          </div>

          <div className="max-w-3xl flex flex-col gap-6 mt-14 pt-14 border-t border-navy/10">
            <p className="font-inter text-xs font-semibold text-navy/40 tracking-widest uppercase mb-1">
              Influencer Marketing · #002
            </p>
            <h3 className="font-playfair text-xl lg:text-2xl font-bold text-navy leading-snug">
              インフルエンサー施策が終わったあと、ブランドに何が残るか
            </h3>
            <p className="font-inter text-base text-navy/65 leading-relaxed">
              再生数・保存数の報告だけで施策を終えず、ブランド想起、再利用できる表現、クリエイターとの関係、次回に生かせる学びまで、企画段階で「何を残すか」を決めておく。実証研究とケーススタディから、次の起用・企画・評価へつなぐための実務設計を提示する。
            </p>
            <a
              href="/reports/002"
              className="font-inter text-sm font-semibold text-navy hover:text-gold transition-colors"
            >
              レポートを読む →
            </a>
          </div>

          <div className="max-w-3xl flex flex-col gap-6 mt-14 pt-14 border-t border-navy/10">
            <p className="font-inter text-xs font-semibold text-navy/40 tracking-widest uppercase mb-1">
              SNS Marketing · #001
            </p>
            <h3 className="font-playfair text-xl lg:text-2xl font-bold text-navy leading-snug">
              ファン資本の再設計――AI時代のSNSマーケティングを、運用から資本形成へ
            </h3>
            <p className="font-inter text-base text-navy/65 leading-relaxed">
              SNSマーケティングの定石は、届けることに最適化されてきた。しかしAIが情報を中間処理する時代、蓄積されたシグナルの一貫性が評判を左右する比重は増している。本レポートは「Fandomain Capital」という独自概念を軸に、ファンとの関係性を経営資本として捉え直し、その設計・観測・実装の枠組みを提示する。
            </p>
            <a
              href="/reports/001"
              className="font-inter text-sm font-semibold text-navy hover:text-gold transition-colors"
            >
              レポートを読む →
            </a>
          </div>
        </div>
      </section>

      {/* ── Newsletter banner ── */}
      <section className="bg-navy py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <p className="font-inter text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Newsletter
            </p>
            <p className="font-playfair text-2xl lg:text-3xl font-bold text-white">
              NSI Newsletter
            </p>
            <p className="font-inter text-sm text-white/50 leading-relaxed">
              AIが駆動するソーシャルトレンド、熱狂を生むナラティブ、そしてマーケティング戦略を読み解くためのニュースレター
            </p>
          </div>
          <a
            href="/#newsletter"
            className="flex-shrink-0 font-inter text-sm font-semibold border border-gold text-gold px-8 py-4 rounded hover:bg-gold/10 transition-colors tracking-widest uppercase whitespace-nowrap"
          >
            登録する →
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
