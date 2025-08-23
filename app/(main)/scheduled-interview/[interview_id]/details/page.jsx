"use client"
import { useUser } from '@/app/provider';
import { supabase } from '@/services/supabaseClient';
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import InterviewDetailsContainer from './_components/InterviewDetailsContainer';
import CandidateList from './_components/CandidateList';

function InterviewDetails() {
    const {interview_id} = useParams();
    const {user} = useUser();
    const [interviewDetails, setInterviewDetails]=useState();

    useEffect(()=>{
        user&&GetInterviewDetails();
    },[user])

    const GetInterviewDetails = async()=>{
        const result = await supabase.from('interviews')
            .select(`jobPosition,jobDescription,type,questionList,duration,interview_id,created_at,
                interview-feedback(userName,userEmail,feedback,created_at)`)
            .eq('userEmail',user?.email)
            .eq('interview_id',interview_id)

        setInterviewDetails(result?.data[0])
        console.log(result);
    }
  return (
    <div className='mt-1'>
        <h2 className='font-bold text-2xl'>Interview Details</h2>
        <InterviewDetailsContainer interviewDetails={interviewDetails}/>
        <CandidateList candidateList= {interviewDetails?.['interview-feedback']}/>
        
    </div>
  )
}

export default InterviewDetails
