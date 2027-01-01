import { FullMessages } from "@/components/providers/full-messages"

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return <FullMessages>{children}</FullMessages>
}
