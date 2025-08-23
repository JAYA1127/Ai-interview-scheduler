import { Button } from '@/components/ui/button'
import { ArrowRight, Copy, Send } from 'lucide-react'
import moment from 'moment'
import Link from 'next/link'
import React from 'react'
import { toast } from 'sonner'

function InterviewCard({interview , viewDetail=false}) {
    const url=process.env.NEXT_PUBLIC_HOST_URL+'/'+interview?.interview_id


    const copyLink=()=>{
        navigator.clipboard.writeText(url);
        toast('Link Copied')
    }
    const onSend=()=>{
        window.location.href="mailto:accounts@xyz.comsubject=AiCruiter Interview Link & body=Interview Link:"+url

    }

  return (
    <div className='p-4 bg-white rounded-lg border'>
        <div className='flex items-center justify-between'>
        <div className='h-[40px] w-[40px] bg-primary rounded-full'></div>
        <h2 className='text-sm'>{moment(interview?.created_at).format('DD-MM-YYYY')}</h2>
        </div>
        <h2 className='mt-3 font-bold text-md'>{interview?.jobPosition}</h2>
        <h2 className='mt-2 flex justify-between font-bold text-green-600'>{interview?.duration}
            <span className='font-bold text-green-600'>{interview['interview-feedback']?.length} Candidates</span>
        </h2>
        {!viewDetail? <div className='flex gap-3 w-full mt-5'>
            <Button variant='outline' className={'w-fit text-primary'}onClick={copyLink}><Copy/>Copy link</Button>
            <Button onClick={onSend}><Send/>Send</Button>
        </div>
        :
        <Link href={'/scheduled-interview/'+interview?.interview_id+'/details'}>
        <Button className="mt-3 w-full" variant ="outline">View Detail<ArrowRight/></Button>
        </Link>
        }
    </div>
  )
}

export default InterviewCard