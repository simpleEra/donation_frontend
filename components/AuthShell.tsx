import type { ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import donorLogo from '@/assets/DONOR.png'

/** Centered layout for sign-in, registration and verification screens. */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-primary/10 via-background to-primary/5">
      <div className="pointer-events-none absolute -left-32 -top-32 -z-10 size-96 rounded-full bg-primary/15 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-40 -right-24 -z-10 size-96 rounded-full bg-primary/10 blur-3xl" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgb(0_0_0/0.04)_1px,transparent_0)] [background-size:24px_24px]"
        aria-hidden
      />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link href="/" className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
          <Image src={donorLogo} alt="DonateBridge" className="h-9 w-auto" priority />
        </Link>
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-foreground/60 transition-colors hover:bg-white/70 hover:text-foreground"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
          Home
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-12 pt-4">
        <div className="w-full max-w-md animate-in fade-in-0 slide-in-from-bottom-2 duration-500">{children}</div>
      </main>
    </div>
  )
}
