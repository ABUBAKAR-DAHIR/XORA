import React from 'react'
import { Element } from 'react-scroll'
import { details, features } from '../components/constants'
import Button from '../components/Button'

export default function Features() {
  return (
    <section>
        <Element name='features'>
            <div className="container">
                <div className='relative border-2 border-s3 md:rounded-7xl feature-after md:g7 flex md:flex-wrap flex-nowrap  mx-5 max-md:border-none  max-md:flex-col max-md:gap-3 overflow-hidden'>
                    {
                        features.map(({ id, icon, caption, title, text, button }) => (
                    <div
                        key={id}
                        className="relative z-2 md:px-10 px-5 md:pb-10 pb-5 flex-50 max-md:g7 max-md:border-2 max-md:border-s3 max-md:rounded-xl max-md:flex-320"
                    >
                        <div className="w-full flex justify-start items-start">
                            <div className="-ml-3 mb-12 flex items-center justify-center flex-col">
                                <div className="w-0.5 h-20 bg-s3" />
                                <img
                                src={icon}
                                className="size-28 object-contain "
                                alt={title}
                                />
                            </div>
                        </div>
                        <p className="caption mb-5 max-md:mb-6 ">{caption}</p>
                        <h2 className="max-w-400 mb-7 text-p4 max-md:mb-6 h6">{title}</h2>
                        <p className="mb-11 text-[18px] max-md:mb-8 ">{text}</p>
                        <Button icon={button.icon} containerClassName="z-100"> {button.title} </Button>
                    </div>
                    ))
                }

                <ul className='relative rounded-7xl flex-grow flex justify-around px-[5%] border-2 border-s3 z-10 max-md:hidden'>
                    {
                        details.map(({id, icon, title}) => (
                            <li key={id} className='w-full flex flex-col items-center justify-center pt-16 pb-14 '>
                                <div className='absolute left-0 right-0 top-[43%] h-[1px] w-full bg-s3/20 -z-1 opacity-20'/>
                                <div className='size-20 flex justify-center items-center rounded-full border-2 border-transparent hover:border-s4 transition-all duration-500 ease-in-out shadow-500'>
                                    <div className='absolute top-8 bottom-0 w-[1px] bg-s3/20 -z-1'/>
                                    <img src={icon} alt={title} className='size-17/20 object-cover' />
                                </div>
                                <p className='uppercase max-w-36 base-bold text-center'>{title}</p>
                            </li>
                        ))
                    }
                </ul>          
                </div>
            </div>
        </Element>
    </section>
  )
}




















{/* <div className="py-10 relative flex md:flex-wrap flex-nowrap border-2 border-s3 rounded-7xl md:overflow-hidden max-md:flex-col feature-after md:g7 max-md:border-none max-md:rounded-none max-md:gap-3 "> */}