import PageLayout from '../components/PageLayout'
import SectionHeading from '../components/SectionHeading'
import FadeInView from '../components/FadeInView'

const theaters = [
  { area: '東京', name: '有楽町朝日ホール', note: '第26回東京フィルメックス' },
]

export default function Theater() {
  return (
    <PageLayout>
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <SectionHeading title="THEATER" subtitle="劇場情報" />

        {/* Screening info */}
        <FadeInView>
          <div className="p-8 md:p-12 bg-bg-card border border-black/8 mb-12">
            <p className="text-[10px] tracking-[0.3em] text-accent mb-4">UPCOMING</p>
            <h2 className="font-serif text-xl md:text-2xl tracking-wider text-text">
              第26回東京フィルメックス
            </h2>
            <p className="text-sm text-text-muted mt-2 tracking-wide">コンペティション部門</p>

            <div className="mt-8 grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-[10px] tracking-[0.2em] text-text-muted mb-1">DATE</p>
                <p className="text-sm tracking-wider text-text">2025年11月22日（土）</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] text-text-muted mb-1">TIME</p>
                <p className="text-sm tracking-wider text-text">15:20〜</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] text-text-muted mb-1">VENUE</p>
                <p className="text-sm tracking-wider text-text">有楽町朝日ホール</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-black/8">
              <p className="text-[10px] tracking-[0.2em] text-text-muted mb-1">GUEST</p>
              <p className="text-sm tracking-wider text-text">内山拓也監督</p>
            </div>
          </div>
        </FadeInView>

        {/* Theater list */}
        <FadeInView delay={0.2}>
          <h3 className="text-[11px] tracking-[0.3em] text-text-muted mb-8">THEATERS</h3>
          <div className="space-y-0">
            {theaters.map((theater, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-5 border-b border-black/8"
              >
                <div className="flex items-center gap-6">
                  <span className="text-[10px] tracking-wider text-accent w-12">{theater.area}</span>
                  <span className="text-sm tracking-wider text-text">{theater.name}</span>
                </div>
                {theater.note && (
                  <span className="text-[10px] tracking-wider text-text-muted hidden md:block">
                    {theater.note}
                  </span>
                )}
              </div>
            ))}
          </div>
        </FadeInView>

        {/* More theaters notice */}
        <FadeInView delay={0.3}>
          <div className="mt-16 text-center">
            <p className="text-sm text-text-muted tracking-wide">
              全国の公開劇場は決まり次第、順次更新いたします。
            </p>
          </div>
        </FadeInView>
      </section>
    </PageLayout>
  )
}
