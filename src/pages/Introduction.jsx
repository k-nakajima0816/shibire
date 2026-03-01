import { motion } from 'framer-motion'
import PageLayout from '../components/PageLayout'
import SectionHeading from '../components/SectionHeading'
import FadeInView from '../components/FadeInView'

export default function Introduction() {
  return (
    <PageLayout>
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <SectionHeading title="INTRODUCTION" subtitle="イントロダクション" />

        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          {/* Image placeholder */}
          <FadeInView>
            <div className="aspect-[3/4] bg-bg-card border border-black/8 flex items-center justify-center">
              <p className="text-text-muted/30 text-xs tracking-wider">MAIN VISUAL</p>
            </div>
          </FadeInView>

          {/* Text content */}
          <div className="flex flex-col justify-center">
            <FadeInView delay={0.2}>
              <motion.p
                className="font-serif text-xl md:text-2xl leading-relaxed tracking-wide text-text"
                style={{ lineHeight: '2' }}
              >
                声を失くした少年が、
                <br />
                海辺の町で取り戻すもの——
              </motion.p>
            </FadeInView>

            <FadeInView delay={0.4}>
              <p className="mt-8 text-sm md:text-base leading-loose text-text-muted tracking-wide">
                日本海沿いの町で暮らす少年は、ある出来事をきっかけに言葉を発することをやめた。
                静かに日々を過ごすなか、不在だった父との再会が、凍りついた時間を揺り動かしていく。
              </p>
            </FadeInView>

            <FadeInView delay={0.6}>
              <p className="mt-6 text-sm md:text-base leading-loose text-text-muted tracking-wide">
                『佐々木、イン、マイマイン』で新藤兼人賞を受賞した内山拓也監督が、
                自身の故郷を舞台に描く、母と子の痛切な関係性の物語。
              </p>
            </FadeInView>

            <FadeInView delay={0.8}>
              <div className="mt-10 flex items-center gap-6 text-[11px] tracking-wider text-text-muted">
                <span>2025年</span>
                <span className="w-px h-3 bg-text-muted/30" />
                <span>118分</span>
                <span className="w-px h-3 bg-text-muted/30" />
                <span>日本</span>
              </div>
            </FadeInView>
          </div>
        </div>

        {/* Quote */}
        <FadeInView delay={0.2}>
          <blockquote className="mt-24 md:mt-32 border-l border-accent/30 pl-8 md:pl-12">
            <p className="font-serif text-lg md:text-xl leading-loose tracking-wide text-text/80">
              痺れるような痛みの先に、<br />
              ようやく感覚が戻ってくる。
            </p>
          </blockquote>
        </FadeInView>
      </section>
    </PageLayout>
  )
}
