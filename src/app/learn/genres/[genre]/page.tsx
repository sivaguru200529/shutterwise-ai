import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllGenreLessons,
  getGenreLessonBySlug,
  getAdjacentGenres,
} from "@/data/photography/genres";
import { resolvePhotographyAssets } from "@/lib/visual-assets";
import { GenreLessonView } from "@/components/learning/GenreLessonView";

interface GenreDetailPageProps {
  params: Promise<{ genre: string }>;
}

export async function generateStaticParams() {
  return getAllGenreLessons().map((lesson) => ({
    genre: lesson.slug,
  }));
}

export async function generateMetadata({ params }: GenreDetailPageProps): Promise<Metadata> {
  const { genre } = await params;
  const lesson = getGenreLessonBySlug(genre);
  if (!lesson) {
    return { title: "Genre Not Found — ShutterWise AI" };
  }
  return {
    title: `${lesson.title} Guide — ShutterWise AI`,
    description: lesson.definition,
  };
}

export default async function GenreDetailPage({ params }: GenreDetailPageProps) {
  const { genre } = await params;
  const lesson = getGenreLessonBySlug(genre);

  if (!lesson) {
    notFound();
  }

  const assets = resolvePhotographyAssets();
  const secondaryAsset = lesson.secondarySlideAssetId
    ? assets[lesson.secondarySlideAssetId] ?? null
    : null;
  const { prev, next } = getAdjacentGenres(lesson.slug);

  return (
    <GenreLessonView
      lesson={lesson}
      secondaryAsset={secondaryAsset}
      prevGenre={prev}
      nextGenre={next}
    />
  );
}
