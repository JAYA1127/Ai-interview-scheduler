"use client";

import { InterviewDataContext } from "@/context/InterviewDataContext";
import { Loader2Icon, Mic, Phone,} from "lucide-react";
import Image from "next/image";
// STEP 1: Make sure you import useRef
import React, { useContext, useEffect, useRef, useState } from "react";
import Vapi from "@vapi-ai/web";
import AlertConfirmation from "./_components/AlertConfirmation";
//import { useRouter } from "next/navigation"; // Import for navigation
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import Timer from "./_components/TimerComponent";
import axios from "axios";
import { supabase } from "@/services/supabaseClient";
import Interview from "../page";

function StartInterview() {
  const { interviewInfo } = useContext(InterviewDataContext);
  const router = useRouter(); // Initialize router
  const [activeUser, setActiveUser]=useState(false);
  const [conversation, setConversation] = useState();
  const { interview_id } = useParams();
  const [loading, setLoading] = useState();

  // STEP 2: Use useRef to store the Vapi instance and track initialization
  // This prevents creating a new Vapi instance on every re-render.
  const vapiRef = useRef(null);
  const callInitialized = useRef(false);

  // STEP 3: Replace your old useEffect with this new, complete version
  useEffect(() => {
    // Ensure interviewInfo is loaded before doing anything
    if (!interviewInfo) {
      return;
    }

    // This guard clause prevents the effect from running twice in development mode.
    // This is the primary fix for the "ejection" error.
    if (callInitialized.current) {
      return;
    }
    callInitialized.current = true;

    console.log("Initializing Vapi call for the first time...");

    // Create the Vapi instance and store it in the ref
    const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY);

    vapiRef.current = vapi;

    //--- SETUP EVENT LISTENERS ---
      // This allows you to react to events during the call's lifecycle
        vapi.on("call-start", () => {
        console.log("Call has started.");
        toast('Call connected...')
      });
      vapi.on("speech-start", () => {
        console.log("Assistant speech has started.");
        setActiveUser(false);
      });
      vapi.on("speech-end", () => {
        console.log("Assistant speech  has ended.");
        setActiveUser(true);
      });
      
      vapi.on("call-end", () => {
        console.log("Call has ended.");
        toast('Interview Ended')
        // Navigate to the dashboard after the call has officially ended.
        //router.push("/dashboard");
        GenerateFeedback();
      });

    const GenerateFeedback = async() =>{
      const result = await axios.post('/api/ai-feedback',{
        conversation:conversation
      });
      console.log(result?.data);
      const Content = result.data.content;
      const FINAL_CONTENT  = Content.replace('```json','').replace('```','')
      console.log(FINAL_CONTENT);
      //save to our database
      const { data, error } = await supabase
        .from('interview-feedback')
        .insert([
          {  
            userName: interviewInfo?.userName,
            userEmail: interviewInfo?.userEmail,
            interview_id: interview_id,
            feedback:JSON.parse(FINAL_CONTENT),
            recommended:false
          },
        ])
        .select();
      console.log(data);
      router.replace('/interview/'+interview_id+'/completed');
    }
    


    // **CRITICAL ERROR HANDLER**
    // This catches errors like "ejection" without crashing the application.
    vapi.on("error", (error) => {
      console.error("Vapi Event: An error occurred:", error);
      // Optionally, stop the call and navigate away on error
      vapi.stop();
    });

    // --- START THE CALL ---
    // Extract questions and create the assistant configuration.
    const questionList = interviewInfo?.interviewData?.questionList
      .map((item) => item.question)
      .join("\n");

    const assistantOptions = {
      name: "AI Recuiter",
      firstMessage: `Hi ${interviewInfo?.userName}, How are You? Ready for your interview on ${interviewInfo?.interviewData?.jobPosition}?`,
      transcriber: {
        provider: "deepgram",
        model: "nova-2", // Corrected model name
        language: "en-US",
      },
      voice: {
        provider: "playht",
        voiceId: "jennifer",
      },
      model: {
        provider: "openai",
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: `
              Your job is to ask candidates provided interview questions, assess their responses.

              Begin the conversation with a friendly introduction, setting a relaxed yet professional tone. Example:
              "Hey there! Welcome to your ${interviewInfo?.interviewData?.jobPosition} interview. Let's get started with a few questions!"

              Ask one question at a time and wait for the candidate's response before proceeding. Keep the questions clear and concise. Below Are the questions:

              Questions:
              ${questionList}

              If the candidate struggles, offer hints or rephrase the question without giving away the answer. Example:
              "Need a hint? Think about how we might handle state in this situation!"

              Provide brief, encouraging feedback after each answer. Example:
              "Nice! That's a solid answer."
              "Hmm, not quite! Want to try again?"

              Keep the conversation natural and engaging—use casual phrases like "Alright, next up..." or "Let's tackle a tricky one!"

              After all questions are asked, wrap up the interview smoothly by summarizing their performance. Example:
              "That was great! You handled some tough questions well. Keep sharpening your skills!"

              End on a positive note:
              "Thanks for chatting! We'll be in touch. Have a great day!"

              Key Guidelines:
              - Be friendly, engaging, and witty
              - Keep responses short and natural, like a real conversation
              - Adapt based on the candidate's confidence level
            `.trim(),
          },
        ],
      },
    };

    vapi.start(assistantOptions);

    // --- CLEANUP FUNCTION ---
    // This is crucial. It runs when the component unmounts.
    return () => {
      console.log("Cleanup: Stopping Vapi call and removing listeners.");
      if (vapiRef.current) {
        vapiRef.current.stop();
        vapiRef.current.removeAllListeners();
      }
    };
  }, [interviewInfo, router]); // Dependency array

  // This function now uses the Vapi instance stored in the ref.
  const stopInterview = () => {
    console.log("Stop button clicked. Ending interview.");
    if (vapiRef.current) {
      vapiRef.current.stop();
    }
  };

  return (
    <div className="p-12 lg:px-48 xl:px-56">
      <h2 className="font-bold text-xl flex justify-between">
        AI Interview Session
        <span className="flex gap-2 items-center">
          <Timer duration={Interview?.duration} />
        </span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-3">
        <div className="bg-white h-[400px] rounded-lg border flex flex-col gap-3  items-center justify-center">
          <div className='relative'>
            {!activeUser && <span className="absolute inset-0 rounded-full bg-blue-500 opacity-75 animate-ping"/>}
            <Image
              src={"/ai.png"}
              alt="ai"
              width={100}
              height={100}
              className="w-[60px] h-[60px] rounded-full object-center"
            />
          </div>
          <h2 className="font-bold">AI Recuiter</h2>
        </div>

        <div className="bg-white h-[400px] rounded-lg border flex flex-col gap-3 items-center justify-center">
          {/* Added a check to prevent error if userName is not yet loaded */}
          <div className='relative'>
            {activeUser && <span className="absolute inset-0 rounded-full bg-blue-500 opacity-75 animate-ping"/>}
            <h2 className="text-2xl bg-primary text-white p-3 rounded-full px-5">
            {interviewInfo?.userName?.[0]}
            </h2>
          </div>
          <h2>{interviewInfo?.userName}</h2>
        </div>
      </div>

      <div className="flex items-center gap-5  justify-center mt-2">
        <Mic className="h-10 w-10 p-3 bg-gray-500  text-white rounded-full cursor-pointer" />
        {/*<AlertConfirmation stopInterview={() => {stopInterview}}> */}
        {!loading ? <Phone className="h-10 w-10 p-3 bg-red-500 text-white rounded-full cursor-pointer" 
          onClick={ () =>stopInterview()}
        /> : <Loader2Icon className='animate-spin' />}
        {/*</AlertConfirmation>*/}
      </div>
      <h2 className="text-sm text-gray-400 text-center mt-2">
        Interview in Progress...
      </h2>
    </div>
  );
}

export default StartInterview;
