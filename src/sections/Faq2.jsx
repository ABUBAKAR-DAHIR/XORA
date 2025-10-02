import React from 'react'
import { Element } from 'react-scroll'
import { faq } from '../components/constants'
import FaqItem2 from '../components/FaqItem2'

export default function Faq2() {
    let halfLength = Math.floor(faq.length/2)
  return (
    <section>
        <Element name='faq'>
            <div className='pt-4 relative'>
                <div className="container relative py-28">
                    <h3 className='h3 max-w-640 max-md:h5 max-lg:max-w-md mb-7 text-p4'>Curiosity didn't kill the cat, It got answers</h3>
                    <p className='body-1'>You've got questions, we got answers</p>
                    <div className='absolute top-0 bottom-0 left-[calc(50%-1px)] h-full w-0.5 bg-s2 -z-1 faq-line_after'/>
                    <div className='absolute left-0 right-0 top-[calc(100%-60px)] h-0.5 w-full bg-s2 -z-1'/>
                    {/* <div className='faq-glow_before bottom-0'/> */}
                </div>

                <div className="relative faq-glow_before ">
                    <div className='relative  bg-s1 -top-16 left[calc(50%-1px)] border-t-2 border-b-2 border-t-s2 border-b-s2'>                        
                        <div className='absolute -top-10 left-[calc(50%-40.5px)] border-2 border-s2 size-20 bg-s1 rounded-full flex items-center justify-center z-10'>
                            <img src="/images/faq-logo.svg" alt="" className='size-1/2'/>
                        </div>

                        <div className='container flex items-start justify-center gap-10 max-lg:block pt-20 '>
                            <div className='flex-1'>
                                {
                                    faq.slice(0, halfLength).map((item, index) => (
                                        <FaqItem2 key={item.id} item={item} index={index}/>
                                    ))
                                }
                            </div>

                            <div className='flex-1'>
                                {
                                    faq.slice(halfLength).map((item, index) => (
                                        <FaqItem2 key={item.id} item={item} index={halfLength + index}/>
                                    ))
                                }
                            </div>
                            <div className='absolute top-0 bottom-0 left-[calc(50%-1px)] h-full w-0.5 bg-s2 '/>
                        </div>

                    </div>
                </div>
            </div>
        </Element>
    </section>
  )
}
