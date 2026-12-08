import type { Metadata } from "next"

import { ClientesScreen } from "@/features/clientes"

export const metadata: Metadata = {
  title: "Clientes",
}

export default function Page() {
  return <ClientesScreen title="Clientes" description="Lista de clientes." />
}
