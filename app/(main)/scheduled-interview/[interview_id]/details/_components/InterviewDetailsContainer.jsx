import { Calendar, Clock, MessageCircleQuestionIcon, Type, TypeIcon } from 'lucide-react'
import moment from 'moment'
import React from 'react'

function InterviewDetailsContainer({interviewDetails}) {
  return (
    <div className='p-5 text-xl bg-white rounded-lg mt-3'>
        <h2 className=' font-bold text-blue-700'>{interviewDetails?.jobPosition}</h2>
        <div className='mt-4 flex items-center justify-between lg:pr-52'>
            <div>
                <h2 className='text-xs font-bold'>Duration</h2>
                <h2 className='flex text-sm font-bold items-center gap-1'><Clock className='h-4 w-4'/>{interviewDetails?.duration}</h2>
            </div>
            <div>
                <h2 className='text-xs font-bold'>Created On</h2>
                <h2 className='flex text-sm font-bold items-center gap-1'><Calendar className='h-4 w-4'/>{moment(interviewDetails?.created_at).format('MMM DD, yyyy')}</h2>
            </div>
            <div>
                <h2 className='text-xs font-bold'>Type</h2>
                <h2 className='flex text-sm font-bold items-center gap-1'><TypeIcon className='h-4 w-4'/>{((t) => Array.isArray(t) ? (t.length === 1 ? t[0] : `[${t.join(", ")}]`) : t)(JSON.parse(interviewDetails?.type || "[]"))}
                </h2>
            </div>
        </div>
        <div className='mt-3'>
            <h2 className=' text-blue-700 text-xl font-bold'>Job Description</h2>
            <p className='text-sm leading-6 font-medium'>{interviewDetails?.jobDescription}</p>
        </div>
        <div className='mt-3'>
            <h2 className=' text-blue-700 text-xl font-bold'>Interview Questions</h2>
            <div className=' gap-3 mt-2'>
                {interviewDetails?.questionList.map((item,index) =>(
                    <h2 className='text-sm font-medium'>{index}. {item?.question}</h2>
                ))}
            </div>
        </div>
    </div>
  )
}

export default InterviewDetailsContainer