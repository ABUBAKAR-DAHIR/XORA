import React from 'react'
import Marker from './Marker'
import clsx from 'clsx'


export default function Button({
    icon,
    onClick,
    href,
    markerFill,
    children,
    containerClassName
}) {
    
    const Inner = () => (
        // <>
              <span className="relative flex items-center min-h-[60px] px-4 g4 rounded-2xl inner-before group group-hover:before:opacity-100 hover:bg-red-600  overflow-hidden">

          {/* <span className='flex min-h-[60px] g4 inner-before group-hover:before:opacity-100  rounded-2xl items-center linear-before overflow-hidden px-4 py-2.5 relative group-hover:bg-red-500 justify-between shadow-500 cursor-pointer'> */}
            {/* <span className='absolute left-1'>
              <Marker />
            </span> */}
             <span className="absolute -left-[1px]">
              <Marker markerFill={markerFill} />
            </span>
            {
              icon && (
                // <img src={icon} alt="" className='z-10' />
                <img src={icon} alt="icon" className="size-10 mr-5 object-contain z-10" />

              )
            }
            <span className='relative z-2 text-p1 font-poppins uppercase base-bold'>{children}</span>
            <span className='glow-before glow-after'></span>
          </span>
        // </>
    )

  return href? <a className={clsx('relative p-0.5 g5 rounded-2xl shadow-500 group',containerClassName)} href={href}>
    <Inner />
  </a>: (
    
    <button className= {clsx("cursor-pointer relative p-0.5 g5 rounded-2xl shadow-500 mt-10 group group-hover:bg-black ", containerClassName)} onClick={onClick}>
        <Inner />
    </button> 
  )
}


