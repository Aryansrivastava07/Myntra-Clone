import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown, faArrowUp } from '@fortawesome/free-solid-svg-icons'
type Banner = {
    mes: string;
    code: string;
};


const Banner = ({ mes, code }: Banner) => {
    const [bannerShown, setBannerShown] = useState(false)
    return (
        <div className='w-full bg-white grid grid-cols-[2fr_1fr] items-center py-10 px-20'>
            <div className='pl-50 font-bold text-7xl text-[#ff6e20]'>{mes}</div>
            <div className='w-full grid place-items-center font-bold text-2xl'>
                <h2 className=''>USE CODE</h2>
                <div className='px-4 py-1 bg-[#4b2f32] text-white rounded-lg text-3xl'>
                    {code}
                </div>
            </div>
            <div className='fixed left-full bg-[#535766] text-white px-5 py-2 font-bold -translate-x-1/1 top-2/3 z-10 h-40' >
                <div className='absolute flex items-center gap-x-5 -translate-x-1/1 rotate-270 origin-top-right w-40 top-0 left-0 px-3' >
                    <p className='whitespace-nowrap'>
                        UPTO 300OFF
                    </p>
                    <input type="checkbox" name='isBannerShown' className='hidden' id='isBannerShown' onChange={(e) => setBannerShown(() => e.target.checked)} />
                    <label htmlFor="isBannerShown">
                        {!bannerShown ?
                            <FontAwesomeIcon icon={faArrowUp} className='text-sm text-[#aeafba] ' /> : <FontAwesomeIcon icon={faArrowDown} className='text-sm text-[#aeafba]' />}
                    </label>
                </div>
                {
                    bannerShown && (
                        <div className='mx-8 bg-[#fde6f2] text-black h-full w-full'>
                            <div>{mes}</div>
                            <div>Use Coupon {code}</div>
                        </div>
                    )
                }
            </div>
        </div>
    )
}

export default Banner