import { SettingsIcon } from "lucide-react"

export const configuracoesNav = {
  title: "Configurações",
  href: "/configuracoes",
  icon: SettingsIcon,
  items: [
    { title: "Geral", href: "/configuracoes" },
    { title: "Conta", href: "/configuracoes/conta" },
  ],
}
