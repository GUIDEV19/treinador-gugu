import type { Metadata } from "next"

import { ConfiguracoesScreen } from "@/features/configuracoes"

export const metadata: Metadata = {
  title: "Configurações",
}

export default function Page() {
  return (
    <ConfiguracoesScreen
      title="Configurações"
      description="Preferências do treinador."
    />
  )
}
