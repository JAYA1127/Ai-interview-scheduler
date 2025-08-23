import { BriefcaseBusinessIcon, Calendar, Code2Icon, Component, Info, LayoutDashboard, List, Puzzle, Settings, User2Icon, WalletCards } from "lucide-react";

export const SideBarOptions=[
    {
        name:'Dashboard',
        icon:LayoutDashboard,
        path:'/dashboard'
    },
    {
        name:'Scheduled Interview',
        icon:Calendar,
        path:'/scheduled-interview'
    },
    {
        name:'All Interview',
        icon:List,
        path:'/all-interview'
    },
    {
        name:'Billing',
        icon:WalletCards,
        path:'/billing'
    },
    {
        name:'About',
        icon:Info,
        path:'/about'
    },
]

export const InterviewType = [
    {
        title: 'Technical',
        icon:Code2Icon
    },
    {
        title: 'Behavioral',
        icon:User2Icon
    },
    {
        title: 'Experience',
        icon:BriefcaseBusinessIcon
    },
    {
        title: 'Problem Solving',
        icon:Puzzle
    },
    {
        title: 'Leadership',
        icon:Component
    },
]

export const QUESTIONS_PROMPT = `You are an expert technical interviewer.
Based on the following inputs, generate a well-structured list of high quality interview questions:
Job Title: {{jobTitle}}
Job Description: {{jobDescription}}
Interview Duration: {{duration}}
Interview Type: {{type}}
Your task:
Analyse the job description to identify key responsibilities, required skills, and expected experience.
Generate a list of interview questions depends on interview duration
Adjust the number and depth of questions to match the interview duration.
Ensure the questions match the tone and structure of a real-life {{type}} interview.
Format your response in JSON format with array list of questions.
format:interviewQuestions=[
{
question:",
type:'Technical/Behavioral/Experience/Problem Solving/Leadersgip'
},{
...
}]
The Goal is to create a structured, relevant, and time-optimised interview plan for a  {{job Title}} role.`

export const FEEDBACK_PROMPT= `{{conversation}}
Depend on this Interview conversation between assistant and user.
Give me feedback for user interview. Give me rating out of 10 for technical skills, communication skills, problem solving, experience.
Also give me summary of 4 brief lines about the interview and ine line to let me know whether is recommanded for hire or not with msg.
Give me response in JSON format
{
  feefback:
  {
    rating:{
        technicalSkills: 5,
        communication: 6,
        problem solving: 4,
        experience: 7,
        behaviour: 6,
        totalrating: 5
    },
    summary:<in 3 lines>,
    Recommendation: '',
    RecommendationMsg: ''
  }
}`