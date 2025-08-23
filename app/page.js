//welcome page of project 
"use client"
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="relative w-full h-screen">
      {/* Background Image (Image1) */}
      <Image
        src="/image1.jpg" // <-- keep Image1 in /public as background.png
        alt="Background"
        fill
        priority
        className="object-cover brightness-75" // dim background
      />

      {/* Center White Box */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-blue-200 rounded-2xl shadow-xl p-10 flex flex-col items-center w-[700px] h-[400px]">
          
          {/* Image2 inside the box */}
          <Image
            src="/image2.png" // <-- keep Image2 in /public as welcome.png
            alt="AI Interview Recruiter"
            width={600}
            height={800}
            className="rounded-lg mb-2"
          />
          {/* Title */}
          <h2 className="text-4xl font-bold text-black ">
          AI Interview Recruiter
          </h2>

          {/* Buttons */}
          <div className=" mt-4 flex gap-6">
            <Button
              onClick={() => router.push("/auth")}
              className="px-12 py-6 rounded-full bg-black text-white hover:bg-gray-800">Login</Button>
            <Button
              onClick={() => router.push("/about")}
              className="px-12 py-6 rounded-full bg-black text-white hover:bg-gray-800">About</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
