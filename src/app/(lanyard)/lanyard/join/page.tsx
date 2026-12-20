import type { Metadata } from "next";
import JoinQuiz from "@/components/lanyard/JoinQuiz";

export const metadata: Metadata = {
  title: "What kind of event person are you? | Lanyard",
  description: "Take the 60-second quiz, get your event persona and claim your Lanyard pass.",
};

export default function JoinPage() {
  return <JoinQuiz />;
}
