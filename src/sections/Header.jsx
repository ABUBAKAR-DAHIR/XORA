import React, { useState } from 'react'
import {Link as LinkScroll} from "react-scroll"
import clsx from 'clsx'

const NavLink = ({title}) => (
    <LinkScroll className='uppercase cursor-pointer max-lg:my-4 text-p4 font-bold  max-lg:h5 transition-transform duration-500 hover:text-p1 '>
        {title}
    </LinkScroll>
)

export default function Header() {
    let [isOpen, setOpen] = useState(false)
  return (
    <header className='fixed top-0 left-0 z-50 w-full py-10 '>
        <div className='container h-14 flex items-center justify-center '>
            <a className='lg:hidden flex-1 cursor-pointer  z-2'>
                <img src="/images/xora.svg" width={155} height={60} alt="logo" className='z-5' />
            </a> 

            <div className={clsx("relative w-full max-lg:fixed max-lg:top-0 max-lg:left-0", isOpen? "max-lg:opacity-100": "max-lg:opacity-0")}>
                <div className={clsx(isOpen ?'max-lg:bg-s2 max-lg:fixed max-lg:top-0 max-lg:left-0 w-full max-lg:min-h-screen max-lg:flex max-lg:items-center max-md:px-16 max-lg:px-14 max-lg:sidebar-before' : "")}>
                    <nav className=''>
                        <ul className='flex max-lg:flex-col'>
                            <li className='nav-li'>
                                <NavLink title="features"/>
                                <div className='dot'/>
                                <NavLink title="pricing"/>
                            </li>
        
                            <li className='nav-logo max-lg:hidden'>
                                <LinkScroll to='hero' smooth spy>
                                    <img src="/images/xora.svg" width={160} height={60} alt="logo" />
                                </LinkScroll>
                            </li>

                            <li className='nav-li'>
                                <NavLink title="faq"/>
                                <div className='dot'/>
                                <NavLink title="download"/>
                            </li>
                        </ul>
                    </nav> 
                </div>

                <div className='lg:hidden block absolute top-[430px] left-0 w-[960px] h-[380px] translate-x-[-290px] -translate-y-1/2 rotate-90 '>
                    <img src="/images/bg-outlines.svg" width={960} height={380} alt=""  className='relative'/>
                    <img src="/images/bg-outlines-fill.png" width={960} height={380} alt="" className='absolute inset-0 opacity-5 mix-blend-soft-light'/>
                </div>
            </div>

            <button className='lg:hidden size-10 border-2 border-s4/25 rounded-full flex items-center justify-center max-lg:z-2' onClick={() => setOpen(prev => !prev)}>
                <img src={`images/${isOpen? "close": "magic"}.svg`} alt="" className='size-1/2 object-contain'/>
            </button>
        </div>
    </header>
  )
}
