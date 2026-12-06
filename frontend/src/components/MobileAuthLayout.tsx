
import { Link } from 'react-router-dom'
import { AudioLines, ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface MobileAuthLayoutProps {
  title: string
  description: string
  children: ReactNode
}

const MobileAuthLayout = ({
  title,
  description,
  children,
}: MobileAuthLayoutProps) => {
  return (
    <main className="min-h-dvh bg-white px-5 py-5 sm:px-8 lg:hidden">
      <div className="mx-auto flex min-h-[calc(100dvh-40px)] w-full max-w-[390px] flex-col">

        {/* Top navigation */}
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)]">
              <AudioLines size={19} className="text-[var(--text-light)]" />
            </div>

            <span className="font-[var(--font-heading)] text-lg font-bold text-[var(--text-primary)]">
              meeco.
            </span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-1 font-[var(--font-body)] text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
          >
            <ArrowLeft size={14} />
            Home
          </Link>
        </div>

        {/* Compact audio rings */}
        <div className="relative mx-auto my-5 flex h-[115px] w-full items-center justify-center">
          {[0, 1, 2].map((item) => (
            <motion.div
              key={item}
              className="absolute rounded-full border border-[var(--text-secondary)]/25"
              style={{
                width: `${75 + item * 38}px`,
                height: `${75 + item * 38}px`,
              }}
              animate={{ scale: [1, 1.06, 1] }}
              transition={{
                duration: 3 + item,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--text-secondary)]/30 bg-white">
            <AudioLines size={27} className="text-[var(--text-primary)]" />
          </div>
        </div>

        {/* Animated waveform */}
        <div className="mb-5 flex h-6 items-center justify-center gap-[3px]">
          {Array.from({ length: 32 }).map((_, i) => (
            <motion.div
              key={i}
              className="w-[3px] rounded-full bg-[var(--primary)]"
              animate={{
                height: [
                  `${5 + Math.abs(Math.sin(i * 0.65)) * 12}px`,
                  `${7 + Math.abs(Math.sin(i * 0.9)) * 18}px`,
                  `${5 + Math.abs(Math.sin(i * 0.65)) * 12}px`,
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

        {/* Form heading */}
        <div className="mb-5">
          <h1 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {title}
          </h1>

          <p className="mt-1 font-[var(--font-body)] text-sm leading-6 text-[var(--text-secondary)]">
            {description}
          </p>
        </div>

        {/* Form */}
        <div>{children}</div>

        {/* Footer */}
        <p className="mt-auto pt-6 text-center font-[var(--font-body)] text-[10px] text-[var(--text-secondary)]">
          © {new Date().getFullYear()} Meeco AI. All rights reserved.
        </p>
      </div>
    </main>
  )
}

export default MobileAuthLayout
