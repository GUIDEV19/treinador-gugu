import type { Metadata } from "next"

import { ClientesScreen } from "@/features/clientes"

export const metadata: Metadata = {
  title: "Clientes ativos",
}

export default function Page() {
  return (
    <ClientesScreen title="Ativos" description="Clientes em acompanhamento." />
  )
}
