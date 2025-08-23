import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

function InterviewComplete() {
  const router = useRouter();
  useEffect(() =>{
    const timer = setTimeout(() =>{
      router.push("/scheduled-interview");
    },3000);
    return () => clearTimeout(timer);
  }, [router]);


  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-100 p-6">
      {/* Green Checkmark */}
      <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-100 mb-2">
        <Image src={'/check.png'} alt='logo' width={100} height={50} />
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800 rounded-2xl mb-0">
        Interview Complete!
      </h1>

      {/* Subtitle */}
      <p className="font-bold text-center rounded-2xl mb-5">
        Thank you for participating in the AI-driven interview with AIcruiter.
      </p>

      {/* Illustration */}
      <div className=" rounded-2xl shadow-md  mb-5">
        <img
          src="/thankyou.png"
          alt="Interview Illustration"
          width={450}
          height={150}
          className="w-160 h-80 "
        />
      </div>

      {/* What's Next Section */}
      <div className="bg-gray-100 rounded-2xl shadow-md p-4 max-w-md text-center">
        <div className="flex justify-center mb-1">
          <span className="text-blue-500 text-3xl">✈</span>
        </div>
        <h2 className="text-lg font-semibold text-gray-800">What’s Next?</h2>
        <p className="text-gray-600 mt-2">
          The recruiter will review your interview responses and will contact you
          soon regarding the next steps.
        </p>
        <p className="text-gray-500 mt-2 text-sm">
          ⏳ Response within 2–3 business days
        </p>
      </div>
    </div>
  );
}

export default InterviewComplete;