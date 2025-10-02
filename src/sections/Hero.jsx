import React from 'react'
import Button from '../components/Button'
import { Link as LinkScroll, Element } from 'react-scroll'
// import Button from './components/Button'

export default function Hero() {
  return (
    <section className=' pt-60 pb-64  '>
      <Element to="hero" className='z-2'>
        <div className='relative'>
            <div className='ml-40 max-lg:ml-16 max-md:ml-10 max-sm:ml-4 max-md:w-full' >
                <p className='caption'>Video editing</p>
                <h1 className='h1 max-w-512 max-lg:max-w-388 max-lg:h2 text-p4 mb-6'>Amazingly Simple</h1>
                <p className='max-w-512 max-lg:max-w-388 body-1'>We designed Xora, an AI video Editor to be an easy to use, quick to learn and surprisingly powerful</p>
                {/* <button className='mt-6'>Get Started</button> */}
                <LinkScroll to="features" offset={-150} smooth spy className='mt-7'>
                  <Button icon="/images/zap.svg">Try it now</Button>
                </LinkScroll>
            </div>
            <div className='absolute w-[1230px] -top-[400px] left-96 hero-img_res pointer-events-none -z-50'>
                        {/* <div className="absolute -top-32 left-[calc(50%-340px)] w-[1230px] pointer-events-none hero-img_res"> */}
                <img src="/images/hero.png" alt="hero" className='size-[1230px] max-lg:h-auto'/>
            </div>
        </div>
      </Element>
    </section>
  )
}
