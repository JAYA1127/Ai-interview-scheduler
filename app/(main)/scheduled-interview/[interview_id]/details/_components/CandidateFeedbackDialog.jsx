//After clicking on view report this page is opened..
//it contains the report of candidate with total rating ,rating scores, summary and recommendation msg 
import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

function CandidateFeedbackDialog({candidate}) {
    const feedback = candidate?.feedback?.feedback
    return (
    <Dialog>
        <DialogTrigger asChild>
            <Button variant="outline" className="text-primary">View Report </Button>
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
            <DialogTitle>Feedback</DialogTitle>
            <DialogDescription asChild>
                <div className='mt-3'>
                    <div className='flex justify-between items-center'>
                        <div className='flex items-center gap-5'>
                            <h2 className='bg-primary p-3 px-4.5 font-bold text-white rounded-full'>{candidate.userName[0]}</h2>
                            <div>
                                <h2 className='font-bold'>{candidate?.userName}</h2>
                                <h2 className='text-sm text-gray-500'>{candidate?.userEmail}</h2>
                            </div>  
                        </div>  
                        <div className='flex gap-3 items-center'>
                            <h2 className='text-green-600 text-xl font-bold'>{feedback?.rating?.totalrating}/10 </h2>
                        </div>
                    </div>
                    <div className='mt-5'>
                        <h2 className='font-bold'>Skills Assesment</h2>
                        <div className='mt-3 grid grid-cols-2 gap-7'>
                            <div>
                                <h2 className=' font-black flex justify-between'>Technical Skills <span>{feedback?.rating?.technicalSkills}/10</span></h2>
                                <Progress value={feedback?.rating?.technicalSkills*10} className='mt-1'/>
                            </div>

                            <div>
                                <h2 className=' font-black flex justify-between'>Communication<span>{feedback?.rating?.communication}/10</span></h2>
                                <Progress value={feedback?.rating?.communication*10} className='mt-1'/>
                            </div>

                            <div>
                                <h2 className=' font-black flex justify-between'>Problem Solving<span>{feedback?.rating?.problemSolving}/10</span></h2>
                                <Progress value={feedback?.rating?.problemSolving*10} className='mt-1'/>
                            </div>

                            <div>
                                <h2 className=' font-black flex justify-between'>Experience<span>{feedback?.rating?.experience}/10</span></h2>
                                <Progress value={feedback?.rating?.experience*10} className='mt-1'/>
                            </div>
                            <div>
                                <h2 className='font-black flex justify-between'>Behaviour<span>{feedback?.rating?.behaviour}/10</span></h2>
                                <Progress value={feedback?.rating?.behaviour*10} className='mt-1'/>
                            </div>

                        </div>
                    </div>

                    <div className='mt-5'>
                        <h2 className=' mt-3 font-bold'>Performance Summary</h2>
                        <div className='p-3 bg-secondary my-3 rounded-2xl'>
                            {feedback?.summary
                                ?.split('/n')
                                .filter(Boolean) // removes empty parts
                                .map((sentence, index) => (
                                <p key={index}>{sentence.trim()}.</p>
                            ))}
                        </div>
                    </div>

                    <div className={`p-7 mt-5 flex items-center justify-between rounded-md ${feedback?.Recommendation=='No'?'bg-red-200':'bg-green-200'}`}>
                        <div>
                        <h2 className={` font-bold ${feedback?.Recommendation =='No'? 'text-red-500' : 'text-green-500'}`}>Recommendation Msg:</h2>
                        <p className={`${feedback?.Recommendation =='No'? 'text-red-500' : 'text-green-500'}`}>{feedback?.RecommendationMsg}</p>
                        </div>    
                        <Button className={` mt-3 ${feedback?.Recommendation=='No'?'bg-red-700':'bg-green-700'}`}>Send Msg</Button>
                    </div>
                </div>
            </DialogDescription>
            </DialogHeader>
        </DialogContent>
    </Dialog>
  )
}

export default CandidateFeedbackDialog