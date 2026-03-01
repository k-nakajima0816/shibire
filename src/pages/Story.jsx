import PageLayout from '../components/PageLayout'
import SectionHeading from '../components/SectionHeading'
import FadeInView from '../components/FadeInView'

export default function Story() {
  return (
    <PageLayout>
      <section className="max-w-3xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <SectionHeading title="STORY" subtitle="あらすじ" />

        {/* Scene image placeholder */}
        <FadeInView>
          <div className="w-full aspect-video bg-bg-card border border-white/5 mb-16 flex items-center justify-center">
            <p className="text-text-muted/30 text-xs tracking-wider">SCENE IMAGE</p>
          </div>
        </FadeInView>

        <div className="space-y-8">
          <FadeInView delay={0.2}>
            <p className="text-sm md:text-base leading-[2.2] text-text-muted tracking-wide">
              日本海に面した小さな町。少年・ハルは母と二人、静かに暮らしている。
              幼い頃、父が家を出て行った日から、ハルは自分の声を閉じ込めた。
              言葉を発しない日々は、凪いだ海のように穏やかだった。
            </p>
          </FadeInView>

          <FadeInView delay={0.3}>
            <p className="text-sm md:text-base leading-[2.2] text-text-muted tracking-wide">
              ある日、音信不通だった父が町に戻ってくる。
              再会は、ハルの中で凍りついていた何かを少しずつ溶かし始める。
              それは同時に、母との関係にも静かな波紋を広げていく。
            </p>
          </FadeInView>

          <FadeInView delay={0.4}>
            <p className="text-sm md:text-base leading-[2.2] text-text-muted tracking-wide">
              痺れるような痛みとともに感覚を取り戻していくハル。
              長い沈黙の果てに、彼は自分の声で何を語るのか——。
            </p>
          </FadeInView>
        </div>

        {/* Scene images row */}
        <FadeInView delay={0.2}>
          <div className="mt-20 grid grid-cols-3 gap-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="aspect-video bg-bg-card border border-white/5 flex items-center justify-center"
              >
                <p className="text-text-muted/20 text-[10px] tracking-wider">SCENE {n}</p>
              </div>
            ))}
          </div>
        </FadeInView>
      </section>
    </PageLayout>
  )
}
