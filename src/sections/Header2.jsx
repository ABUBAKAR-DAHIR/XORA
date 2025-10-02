import clsx from 'clsx'
import React, { useCallback, useEffect, useState } from 'react'
import { Link as LinkScroll } from 'react-scroll'


export default function Header2() {
    let [isOpen, setOpen] = useState(false)
    let [windowSize, setWindowSize] = useState(0)
    
    useEffect(() => {
        function handleScroll() {
            setWindowSize(window.scrollY)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])
    
    // useEffect(()=>{
        //     console.log(windowSize);
        
        // }, [windowSize])
        
        
        
        const NavLink = useCallback(({title, offset}) => (
            <LinkScroll
                onClick={() => setOpen(false)}
                to={title} 
                spy={true} 
                smooth={true} 
                offset={offset? offset: -150} 
                activeClass='nav-active' 
                className='uppercase text-p4 font-bold max-lg:h5 transition-colors hover:text-p1 cursor-pointer duration-500 my-4'>
                {title}
            </LinkScroll>
        ),[])
        

        
        return (
            <header className={clsx('py-10 fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ', windowSize>100? 'bg-black-100 backdrop-blur-[8px] py-4 ' : "")}>
        <div className='container  flex  h-14 items-center'>
            <a href="" className='flex-1 lg:hidden z-2'>
                <img src="/images/xora.svg" width={155} height={60} alt="logo" />
            </a>

            <div className={clsx("max-lg:fixed max-lg:top-0 max-lg:left-0 w-full", isOpen? "max-lg:opacity-100": "max-lg:opacity-0 max-lg:hidden ")}>
                <div className='max-lg:relative w-full max-lg:bg-s2 sidebar-before flex max-lg:min-h-screen max-md:px-16 max-lg:px-12'>
                    <nav className='w-full flex justify-between items-center '>
                        <ul className='flex max-lg:block w-full max-lg:z-2'>
                            <li className='nav-li'>
                                <NavLink title="features" />
                                <div className='dot'/>
                                <NavLink title="pricing" offset={-30}/>
                            </li>
                            <LinkScroll className='nav-logo max-lg:hidden cursor-pointer' offset={-200} smooth >
                                <img src="/images/xora.svg" width={155} height={60} alt="" />
                            </LinkScroll>
                            <li className='nav-li'>
                                <NavLink title="faq"/>
                                <div className='dot'/>
                                <NavLink title="download"/>
                            </li>
                        </ul>
                    </nav>
                    <div className='lg:hidden absolute top-[230px] left-0 w-[960px] h-[380px] translate-x-[-290px] rotate-90'>
                        <img src="/images/bg-outlines.svg" alt="" className='max-lg:relative'/>
                        <img src="/images/bg-outlines-fill.png" alt="" className='max-lg:absolute top-0 left-0 opacity-5'/>
                    </div>
                </div>
            </div>

            <button className='lg:hidden border-2 border-s4/25 rounded-full size-10 flex items-center justify-center z-2' onClick={()=>setOpen(prev => !prev)}>
                <img src={`/images/${isOpen? 'close': 'magic'}.svg`} alt="" className='size-5 object-contain'/>
            </button>
        </div>
    </header>
  )
}
