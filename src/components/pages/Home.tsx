import Header from '../Header'
import Footer from '../Footer'
import OfferingsSection from '../home/OfferingsSection'
import WelcomeSection from '../home/WelcomeSection'
import About from '../home/About'

import ConsultationSection from '../home/ConsultationSection'

const Home = () => {
  return (
    <>
      <Header />
      <OfferingsSection />
      <WelcomeSection />
      <About />

      <ConsultationSection />
      <Footer />
    </>
  )
}

export default Home
