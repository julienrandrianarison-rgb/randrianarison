import type { ReactNode } from 'react'

type AuthShellProps = {
  title: string
  description: string
  children?: ReactNode
}

export function AuthShell({ title, description, children }: AuthShellProps) {
  return (
    <section className="mx-auto flex w-full max-w-md flex-col gap-8 px-4 py-16 sm:px-6">
      <header className="space-y-3 text-center">
        <h1 className="font-serif text-3xl text-balance">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </header>
      {children && <div className="rounded-xl border border-border bg-card p-6 sm:p-8">{children}</div>}
    </section>
  )
}
