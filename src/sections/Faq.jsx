import React from 'react'
import { Element } from 'react-scroll'
import { faq } from '../components/constants'
import FaqItem from '../components/FaqItem'

export default function Faq() {
    let halfLength = Math.floor(faq.length/2)
  return (
    <section>
        <Element name='faq'>
            <div className="container relative z-2 py-28">
                <div>
                    <h3 className='h3 max-md:h5 max-w-640 max-md:max-w-md mb-7 text-p4'>Curiosity didn't kill the cat, it got answers</h3>
                    <p className='body-1 max-lg:max-w-sm'>You've got questions, we've got answers</p>
                </div>

                <div className='faq-line_after w-0.5 h-full absolute left-[calc(50%-1px)] top-0 -z-1 bg-s2 '/>
                
                {/* wrapper for questions and answers */}
                <div className='faq-glow_before relative z-2 border-2 border-s2 bg-s1 mt-4'>
                    <div className='container flex lg:gap-10 max-lg:block'>
                        <div className='rounded-half absolute -top-10 left-[calc(50%-40px)] z-4 flex size-20 items-center justify-center border-2 border-s2 bg-s1'>
                            <img src="/images/faq-logo.svg" alt="logo" className='size-1/2'/>
                        </div>

                        <div className='relative flex-1 pt-24'>
                            {
                                faq.slice(0, halfLength).map((item, index)=> (
                                    <FaqItem key={item.id} item={item} index={index}/>
                                ))
                            }
                        </div>

                        <div className='relative flex-1 pt-24'>
                            {
                                faq.slice(halfLength).map((item, index)=> (
                                    <FaqItem key={item.id} item={item} index={index}/>
                                ))
                            }
                        </div>

                    </div>

                    <div className='faq-line_after absolute top-0 -z-1 h-full w-0.5 left-[calc(50%-1px)] border-2 border-s2 bg-s2 max-lg:hidden'></div>
                </div>
            </div>
        </Element>
    </section>
  )
}
