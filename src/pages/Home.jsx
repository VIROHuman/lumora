import Hero from '../components/Hero.jsx'
import StatsBand from '../components/StatsBand.jsx'
import Products from '../components/Products.jsx'
import WhyUs from '../components/WhyUs.jsx'
import CustomDev from '../components/CustomDev.jsx'
import Process from '../components/Process.jsx'
import News from '../components/News.jsx'
import CTA from '../components/CTA.jsx'
import useReveal from '../hooks/useReveal.js'

export default function Home() {
  useReveal()
  return (
    <main>
      <Hero />
      <StatsBand />
      <Products />
      <WhyUs />
      <CustomDev />
      <Process />
      <News />
      <CTA />
    </main>
  )
}
