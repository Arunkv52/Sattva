import About from '@/components/pages/About'
import Home from '@/components/pages/Home'
import { BrowserRouter, Routes, Route } from 'react-router'
import Contact from '@/components/pages/Contact'
import FAQ from '@/components/pages/Faqs'
import Events from '@/components/pages/Events'
import Classes from '@/components/pages/Classes'
import PrivacyPolicy from '@/components/pages/PrivacyPolicy'
import TermsAndConditions from '@/components/pages/TermsandConditions'
import RefundCancellationPolicy from '@/components/pages/RefundCancellationPolicy'
import ServiceDeliveryPolicy from '@/components/pages/ServiceDeliveryPolicy'
import Disclaimer from '@/components/pages/Disclaimer'

const Router = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/faqs' element={<FAQ />} />
          <Route path='/events' element={<Events />} />
          <Route path='/classes' element={<Classes />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/privacy-policy' element={<PrivacyPolicy />} />
          <Route
            path='/terms-and-conditions'
            element={<TermsAndConditions />}
          />
          <Route
            path='/refund-cancellation-policy'
            element={<RefundCancellationPolicy />}
          />
          <Route
            path='/service-delivery-policy'
            element={<ServiceDeliveryPolicy />}
          />
          <Route path='/disclaimer' element={<Disclaimer />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default Router
