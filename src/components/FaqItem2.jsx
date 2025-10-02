import clsx from 'clsx'
import React, { useState } from 'react'
import SlideDown from 'react-slidedown'

export default function FaqItem2({item, index}) {
    let [activeId, setActive] = useState(null)
    let active = activeId === item.id
  return (
    <div className="">
        <div className='px-4 py-1  z-4 cursor-pointer group ' onClick={() => setActive(activeId === item.id ? null : item.id)}>
            <div className={clsx('relative px-6 py-6 pb-8  rounded-2xl transition-all duration-500 block', active && 'g4')}>
                <div  className='flex min-h-20 items-center justify-between  body-1 text-p4 '>
                    <div className='max-w-sm group-hover:text-p1 transition-colors duration-500'>
                        <div className='small-compact text-p3 max-lg:hidden'>
                            {index < 10 ? '0' : ''}{index}
                        </div>

                        <div className={clsx(active && 'text-p1')}>
                            {
                                item.question
                            }
                        </div>
                    </div>

                    <div className={clsx('relative faq-icon  rounded-full border-2 border-s2 size-12 flex items-center justify-center group-hover:border-s3 transition-all duration-500 ease-in-out', active && 'after:rotate-0 after:bg-p1 g4')}>
                        <div className={clsx('g4 rounded-full size-[calc(100%-3px)]', active && 'size-[calc(100%-6px)]')}/>
                    </div>
                </div>

                <SlideDown>
                    {
                        active && (
                            <div className='body-3 pt-3'>
                                {
                                    item.answer
                                }
                            </div>
                        )
                    }
                </SlideDown>

                <div className='absolute inset-0 w-10 h-10 '>
                    {
                        active && (
                            <div className='absolute -top-0 left-8 h-0.5 w-[150px] bg-p1'/>
                        )
                    }
                </div>
            </div>
        </div>
    </div>
  )
}
