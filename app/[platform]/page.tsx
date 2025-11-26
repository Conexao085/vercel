// app/[platform]/page.tsx
import type { Metadata } from "next"
import RedirectClient from "./redirect-client"

export const metadata: Metadata = {
  title: "Página não encontrada - 404",
}

interface PageProps {
  params: { platform: string }
}

export default function RedirectPage({ params }: PageProps) {
  return <RedirectClient platform={params.platform} />
}
