import { notFound } from "next/navigation"
import { modules } from "@/lib/data"
import { ModuleDetailPage } from "@/components/module-detail-page"

type Props = { params: Promise<{ moduleId: string }> }

export async function generateStaticParams() {
  return modules.map((m) => ({ moduleId: m.id }))
}

export default async function Page({ params }: Props) {
  const { moduleId } = await params
  const module = modules.find((m) => m.id === moduleId)
  if (!module) notFound()
  return <ModuleDetailPage module={module} />
}
