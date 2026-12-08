import type { Metadata } from "next"

import { ConfiguracoesScreen } from "@/features/configuracoes"

export const metadata: Metadata = {
  title: "Conta",
}

export default function Page() {
  return <ConfiguracoesScreen title="Conta" description="Dados da conta." />
}
