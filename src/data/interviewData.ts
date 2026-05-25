import type { InterviewSnapshot } from "@/types/interview";

export const interviewSnapshot: InterviewSnapshot = {
  title: "Interview Simulator",
  subtitle:
    "Practice makes perfect. Let's tackle some tough questions together.",
  coachName: "Coach Spark",
  recording: true,
  replyPlaceholder: "Type your response...",
  ctaLabel: "Start Prep",
  messages: [
    {
      id: "coach-welcome",
      sender: "coach",
      body:
        "Welcome back! Today we're focusing on behavioral questions. Ready to dive in?",
    },
    {
      id: "student-ready",
      sender: "student",
      body: "Yes, I'm ready. Let's do it.",
    },
    {
      id: "coach-question",
      sender: "coach",
      body: 'Practice Question: "Tell me about a time you solved a complex problem."',
      emphasis: true,
    },
  ],
  feedback: {
    title: "Real-time Feedback",
    metrics: [
      { id: "confidence", label: "Confidence", value: 85 },
      { id: "clarity", label: "Clarity", value: 60 },
    ],
    note: 'Try to avoid "um"s and "like"s. Focus on the STAR method.',
  },
};

export function getInterviewSnapshot() {
  return interviewSnapshot;
}
