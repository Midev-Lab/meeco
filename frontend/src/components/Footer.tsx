
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="border-t border-[var(--text-secondary)]/25 bg-[var(--background)] px-5">
      <div className="mx-auto max-w-[1100px] py-14 md:py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="mb-5 inline-block font-[var(--font-heading)] text-3xl font-extrabold tracking-tight text-[var(--primary)]"
            >
              meeco.
            </Link>

            <p className="max-w-sm font-[var(--font-body)] text-sm leading-7 text-[var(--text-secondary)]">
              Capture your thoughts, turn conversations into
              meaningful transcripts, and stay organized with
              AI-powered insights.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-6 font-[var(--font-heading)] text-sm font-semibold text-[var(--text-primary)]">
              Explore
            </h3>

            <ul className="space-y-4">
              <li>
                <Link
                  to="/#features"
                  className="font-[var(--font-body)] text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
                >
                  Features
                </Link>
              </li>

              <li>
                <Link
                  to="/#how-it-works"
                  className="font-[var(--font-body)] text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
                >
                  How It Works
                </Link>
              </li>

              <li>
                <Link
                  to="/#benefits"
                  className="font-[var(--font-body)] text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
                >
                  Benefits
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="mb-6 font-[var(--font-heading)] text-sm font-semibold text-[var(--text-primary)]">
              Account
            </h3>

            <ul className="space-y-4">
              <li>
                <Link
                  to="/login"
                  className="font-[var(--font-body)] text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="font-[var(--font-body)] text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-[var(--text-secondary)]/25 pt-7 text-center sm:flex-row sm:text-left">

          <p className="font-[var(--font-body)] text-xs text-[var(--text-secondary)]">
            © {new Date().getFullYear()} Meeco AI. All rights reserved.
          </p>

          <a
            href="https://shobby-digital.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-[var(--font-body)] text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
          >
            Built by
            <span className="font-semibold text-[var(--text-primary)]">
              Shobby Digital
            </span>

            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer
