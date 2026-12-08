export function ConfiguracoesScreen({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="flex max-w-2xl flex-col gap-2">
      <h1 className="text-xl font-medium">{title}</h1>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
