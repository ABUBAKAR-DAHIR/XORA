import clsx from 'clsx'
import React, { useState } from 'react'
import { Element } from 'react-scroll'
import { plans } from '../components/constants'
import CountUp from 'react-countup'
import Button from '../components/Button';

export default function Pricing() {
    let [monthly, setMonthly] = useState(false)
  return (
    <section>
        <Element name='pricing'>
            <div className="container">
                <div className='relative pricing-head_before border-l border-r  border-s2 bg-s1/50  mx-auto pb-40 pt-28 max-w-960 '>
                    <h3 className='relative h3 max-lg:h4 max-md:h5 z-3 text-p4 text-center max-w-lg mx-auto max-md:max-w-md max-sm:max-w-sm max-md:mb-11'>Flexible Pricing for teams of 500</h3>
                    <div className='relative z-4 flex border-[3px] border-s4/25 rounded-3xl bg-s1/50 w-[375px] mx-auto py-2 backdrop-blur-[6px] mt-10 '>
                        <button className={clsx('pricing-head_btn', monthly && 'text-p4')} onClick={() => setMonthly(true)}>monthly</button>
                        <button className={clsx('pricing-head_btn', !monthly && 'text-p4')} onClick={() => setMonthly(false)}>annually</button>
                        <div className={clsx('g4 rounded-2xl before:h-100 pricing-head_btn_before overflow-hidden absolute top-2 left-2 h-[calc(100%-16px)] w-[calc(50%-8px)] transition-transform duration-500', !monthly && 'translate-x-full' )}/>
                    </div>
                    {/* <div className="absolute -bottom-16 left-[calc(50%-480px)] w-960"> */}
                    {/* pricing-bg and this upper div are the same  */}
                    <div className="pricing-bg -z-1">
                        <img src="/images/bg-outlines.svg" height={380} width={960} alt="outlines" className='relative'/>
                        <img src="/images/bg-outlines-fill.png" height={380} width={960} alt="outlines-fill" className='absolute inset-0 opacity-5 mix-blend-soft-light'/>
                    </div>
                </div>

                <div className="py-10  relative z-2 -mt-12 flex items-start max-xl:gap-5 max-xl:overflow-auto max-xl:pt-6">
                {/* <div className='flex items-start'> */}
                    {
                        plans.map((plan, index)=>(
                            <div key={plan.id} className='relative pricing-plan_first pricing-plan_last pricing-plan_odd pricing-plan_even border-2 p-7 max-xl:min-w-80 max-lg:rounded-3xl xl:w-[calc(33.33%+2px)]'>
                                {
                                    index === 1 && (<div className="g4 absolute h-330 left-0 right-0 top-0 z-1 rounded-tl-3xl rounded-tr-3xl" />)
                                }
                                <div className={clsx("absolute left-0 right-0  z-2 flex items-center justify-center", index === 1 ? "-top-6" : "-top-6 xl:-top-11")}>
                                    <img
                                        src={plan.logo}
                                        alt={plan.title}
                                        className={clsx(
                                        "object-contain drop-shadow-2xl",
                                        index === 1 ? "size-[120px]" : "size-[88px]",
                                        )}
                                    />
                                </div>

                                <div className={clsx('flex flex-col items-center', index===1? 'pt-24':'pt-12')}>
                                    <div className={clsx('relative small-2 rounded-20 uppercase border-2 z-4 px-4 mx-auto py-1.5 ', index===1? 'border-p3 text-p3': 'border-p1 text-p1')}>{plan.title}</div>
                                    <div className='relative z-2 mt-4 flex items-center justify-center'>
                                        <div className={clsx('h-num', index==1? 'text-p3':'text-p4')}>
                                            $<CountUp
                                                start={plan.priceMonthly}
                                                end={monthly? plan.priceMonthly : plan.priceYearly}
                                                duration={0.4}
                                                useEasing={false}
                                                preserveValue={true}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className={clsx('relative z-2 mb-10 text-p4 body-1 text-center pb-9')}>{plan.caption}</div>

                                <ul className='relative mx-auto space-y-4 xl:px-4 '>
                                    {
                                        plan.features.map((feature)=>(
                                            <li key={feature.id} className='flex items-center gap-5'>
                                                <img src="/images/check.png" alt="check" className='size-10 object-contain' />
                                                <p className='flex-1'>{feature}</p>
                                            </li>
                                        ))
                                    }
                                </ul>

                                <div className='flex w-full justify-center'>
                                    <Button icon={plan.icon}>Get Started</Button>
                                </div>

                                {
                                    index===1 && (
                                        <p className='small-compact text-p3 before:content-["-"] before:pr-2.5 after:content-["-"] after:pl-2.5 text-center mt-8'>Limited Time Offer</p>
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

















{/* <div className="max-w-960 relative  mx-auto border-l border-r border-s2 bg-red-900 pb-40 pt-28 max-xl:max-w-4xl max-lg:border-none max-md:mb-11 max-md:pt-16">fe</div> */}
{/* <div className='relative max-w-960 pricing-head_before border-r border-l border-2 mt-10 border-s2 bg-s1/50 mx-auto pt-40 pb-28'>vd</div> */}