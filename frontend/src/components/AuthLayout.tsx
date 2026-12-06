
import { Link } from 'react-router-dom'
import { AudioLines, ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface AuthLayoutProps {
  title: string
  description: string
  children: ReactNode
}

const AuthLayout = ({ title, description, children }: AuthLayoutProps) => {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[var(--background)] p-3 sm:p-5">
      <div className="grid min-h-[580px] max-h-[680px] w-full max-w-[1050px] grid-cols-1 overflow-hidden rounded-2xl border border-[var(--text-secondary)]/25 bg-white shadow-xl lg:grid-cols-2">

        {/* Left branding panel */}
        <section className="relative hidden overflow-hidden border-r border-[var(--text-secondary)]/20 p-8 lg:flex lg:flex-col lg:justify-between">
          <Link to="/" className="relative z-10 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)]">
              <AudioLines size={21} className="text-[var(--text-light)]" />
            </div>
            <span className="font-[var(--font-heading)] text-xl font-bold text-[var(--text-primary)]">
              meeco.
            </span>
          </Link>

          {/* Decorative circles */}
          <div className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="absolute inset-0 rounded-full border border-[var(--text-secondary)]/20"
                style={{ transform: `scale(${1 + item * 0.24})` }}
              />
            ))}
          </div>

          {/* Branding content */}
          <div className="relative z-10">
            <p className="mb-4 font-[var(--font-body)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              Your AI voice companion
            </p>

            <h2 className="max-w-sm font-[var(--font-heading)] text-3xl font-bold leading-tight text-[var(--text-primary)]">
              Your voice deserves to be heard, understood and organized.
            </h2>

            <p className="mt-3 max-w-sm font-[var(--font-body)] text-sm leading-6 text-[var(--text-secondary)]">
              Capture your thoughts, transform conversations and turn your
              voice into meaningful insights with Meeco AI.
            </p>

            {/* Animated waveform */}
            <div className="mt-6 flex h-10 items-center gap-[3px]">
              {Array.from({ length: 42 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-[3px] rounded-full bg-[var(--primary)]"
                  animate={{
                    height: [
                      `${10 + Math.abs(Math.sin(i * 0.65)) * 23}px`,
                      `${12 + Math.abs(Math.sin(i * 0.9)) * 34}px`,
                      `${10 + Math.abs(Math.sin(i * 0.65)) * 23}px`,
                    ],
                  }}
                  transition={{
                    duration: 1.2 + (i % 5) * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.025,
                  }}
                />
              ))}
            </div>
          </div>

          <p className="relative z-10 font-[var(--font-body)] text-xs text-[var(--text-secondary)]">
            © {new Date().getFullYear()} Meeco AI. All rights reserved.
          </p>
        </section>

        {/* Right authentication panel */}
        <section className="flex flex-col justify-center bg-white px-5 py-6 sm:px-9 lg:px-10">
          {/* Mobile branding */}
          <div className="mb-7 flex items-center justify-between lg:hidden">
            <Link to="/" className="flex items-center gap-2">
              <AudioLines size={22} className="text-[var(--primary)]" />
              <span className="font-[var(--font-heading)] font-bold text-[var(--text-primary)]">
                meeco.
              </span>
            </Link>

            <Link
              to="/"
              aria-label="Back to home"
              className="text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
            >
              <ArrowLeft size={18} />
            </Link>
          </div>

          {/* Form heading */}
          <div className="mb-6">
            <h1 className="font-[var(--font-heading)] text-2xl font-bold text-[var(--text-primary)]">
              {title}
            </h1>
            <p className="mt-1 font-[var(--font-body)] text-sm text-[var(--text-secondary)]">
              {description}
            </p>
          </div>

          {children}
        </section>
      </div>
    </main>
  )
}

export default AuthLayout
