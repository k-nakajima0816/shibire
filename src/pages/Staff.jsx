import PageLayout from '../components/PageLayout'
import SectionHeading from '../components/SectionHeading'
import FadeInView from '../components/FadeInView'

const staffList = [
  { role: '監督・脚本', name: '内山拓也' },
  { role: 'プロデューサー', name: '—' },
  { role: '撮影', name: '—' },
  { role: '照明', name: '—' },
  { role: '録音', name: '—' },
  { role: '美術', name: '—' },
  { role: '編集', name: '—' },
  { role: '音楽', name: '—' },
]

export default function Staff() {
  return (
    <PageLayout>
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <SectionHeading title="STAFF" subtitle="スタッフ" />

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-0">
          {/* Director feature */}
          <FadeInView className="md:col-span-2 mb-16">
            <div className="grid md:grid-cols-[280px_1fr] gap-8 md:gap-12 p-8 md:p-12 bg-bg-card border border-black/8">
              {/* Director photo */}
              <div className="aspect-square bg-bg border border-black/8 flex items-center justify-center">
                <p className="text-text-muted/20 text-[10px] tracking-wider">DIRECTOR PHOTO</p>
              </div>

              <div className="flex flex-col justify-center">
                <p className="text-[10px] tracking-[0.3em] text-text-muted mb-2">DIRECTOR</p>
                <h2 className="font-serif text-2xl md:text-3xl tracking-wider text-text">
                  内山拓也
                </h2>
                <p className="text-[11px] tracking-wider text-text-muted mt-1">UCHIYAMA Takuya</p>

                <p className="mt-6 text-sm leading-loose text-text-muted tracking-wide">
                  1992年新潟県出身。長編映画『佐々木、イン、マイマイン』で新藤兼人賞を受賞。
                  以降、故郷である日本海沿いの町を舞台にした作品を撮り続け、本作が4作目の長編となる。
                </p>

                <p className="mt-4 text-sm leading-loose text-text-muted tracking-wide">
                  主な作品に『佐々木、イン、マイマイン』『ヴィレッジ』など。
                </p>
              </div>
            </div>
          </FadeInView>

          {/* Staff list */}
          {staffList.map((staff, i) => (
            <FadeInView key={i} delay={i * 0.08}>
              <div className="flex items-baseline justify-between py-5 border-b border-black/8">
                <span className="text-[11px] tracking-[0.15em] text-text-muted">{staff.role}</span>
                <span className="text-sm tracking-wider text-text">{staff.name}</span>
              </div>
            </FadeInView>
          ))}
        </div>
      </section>
    </PageLayout>
  )
}
