"use client"
import { Button } from '@/components/ui/button'
import { supabase } from '@/services/supabaseClient'
import Image from 'next/image'
import React from 'react'

function Login() {
  //used to sign in with google 
  const signInWithGoogle=async()=>{
    const {error}=await supabase.auth.signInWithOAuth({
      provider:'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });
    if(error){
      console.log('Error:',error.message)
    }
  }
  return (
    <div className=" bg-secondary flex flex-col items-center justify-center h-screen px-4 gap-6"> 
      <div className=' bg-blue-200 flex flex-col items-center border rounded-2xl p-8'>
        <Image src={'/logo.png'} 
        alt='logo' 
        width={150}
        height={90}
        />

        <div className='flex items-center flex-col '>
          <Image src={'/login.png'}
          alt='login'
          width={300}
          height={200}
          className='w-[400px] h-[250px] rounded-2xl'
          />
          <h2 className='text-2xl font-bold text-center mt-5'>Welcome to AiCruiter!!</h2>
          <p className='text-gray-500 text-center'>Sign In With Google Authentication</p>
          <Button className='mt-7 w-full' onClick={signInWithGoogle}>Login with Goggle</Button>
        </div>
      </div>
    </div>
  )
}

export default Login
