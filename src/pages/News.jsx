import PageLayout from '../components/PageLayout'
import SectionHeading from '../components/SectionHeading'
import FadeInView from '../components/FadeInView'

const newsItems = [
  {
    date: '2025.11.22',
    category: 'EVENT',
    title: '第26回東京フィルメックス コンペティション部門にて上映決定',
  },
  {
    date: '2025.11.01',
    category: 'INFO',
    title: '公式サイトをオープンしました',
  },
]

export default function News() {
  return (
    <PageLayout>
      <section className="max-w-3xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <SectionHeading title="NEWS" subtitle="お知らせ" />

        <div className="space-y-0">
          {newsItems.map((item, i) => (
            <FadeInView key={i} delay={i * 0.1}>
              <article className="group py-8 border-b border-black/8 cursor-pointer hover:bg-black/[0.02] transition-colors duration-300 -mx-4 px-4">
                <div className="flex items-center gap-4 mb-3">
                  <time className="text-[10px] tracking-wider text-text-muted">{item.date}</time>
                  <span className="text-[9px] tracking-[0.2em] text-accent border border-accent/30 px-2 py-0.5">
                    {item.category}
                  </span>
                </div>
                <h2 className="text-sm md:text-base tracking-wide text-text group-hover:text-accent transition-colors duration-300">
                  {item.title}
                </h2>
              </article>
            </FadeInView>
          ))}
        </div>
      </section>
    </PageLayout>
  )
}
