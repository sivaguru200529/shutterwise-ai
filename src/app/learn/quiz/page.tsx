import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { InteractivePhotographyQuiz } from "@/components/learning/InteractivePhotographyQuiz";

export const metadata: Metadata = {
  title: "Interactive Photography Quiz — ShutterWise AI",
  description:
    "Test your knowledge of photography genres, image-based composition identification, autofocus systems, and optical depth with instant explanations.",
};

export default function PhotographyQuizPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 5 · Interactive Quiz"
        title="Photography Recognition & Mastery Quiz"
        description="Challenge your visual eye and technical instincts across genre exposure setups, image-based composition analysis, autofocus modes, and optical depth."
      />

      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <InteractivePhotographyQuiz />
      </div>
    </div>
  );
}
