import React, { useState } from 'react'
import { Element } from 'react-scroll'
import { features, plans } from '../components/constants'
import clsx from 'clsx'
import CountUp from 'react-countup'
import Button from '../components/Button';

export default function Pricing2() {
    let [monthly, setMonthly] = useState(true)
  return (
    <section>
        <Element name='pricing'>
            <div className='container'>
                <div className='relative mx-auto pb-40 pt-28  border-l border-r border-s2/25 max-w-960 max-lg:max-w-512 max-md:max-w-388 pricing-head_before'>
                    <h3 className='h3 max-lg:h4 max-md:h5 text-center mx-auto text-p4'>Flexible Pricing for teams of 500</h3>
                    <div className='relative  flex w-[375px] border-2 border-s4/25 bg-s1/50 rounded-2xl mx-auto mt-8 py-2'>
                        <button className={clsx('pricing-head_btn', monthly && 'text-p4')} onClick={() => setMonthly(true)}>monthly</button>
                        <button className={clsx('pricing-head_btn', !monthly && 'text-p4')} onClick={() => setMonthly(false)}>annually</button>
                        <div className={clsx('absolute top-2 left-2 h-[calc(100%-16px)] w-[calc(50%-8px)] rounded-2xl bg-s4 before:h-100 pricing-head_btn_before overflow-hidden transition-transform duration-500', !monthly && 'translate-x-full')}/>
                    </div>

                    <div className='pricing-bg '>
                        <img src="/images/bg-outlines.svg" alt="outlines" width={960} height={380} className='relative' />
                        <img src="/images/bg-outlines-fill.png" alt="outlines-fill" width={960} height={380} className='absolute inset-0 opacity-15 mix-blend-soft-light -z-1' />
                    </div>
                </div>

                <div className="py-10 relative -mt-12 flex items-start max-xl:gap-5 max-xl:overflow-auto max-xl:pt-6">

                    {
                        plans.map((plan, index) =>(
                            
                            <div key={plan.id} className='relative z-2 pricing-plan_first pricing-plan_last pricing-plan_even pricing-plan_odd border-2 border-red-200 p-7 max-xl:min-w-80 xl:w-[33%] max-lg:rounded-2xl '>

                                {
                                    index===1 && (
                                        <div className='g4 absolute top-0 left-0 h-[330px] w-full rounded-tl-3xl rounded-tr-3xl -z-10'/>
                                    )
                                }

                                <div className={clsx('absolute left-0 right-0  flex justify-center z-2', index===1? '-top-6':'-top-6 xl:-top-11')}>
                                    <img src={plan.logo} alt={plan.title} className={clsx('object-contain', index===1? 'size-[120px]' : 'size-[88px]')} />
                                </div>

                                <div className='flex items-center justify-center z-10'>
                                    <p className={clsx('rounded-3xl border-2  text-center py-1.5 px-4 small-2 uppercase', index===1? 'mt-24 text-p3 border-p3':'mt-12 text-p1 border-p1')}>{plan.title}</p>
                                </div>

                                <div className='text-center text-p4 pt-8 z-10'>
                                    <p className={clsx('h2', index===1 && 'text-p3')}>
                                        $<CountUp 
                                            start={plan.priceMonthly}
                                            end={monthly? plan.priceMonthly: plan.priceYearly}
                                            duration={0.4}
                                            useEasing={false}
                                            preserveValue={true}
                                        />
                                    </p>
                                    <p className='body-1 text-p4 text-center pt-3'>{plan.caption}</p>
                                </div>

                                <ul className='mx-auto pt-10'>
                                    {
                                        plan.features.map((feature)=>(
                                            <li key={plan.id} className='flex items-center mt-3 align-middle mx-auto'>
                                                <img src='/images/check.png' alt="check" className='size-10 object-contain' />
                                                <p className='body-3 ml-3'>{feature}</p>
                                            </li>
                                        ))
                                    }
                                </ul>

                                <div className='text-center'>
                                    <Button icon={plan.icon}>Get Started</Button>
                                </div>

                                {
                                    index===1 && (
                                        <p className={clsx('text-p3 small-compact  my-8 text-center before:content-["-"] before:pr-2.5 after:content-["-"] after:pl-2.5')}>Limited Time Offer</p>
                                    )
                                }
                                
                            </div>
                        ))
                    }
                </div>
            </div>
        </Element>
    </section>
  )
}
