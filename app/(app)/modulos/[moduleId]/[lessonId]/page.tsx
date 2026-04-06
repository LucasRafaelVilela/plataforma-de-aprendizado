import { notFound } from "next/navigation"
import { modules } from "@/lib/data"
import { LessonPage } from "@/components/lesson-page"

type Props = { params: Promise<{ moduleId: string; lessonId: string }> }

export async function generateStaticParams() {
  return modules.flatMap((m) => m.lessons.map((l) => ({ moduleId: m.id, lessonId: l.id })))
}

export default async function Page({ params }: Props) {
  const { moduleId, lessonId } = await params
  const module = modules.find((m) => m.id === moduleId)
  if (!module) notFound()
  const lessonIndex = module.lessons.findIndex((l) => l.id === lessonId)
  if (lessonIndex === -1) notFound()
  const lesson = module.lessons[lessonIndex]
  const prevLesson = lessonIndex > 0 ? module.lessons[lessonIndex - 1] : null
  const nextLesson = lessonIndex < module.lessons.length - 1 ? module.lessons[lessonIndex + 1] : null
  return <LessonPage module={module} lesson={lesson} prevLesson={prevLesson} nextLesson={nextLesson} />
}
