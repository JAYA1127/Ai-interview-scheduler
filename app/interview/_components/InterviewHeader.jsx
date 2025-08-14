import Image from 'next/image'
import React from 'react'

function InterviewHeader() {
  return (
    <div className='p-0 shadow-sm'>
        <Image src={'/logo.png'} 
        alt='logo'
        width={120}
        height={40}
        className='w-[120px]'
        />
        
    </div>
  )
}

export default InterviewHeader