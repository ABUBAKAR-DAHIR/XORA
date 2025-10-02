import React from 'react'
import Header2 from './sections/Header2'
import Hero from './sections/Hero'
import Features from './sections/Features'
import Pricing from './sections/Pricing'
import Pricing2 from './sections/Pricing2'
import Faq from './sections/Faq'
import Faq2 from './sections/Faq2'

export default function App() {
  return (
    <main className='overflow-hidden'>
      <Header2/>
      <Hero />
      <Features />
      <Pricing2 />
      <Faq2 />
    </main>
  )
}
