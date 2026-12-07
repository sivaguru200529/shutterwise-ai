import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllCompositionLessons,
  getCompositionLessonBySlug,
  getAdjacentComposition,
} from "@/data/photography/composition";
import { CompositionLessonView } from "@/components/learning/CompositionLessonView";

interface CompositionDetailPageProps {
  params: Promise<{ technique: string }>;
}

export async function generateStaticParams() {
  return getAllCompositionLessons().map((lesson) => ({
    technique: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: CompositionDetailPageProps): Promise<Metadata> {
  const { technique } = await params;
  const lesson = getCompositionLessonBySlug(technique);
  if (!lesson) {
    return { title: "Composition Lesson Not Found — ShutterWise AI" };
  }
  return {
    title: `${lesson.title} — ShutterWise AI`,
    description: lesson.conceptExplanation,
  };
}

export default async function CompositionDetailPage({
  params,
}: CompositionDetailPageProps) {
  const { technique } = await params;
  const lesson = getCompositionLessonBySlug(technique);

  if (!lesson) {
    notFound();
  }

  const { prev, next } = getAdjacentComposition(lesson.slug);

  return <CompositionLessonView lesson={lesson} prevLesson={prev} nextLesson={next} />;
}
