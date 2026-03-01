import Navbar from './Navbar'
import Footer from './Footer'
import PageTransition from './PageTransition'

export default function PageLayout({ children }) {
  return (
    <PageTransition>
      <Navbar />
      <main className="min-h-dvh pt-20">
        {children}
      </main>
      <Footer />
    </PageTransition>
  )
}
