import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full bg-gray-200 flex items-center justify-center p-6">
      {/* Outer Box */}
      <div className="bg-blue-100 border-2 border-black rounded-2xl shadow-2xl max-w-4xl w-full p-8">
        
        {/* Logo + Title Row */}
        <div className="flex items-center gap-4 mb-8">
          <Image
            src="/logo.png" // 👈 keep logo in public/logo.png
            alt="AIcruiter Logo"
            width={90}   // bigger logo
            height={90}
            className="rounded-md"
          />
          <h1 className=" mt-1 text-3xl font-semibold text-black">
            AI Interview Scheduler
          </h1>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-black mb-6 text-left">
          About
        </h2>

        {/* About Text Box */}
        <div className="bg-gray-50 rounded-xl shadow-inner p-6 text-gray-800 leading-relaxed text-sm">
          <h3 className="text-lg font-bold mb-4 text-left">
            ✨ About AIcruiter – Redefining the Interview Experience ✨
          </h3>
          <p className=" font-semibold mb-3">
            In today’s fast-paced world, interviews shouldn’t be complicated —
            they should be smart, simple, and seamless. That’s exactly what
            <span className="font-bold text-black"> AIcruiter </span>
            delivers.
          </p>

          <p className=" font-semibold mb-3">
            AIcruiter is an AI-powered Interview Scheduler & Manager that
            transforms the way interviews are created, conducted, and
            experienced. From scheduling to feedback, everything happens in one
            intelligent platform.
          </p>

          <h4 className="text-base font-bold mb-3">🚀 What Makes AIcruiter Unique:</h4>
          <ul className="font-semibold list-disc pl-6 space-y-1 text-sm">
            <li>📝 <b>Create Interviews Instantly</b> – Users can set up a new interview by simply entering their details.</li>
            <li>❓ <b>Auto-Generated Question Lists</b> – Get a curated list of interview questions along with a unique link.</li>
            <li>🎥 <b>Live Call Interviews</b> – Start interviews directly through the provided link, without extra tools.</li>
            <li>📊 <b>Reports & Feedback</b> – Once the interview ends, users instantly receive structured reports and feedback.</li>
            <li>📂 <b>Access Past Interviews</b> – Review all your previous interviews anytime, complete with reports.</li>
            <li>🔗 <b>Shareable Links</b> – Copy and share interview links effortlessly for candidates or panelists.</li>
            <li>⏳ <b>Time-Saving AI Flow</b> – No more juggling between emails, calendars, or video platforms.</li>
          </ul>

          <p className=" font-semibold mt-4">
            With AIcruiter, interviews are no longer a task — they’re an
            orchestrated experience. Whether you’re a candidate preparing for
            growth or a recruiter managing multiple interviews, AIcruiter
            ensures every step is intelligent, efficient, and effortless.
          </p>

          <p className="text-center mt-4 font-extrabold text-black">
            ✨ “AIcruiter – Where interviews schedule, manage, and report themselves.” ✨
          </p>
        </div>
      </div>
    </div>
  );
}
