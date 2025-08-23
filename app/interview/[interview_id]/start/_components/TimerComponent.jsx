"use client";
//import { InterviewDataContext } from "@/context/InterviewDataContext";
import { useState, useEffect, useContext } from "react";
import Interview from "../../page";

export default function Timer({ duration }) {

  const [timeLeft, setTimeLeft] = useState(Interview?.duration); // duration is passed from parent

  useEffect(() => {
    if (!duration) return; // prevent running if duration not set

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [duration]);

  // convert seconds → HH:MM:SS
  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return <span>{formatTime(timeLeft)}</span>;
}
