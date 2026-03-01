import PageLayout from '../components/PageLayout'
import SectionHeading from '../components/SectionHeading'
import FadeInView from '../components/FadeInView'

const castMembers = [
  { name: '（主演）', role: 'ハル', image: null },
  { name: '（出演）', role: '母・恵子', image: null },
  { name: '（出演）', role: '父・浩介', image: null },
  { name: '（出演）', role: '—', image: null },
]

export default function Cast() {
  return (
    <PageLayout>
      <section className="max-w-5xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <SectionHeading title="CAST" subtitle="キャスト" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {castMembers.map((member, i) => (
            <FadeInView key={i} delay={i * 0.15}>
              <div className="group">
                {/* Photo placeholder */}
                <div className="aspect-[3/4] bg-bg-card border border-black/8 overflow-hidden mb-4 relative">
                  <div className="w-full h-full flex items-center justify-center">
                    <p className="text-text-muted/20 text-[10px] tracking-wider">PHOTO</p>
                  </div>
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-700" />
                </div>

                {/* Name & role */}
                <p className="text-xs md:text-sm tracking-wider text-text">{member.name}</p>
                <p className="text-[10px] md:text-xs tracking-wider text-text-muted mt-1">
                  {member.role}
                </p>
              </div>
            </FadeInView>
          ))}
        </div>

        {/* Comment area */}
        <FadeInView delay={0.2}>
          <div className="mt-24 md:mt-32 p-8 md:p-12 bg-bg-card border border-black/8">
            <p className="text-[11px] tracking-[0.3em] text-text-muted mb-6">COMMENT</p>
            <p className="font-serif text-base md:text-lg leading-loose tracking-wide text-text/70">
              キャストコメントはこちらに掲載されます。
            </p>
          </div>
        </FadeInView>
      </section>
    </PageLayout>
  )
}
