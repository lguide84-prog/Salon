import React from 'react'
import HeroSection from './components/HeroSection'
import BeautyParlourPage from './components/SimpleBeautyParlourHero'
import Mens from './components/Mens'
import BranchLocatorPage from './components/BranchLocatorPage'
import WhyChooseUsPage from './components/WhyChooseUsPage'
import ModernFooter from './components/Footer'
import BeautyParlourReviews from './components/BeautyParlourReviews'

function App() {
  return (
   <>
   <div>

    <HeroSection/>
    <BeautyParlourPage/>
    <Mens/>
    <BranchLocatorPage/>
    <WhyChooseUsPage/>
    <BeautyParlourReviews/>
    <ModernFooter/>
   </div>
   </>
  )
}

export default App