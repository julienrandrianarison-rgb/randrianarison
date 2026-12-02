import Image from 'next/image'
import Link from 'next/link'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Image
        src="/images/logo-emblem.png"
        alt=""
        width={44}
        height={44}
        priority
        className="size-11 object-contain"
      />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl font-semibold text-evergreen">Randrianarison</span>
        <span className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Bûches de Noël
        </span>
      </span>
    </Link>
  )
}
