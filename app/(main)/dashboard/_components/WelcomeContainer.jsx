"use client"
import { useUser } from '@/app/provider'
import Image from 'next/image';
import React from 'react'
//import defaultAvatar from '/path/to/default-avatar.png'; 

 function WelcomeContainer() {
  const userContext = useUser();
  const user = userContext?.user;
  //const avatarSrc = user?.picture || defaultAvatar;

  if (!user) return <p>Loading user...</p>;

  return (
    <div className='bg-white p-4 rounded-2xl flex  justify-between items-center'>
      <div>
        <h2 className=' text-lg font-bold'>Welcome Back, {user?.name}</h2>
        <h2 className='text-gray-500'>AI-Driver Interview, Hassel-Free Hiring</h2>
      </div>
      {user && <Image src={'/defaultavatar.png'} alt='userAvatar' width={50} height={100}
      className='rounded-4xl'
      />}
    </div>
  )
}

export default WelcomeContainer
